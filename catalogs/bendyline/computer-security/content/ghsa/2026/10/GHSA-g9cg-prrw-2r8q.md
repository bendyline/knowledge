---
id: "ghsa-g9cg-prrw-2r8q"
title: "GHSA-g9cg-prrw-2r8q: pypdf: Possible large memory usage when parsing font data"
aliases:
  - "GHSA-g9cg-prrw-2r8q"
  - "CVE-2026-102996"
order: 79738998
ghsa:
  id: "GHSA-g9cg-prrw-2r8q"
  severity: "HIGH"
  published: "2026-10-01T15:06:13Z"
  modified: "2026-10-01T15:06:13Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
---

# GHSA-g9cg-prrw-2r8q: pypdf: Possible large memory usage when parsing font data

| Field | Value |
| --- | --- |
| Advisory | GHSA-g9cg-prrw-2r8q |
| Aliases | CVE-2026-102996 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-01T15:06:13Z |
| Modified | 2026-10-01T15:06:13Z |
| Reviewed by GitHub | 2026-10-01T15:06:13Z |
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

An attacker who uses this vulnerability can craft a PDF which leads to large memory consumption. This requires parsing the `/Widths` entry of a TrueType or Type1 fonts with unusually large values, for example during text extraction.

##### Patches

This has been fixed in [pypdf==6.18.1](https://github.com/py-pdf/pypdf/releases/tag/6.18.1).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4072](https://github.com/py-pdf/pypdf/pull/4072).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-g9cg-prrw-2r8q>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102996>
- WEB: <https://github.com/py-pdf/pypdf/pull/4072>
- WEB: <https://github.com/py-pdf/pypdf/commit/0fb26eb8cdd01c44b3b2c9fe8329751be2f7cfd5>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.18.1>
