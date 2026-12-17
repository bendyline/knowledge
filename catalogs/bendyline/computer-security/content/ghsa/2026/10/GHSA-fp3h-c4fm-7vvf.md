---
id: "ghsa-fp3h-c4fm-7vvf"
title: "GHSA-fp3h-c4fm-7vvf: pypdf: Possible large memory usage for large /ToUnicode streams (Follow-up 2)"
aliases:
  - "GHSA-fp3h-c4fm-7vvf"
  - "CVE-2026-102995"
order: 79738998
ghsa:
  id: "GHSA-fp3h-c4fm-7vvf"
  severity: "HIGH"
  published: "2026-10-01T15:06:04Z"
  modified: "2026-10-01T15:06:04Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
---

# GHSA-fp3h-c4fm-7vvf: pypdf: Possible large memory usage for large /ToUnicode streams (Follow-up 2)

| Field | Value |
| --- | --- |
| Advisory | GHSA-fp3h-c4fm-7vvf |
| Aliases | CVE-2026-102995 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-01T15:06:04Z |
| Modified | 2026-10-01T15:06:04Z |
| Reviewed by GitHub | 2026-10-01T15:06:04Z |
| Published by NVD | 2026-09-30T21:17:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.18.1 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to large memory consumption. This requires parsing the `/ToUnicode` entry of a font with unusually large values, for example during text extraction.

##### Patches

This has been fixed in [pypdf==6.18.1](https://github.com/py-pdf/pypdf/releases/tag/6.18.1).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4071](https://github.com/py-pdf/pypdf/pull/4071).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-fp3h-c4fm-7vvf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102995>
- WEB: <https://github.com/py-pdf/pypdf/pull/4071>
- WEB: <https://github.com/py-pdf/pypdf/commit/319d0b823ce2c311a2435e9fd93c13994d32bb51>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.18.1>
