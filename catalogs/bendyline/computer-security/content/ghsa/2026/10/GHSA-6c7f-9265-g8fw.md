---
id: "ghsa-6c7f-9265-g8fw"
title: "GHSA-6c7f-9265-g8fw: pypdf: Possible long runtimes for repeated references to the same missing object"
aliases:
  - "GHSA-6c7f-9265-g8fw"
  - "CVE-2026-115572"
order: 79738976
ghsa:
  id: "GHSA-6c7f-9265-g8fw"
  severity: "HIGH"
  published: "2026-10-23T20:55:15Z"
  modified: "2026-10-23T20:55:15Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
---

# GHSA-6c7f-9265-g8fw: pypdf: Possible long runtimes for repeated references to the same missing object

| Field | Value |
| --- | --- |
| Advisory | GHSA-6c7f-9265-g8fw |
| Aliases | CVE-2026-115572 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-23T20:55:15Z |
| Modified | 2026-10-23T20:55:15Z |
| Reviewed by GitHub | 2026-10-23T20:55:15Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.21.2 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to long runtimes. This requires loading relevant parts of a file (like their pages) where the same, but non-existent indirect object is referenced multiple times.

##### Patches

This has been fixed in [pypdf==6.21.2](https://github.com/py-pdf/pypdf/releases/tag/6.21.2).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4240](https://github.com/py-pdf/pypdf/pull/4240).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-6c7f-9265-g8fw>
- WEB: <https://github.com/py-pdf/pypdf/pull/4240>
- WEB: <https://github.com/py-pdf/pypdf/commit/68a0e5046cc9e14a6c24a21a713f3c7fbde18b4b>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.2>
