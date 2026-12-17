---
id: "ghsa-r2xf-8xr9-62gw"
title: "GHSA-r2xf-8xr9-62gw: JLine: ReDoS in Built-in grep Command Amplified by Automatic `.*` Wrapping"
aliases:
  - "GHSA-r2xf-8xr9-62gw"
  - "CVE-2026-77422"
order: 79739076
ghsa:
  id: "GHSA-r2xf-8xr9-62gw"
  severity: "HIGH"
  published: "2026-09-23T18:12:35Z"
  modified: "2026-09-23T18:12:36Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.jline:jline-builtins"
  cwes:
    - "CWE-1333"
---

# GHSA-r2xf-8xr9-62gw: JLine: ReDoS in Built-in grep Command Amplified by Automatic \`.\*\` Wrapping

| Field | Value |
| --- | --- |
| Advisory | GHSA-r2xf-8xr9-62gw |
| Aliases | CVE-2026-77422 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-09-23T18:12:35Z |
| Modified | 2026-09-23T18:12:36Z |
| Reviewed by GitHub | 2026-09-23T18:12:35Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.jline:jline-builtins` | introduced 4.0.0, fixed 4.3.1 |  |
| Maven | `org.jline:jline-builtins` | introduced 3.0.0, fixed 3.30.15 |  |

## Details

##### Summary

The JLine3 built-in `grep` command wraps the user-supplied regular expression with
`.*` before compiling it with Java's backtracking regex engine. This amplifies
catastrophic backtracking and allows a short pattern such as `(a+)+b` to hang the
command thread on non-matching input. In environments that expose the JLine shell to
remote users, this is a denial-of-service issue.

##### Details

In `builtins/src/main/java/org/jline/builtins/PosixCommands.java`, the grep
implementation rewrites the user pattern before compilation:

```java
String regex = args.remove(0);
String regexp = regex;
if (opt.isSet("word-regexp")) {
    regexp = "\\b" + regexp + "\\b";
}
if (opt.isSet("line-regexp")) {
    regexp = "^" + regexp + "$";
} else {
    regexp = ".*" + regexp + ".*";
}
```

The transformed pattern is compiled with `Pattern.compile(...)` and then used to test
each input line. For a payload such as `(a+)+b`, the automatic `.*` prefix and suffix
increase the backtracking search space substantially.

Affected source location:
- `builtins/src/main/java/org/jline/builtins/PosixCommands.java`
- `grep(...)`

##### PoC

1. Create a file containing a long run of `a` characters:

```sh
printf 'aaaaaaaaaaaaaaaaaaaaaaa\n' > /tmp/testfile.txt
```

2. Run JLine3's built-in `grep` against that file:

```sh
grep '(a+)+b' /tmp/testfile.txt
```

Expected result:
- The command stops responding.
- The executing thread consumes high CPU.

Reproduction environment:
- JLine3 on x86_64 Linux
- OpenJDK 25.0.2

##### Impact

This is a denial-of-service vulnerability caused by catastrophic regex backtracking.
Any application embedding `org.jline:jline-builtins` and exposing the built-in `grep`
command is impacted. In remote shell deployments, an attacker can occupy a worker
thread indefinitely and repeat the attack across multiple sessions to reduce service
availability for other users.

##### Suggested Fix

The preferred fix for the current git head is:
- stop rewriting non-line-regexp searches as `.*...*`
- use `Matcher.find()` for substring semantics
- compile user patterns with a linear-time engine such as RE2/J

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

diff --git a/builtins/src/main/java/org/jline/builtins/PosixCommands.java b/builtins/src/main/java/org/jline/builtins/PosixCommands.java
--- a/builtins/src/main/java/org/jline/builtins/PosixCommands.java
+++ b/builtins/src/main/java/org/jline/builtins/PosixCommands.java
@@
-import java.util.regex.Pattern;
+import com.google.re2j.Pattern;
@@
         if (opt.isSet("line-regexp")) {
             regexp = "^" + regexp + "$";
-        } else {
-            regexp = ".*" + regexp + ".*";
         }
@@
-        boolean m = p.matcher(line).matches();
+        boolean m = opt.isSet("line-regexp")
+                ? p.matcher(line).matches()
+                : p.matcher(line).find();
```

##### Credits

This issue was identified by Michał Majchrowicz and Marcin Wyczechowski, members of the AFINE Team.

## References

- WEB: <https://github.com/jline/jline3/security/advisories/GHSA-r2xf-8xr9-62gw>
- WEB: <https://github.com/jline/jline3/pull/2012>
- WEB: <https://github.com/jline/jline3/pull/2018>
- WEB: <https://github.com/jline/jline3/commit/1d5fc3099e77938b971e197211cad2d4fbb17541>
- WEB: <https://github.com/jline/jline3/commit/341ee69ccc57b7733c1b40d6993219b64b3206ae>
- PACKAGE: <https://github.com/jline/jline3>
- WEB: <https://github.com/jline/jline3/releases/tag/4.3.1>
- WEB: <https://github.com/jline/jline3/releases/tag/jline-3.30.15>
