---
id: "ghsa-wpwg-r92p-fjjh"
title: "GHSA-wpwg-r92p-fjjh: node-tar: Incomplete NUL-byte truncation in ustar, GNU, and PAX names causes name differentials and async crashes"
aliases:
  - "GHSA-wpwg-r92p-fjjh"
  - "CVE-2026-140234"
order: 79738797
ghsa:
  id: "GHSA-wpwg-r92p-fjjh"
  severity: "HIGH"
  published: "2026-12-02T01:45:20Z"
  modified: "2026-12-02T01:45:20Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-158"
---

# GHSA-wpwg-r92p-fjjh: node-tar: Incomplete NUL-byte truncation in ustar, GNU, and PAX names causes name differentials and async crashes

| Field | Value |
| --- | --- |
| Advisory | GHSA-wpwg-r92p-fjjh |
| Aliases | CVE-2026-140234 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-158](https://cwe.mitre.org/data/definitions/158.html) |
| Published | 2026-12-02T01:45:20Z |
| Modified | 2026-12-02T01:45:20Z |
| Reviewed by GitHub | 2026-12-02T01:45:20Z |
| Published by NVD | 2026-12-01T18:17:26Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 0, fixed 8.0.0 |  |

## Details

##### Summary

Names are cut at the first NUL with `.replace(/\0.*/, '')`. Without the `s` flag, `.` doesn't match `\n`, `\r`, U+2028 or U+2029. If one of these follows the NUL, only part of the name is removed, and the NUL remains. The GHSA-gvwx-54wh-qm9j fix (7.5.17, commit 7a635c2) added this regex for PAX values on the assumption that PAX lines can't contain line terminators. The same regex is also used for ustar names and for GNU long-name/long-link data.


##### Details

| # | Location | Default options |
| --- | --- | --- |
| VULN-006 | `src/header.ts:358` (ustar names); `src/parse.ts:390` (GNU `L`), `:397` (GNU `K`, same regex, not tested separately) | Yes (crash in async `x`); `strip` for the differential |
| VULN-021 | `src/pax.ts:179` (the GHSA-gvwx fix site): CR, U+2028 and U+2029 still end the match | Yes (crash); `strip` for the differential |


##### Proof of concept

`exploit_tests/test_vuln_006_*` and `_021_`. Each runs a control and an attack against the unmodified 7.5.22 build, with output recorded in `exploit_tests/evidence/`. All were run on macOS.


##### Impact

In async extraction, a name that still contains a NUL reaches `fs` and throws, which crashes a process that doesn't catch it (the outcome GHSA-gvwx-54wh-qm9j addressed). With `strip`, the surviving characters make node-tar's view of the name differ from other tools'.

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-wpwg-r92p-fjjh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140234>
- WEB: <https://github.com/isaacs/node-tar/commit/f351e5b4a8916bc8c8f821d0ad926a17d26ea237>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.0.0>
