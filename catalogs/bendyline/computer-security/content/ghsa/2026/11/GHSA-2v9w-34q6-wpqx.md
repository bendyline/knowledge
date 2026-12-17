---
id: "ghsa-2v9w-34q6-wpqx"
title: "GHSA-2v9w-34q6-wpqx: jline3 leads to ReDoS in Built-in Less Viewer Search"
aliases:
  - "GHSA-2v9w-34q6-wpqx"
  - "CVE-2026-77423"
order: 79738876
ghsa:
  id: "GHSA-2v9w-34q6-wpqx"
  severity: "HIGH"
  published: "2026-11-23T21:02:03Z"
  modified: "2026-11-23T21:02:03Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.jline:jline-builtins"
  cwes:
    - "CWE-1333"
---

# GHSA-2v9w-34q6-wpqx: jline3 leads to ReDoS in Built-in Less Viewer Search

| Field | Value |
| --- | --- |
| Advisory | GHSA-2v9w-34q6-wpqx |
| Aliases | CVE-2026-77423 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-11-23T21:02:03Z |
| Modified | 2026-11-23T21:02:03Z |
| Reviewed by GitHub | 2026-11-23T21:02:03Z |
| Published by NVD | 2026-09-23T19:19:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.jline:jline-builtins` | introduced 0, fixed 3.30.15 |  |
| Maven | `org.jline:jline-builtins` | introduced 4.0.0, fixed 4.3.1 |  |

## Details

##### Summary

The JLine3 built-in `less` pager compiles user-supplied search patterns directly as
Java regular expressions with no sanitization, timeout, or backtracking bound. A
malicious pattern such as `(a+)+b` can trigger catastrophic backtracking and hang the
session thread at 100% CPU. In deployments that expose `less` over Telnet or SSH,
this becomes a denial-of-service issue for the affected session and can be used to
exhaust a bounded session pool.

##### Details

`Less.getPattern()` in `builtins/src/main/java/org/jline/builtins/Less.java` compiles
the user-controlled search string directly with `Pattern.compile()`:

```java
private Pattern getPattern(boolean doDisplayPattern) {
    Pattern compiled = null;
    String _pattern = doDisplayPattern ? displayPattern : pattern;
    if (_pattern != null) {
        boolean insensitive =
                ignoreCaseAlways || ignoreCaseCond && _pattern.toLowerCase().equals(_pattern);
        compiled = Pattern.compile(
                "(" + _pattern + ")", insensitive ? Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE : 0);
    }
    return compiled;
}
```

The resulting pattern is then applied repeatedly against file content with
`compiled.matcher(line).find()` in the `less` search path. Because Java's
`java.util.regex` engine is backtracking-based and has no built-in timeout, patterns
with nested quantifiers can take exponential time on non-matching input.

Affected source locations:
- `builtins/src/main/java/org/jline/builtins/Less.java`
- `getPattern(boolean doDisplayPattern)`
- search callers using `compiled.matcher(line).find()`

##### PoC

1. Create a file with a long run of `a` characters:

```sh
printf 'aaaaaaaaaaaaaaaaaaaaaaaaa\n' > /tmp/testfile.txt
```

2. Open the file with the JLine3 `less` viewer.
3. Press `/` to enter search mode.
4. Enter the pattern `(a+)+b` and press Enter.

Expected result:
- The `less` session stops responding.
- The session thread consumes high CPU.

Variation:
- The same behavior can be triggered through the display-filter path using `&` because
  that path also compiles user input as a raw Java regex.

Reproduction environment:
- JLine3 on x86_64 Linux
- OpenJDK 25.0.2

##### Impact

This is a denial-of-service vulnerability caused by catastrophic regex backtracking.
Any application embedding `org.jline:jline-builtins` and exposing the `less` viewer
is impacted. In local use, the affected user can hang their own session. In multi-user
Telnet or SSH deployments, one attacker can occupy one session thread indefinitely and
multiple attackers or sessions can exhaust the server's available worker pool.

##### Suggested Fix

The preferred fix for the current git head is to move user-controlled regex matching
to a linear-time engine such as RE2/J.

Suggested patch:

```diff
diff --git a/builtins/pom.xml b/builtins/pom.xml
--- a/builtins/pom.xml
+++ b/builtins/pom.xml
@@
         <dependency>
+            <groupId>com.google.re2j</groupId>
+            <artifactId>re2j</artifactId>
+            <version>1.8</version>
+        </dependency>
+        <dependency>
             <groupId>org.jline</groupId>
             <artifactId>jline-reader</artifactId>
         </dependency>

diff --git a/builtins/src/main/java/org/jline/builtins/Less.java b/builtins/src/main/java/org/jline/builtins/Less.java
--- a/builtins/src/main/java/org/jline/builtins/Less.java
+++ b/builtins/src/main/java/org/jline/builtins/Less.java
@@
-import java.util.regex.Pattern;
+import com.google.re2j.Pattern;
@@
         if (_pattern != null) {
             boolean insensitive =
                     ignoreCaseAlways || ignoreCaseCond && _pattern.toLowerCase().equals(_pattern);
             compiled = Pattern.compile(
                     "(" + _pattern + ")",
                     insensitive ? Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE : 0);
         }
```

If introducing RE2/J is not acceptable, a weaker fallback is to perform regex matching
in a worker with a strict timeout and reject patterns that exceed the time budget.

##### Credits

This issue was identified by Michał Majchrowicz and Marcin Wyczechowski, members of the AFINE Team.

## References

- WEB: <https://github.com/jline/jline3/security/advisories/GHSA-2v9w-34q6-wpqx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77423>
- WEB: <https://github.com/jline/jline3/pull/2012>
- WEB: <https://github.com/jline/jline3/pull/2018>
- WEB: <https://github.com/jline/jline3/commit/1d5fc3099e77938b971e197211cad2d4fbb17541>
- WEB: <https://github.com/jline/jline3/commit/341ee69ccc57b7733c1b40d6993219b64b3206ae>
- PACKAGE: <https://github.com/jline/jline3>
- WEB: <https://github.com/jline/jline3/releases/tag/4.3.1>
- WEB: <https://github.com/jline/jline3/releases/tag/jline-3.30.15>
