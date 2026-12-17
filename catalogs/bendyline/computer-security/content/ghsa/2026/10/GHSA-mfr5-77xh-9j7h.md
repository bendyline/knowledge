---
id: "ghsa-mfr5-77xh-9j7h"
title: "GHSA-mfr5-77xh-9j7h: pypdf has possible infinite loop when cloning dictionaries"
aliases:
  - "GHSA-mfr5-77xh-9j7h"
  - "CVE-2026-119205"
order: 79738969
ghsa:
  id: "GHSA-mfr5-77xh-9j7h"
  severity: "HIGH"
  published: "2026-10-30T23:12:20Z"
  modified: "2026-10-30T23:12:21Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-835"
---

# GHSA-mfr5-77xh-9j7h: pypdf has possible infinite loop when cloning dictionaries

| Field | Value |
| --- | --- |
| Advisory | GHSA-mfr5-77xh-9j7h |
| Aliases | CVE-2026-119205 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-10-30T23:12:20Z |
| Modified | 2026-10-30T23:12:21Z |
| Reviewed by GitHub | 2026-10-30T23:12:20Z |
| Published by NVD | 2026-10-29T21:17:19Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.21.4 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to an infinite loop. This requires cloning/duplicating a `DictionaryObject`.

##### Patches

This has been fixed in [pypdf==6.21.4](https://github.com/py-pdf/pypdf/releases/tag/6.21.4).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4288](https://github.com/py-pdf/pypdf/pull/4288).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-mfr5-77xh-9j7h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-119205>
- WEB: <https://github.com/py-pdf/pypdf/pull/4288>
- WEB: <https://github.com/py-pdf/pypdf/commit/f176db1a1f7f9af3e472e69a843ef1175653b044>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.4>
