---
id: "ghsa-cc4v-rvgp-2pf3"
title: "GHSA-cc4v-rvgp-2pf3: Jawn: Uncontrolled nesting depth in JSON parser"
aliases:
  - "GHSA-cc4v-rvgp-2pf3"
  - "CVE-2026-59990"
order: 79739076
ghsa:
  id: "GHSA-cc4v-rvgp-2pf3"
  severity: "HIGH"
  published: "2026-09-23T21:23:54Z"
  modified: "2026-09-23T21:23:54Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.typelevel:jawn-parser_2.12"
    - "org.typelevel:jawn-parser_2.13"
    - "org.typelevel:jawn-parser_3"
  cwes:
    - "CWE-770"
---

# GHSA-cc4v-rvgp-2pf3: Jawn: Uncontrolled nesting depth in JSON parser

| Field | Value |
| --- | --- |
| Advisory | GHSA-cc4v-rvgp-2pf3 |
| Aliases | CVE-2026-59990 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-09-23T21:23:54Z |
| Modified | 2026-09-23T21:23:54Z |
| Reviewed by GitHub | 2026-09-23T21:23:54Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.typelevel:jawn-parser_2.12` | introduced 0, fixed 1.7.0 | \<= 1.6.0 |
| Maven | `org.typelevel:jawn-parser_2.13` | introduced 0, fixed 1.7.0 | \<= 1.6.0 |
| Maven | `org.typelevel:jawn-parser_3` | introduced 0, fixed 1.7.0 | \<= 1.6.0 |

## Details

The Jawn parser before 1.6.1 is vulnerable to a denial of service attack via untrusted input.

##### Impact

A remote attacker who can submit JSON to any jawn-backed parse method can exhaust JVM heap and trigger `java.lang.OutOfMemoryError`.  This is treated by Scala as a fatal error and not typically handled by `scala.util.Try` or `cats.effect.IO`.

##### Patches

Version `1.6.1` introduces a configurable nesting-depth limit (`Parser#maxDepth`, default `4096`).  Inputs deeper than the limit fail with a recoverable `ParseException` instead of exhausting heap.

Users who require deeper nesting may override `maxDepth` on a `Parser` subclass.

##### Workarounds

- Enforce an input size limit small enough that the resulting context stack cannot exhaust heap, (e.g. http4s `EntityLimiter`).
- Pre-scan untrusted input and reject documents whose maximum delimiter nesting exceeds a threshold before handing them to jawn.

## References

- WEB: <https://github.com/typelevel/jawn/security/advisories/GHSA-cc4v-rvgp-2pf3>
- WEB: <https://github.com/typelevel/jawn/commit/191cb3a44e77f1afab439ee636bf66bdf3c54a04>
- WEB: <https://github.com/typelevel/jawn/commit/6219666641f9408498f85868f835e17bd8a72fed>
- WEB: <https://github.com/typelevel/jawn/commit/93ac93e9c992c11b4c03d5455d8551f9fb24da1b>
- WEB: <https://github.com/typelevel/jawn/commit/f6ace7e0db715de1a8c4618bed9378333a5c2214>
- PACKAGE: <https://github.com/typelevel/jawn>
- WEB: <https://github.com/typelevel/jawn/releases/tag/v1.7.0>
