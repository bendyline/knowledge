---
id: "ghsa-w4cm-gvhj-cgw6"
title: "GHSA-w4cm-gvhj-cgw6: Jawn: Quadratic parsing effort in AsyncParser"
aliases:
  - "GHSA-w4cm-gvhj-cgw6"
  - "CVE-2026-61814"
order: 79739076
ghsa:
  id: "GHSA-w4cm-gvhj-cgw6"
  severity: "HIGH"
  published: "2026-09-23T21:23:58Z"
  modified: "2026-09-23T21:23:59Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.typelevel:jawn-parser_2.12"
    - "org.typelevel:jawn-parser_2.13"
    - "org.typelevel:jawn-parser_3"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-w4cm-gvhj-cgw6: Jawn: Quadratic parsing effort in AsyncParser

| Field | Value |
| --- | --- |
| Advisory | GHSA-w4cm-gvhj-cgw6 |
| Aliases | CVE-2026-61814 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-09-23T21:23:58Z |
| Modified | 2026-09-23T21:23:59Z |
| Reviewed by GitHub | 2026-09-23T21:23:58Z |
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

`AsyncParser` can be forced to perform O(n^2) work on the length of the input.  When a single JSON token arrives across many small chunks, each `absorb` call rescans the incomplete token from the start.

##### Impact

Denial of service via CPU exhaustion when parsing untrusted JSON.

Preconditions:
- Application uses `AsyncParser`
- Attacker can send large tokens with control over chunk sizes.

##### Patches

Fixed in jawn-parser-1.7.0.

##### Workarounds

If you can't upgrade immediately:
- Use the synchronous `Parser`.
- Buffer incoming bytes into larger chunks before calling `absorb`

## References

- WEB: <https://github.com/typelevel/jawn/security/advisories/GHSA-w4cm-gvhj-cgw6>
- WEB: <https://github.com/typelevel/jawn/commit/cddcd5e3387c356b05953f7b2af103d309687e4b>
- PACKAGE: <https://github.com/typelevel/jawn>
- WEB: <https://github.com/typelevel/jawn/releases/tag/v1.7.0>
