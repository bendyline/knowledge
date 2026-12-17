---
id: "ghsa-gmh7-3g9r-mjh5"
title: "GHSA-gmh7-3g9r-mjh5: pypdf: Possible long runtimes for large xref table header limits"
aliases:
  - "GHSA-gmh7-3g9r-mjh5"
  - "CVE-2026-115580"
order: 79738976
ghsa:
  id: "GHSA-gmh7-3g9r-mjh5"
  severity: "HIGH"
  published: "2026-10-23T20:54:12Z"
  modified: "2026-10-23T20:54:12Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-834"
---

# GHSA-gmh7-3g9r-mjh5: pypdf: Possible long runtimes for large xref table header limits

| Field | Value |
| --- | --- |
| Advisory | GHSA-gmh7-3g9r-mjh5 |
| Aliases | CVE-2026-115580 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-834](https://cwe.mitre.org/data/definitions/834.html) |
| Published | 2026-10-23T20:54:12Z |
| Modified | 2026-10-23T20:54:12Z |
| Reviewed by GitHub | 2026-10-23T20:54:12Z |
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

An attacker who uses this vulnerability can craft a PDF which leads to long runtimes. This requires opening a file with large/wrong upper limits in the xref table.

##### Patches

This has been fixed in [pypdf==6.21.2](https://github.com/py-pdf/pypdf/releases/tag/6.21.2).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4239](https://github.com/py-pdf/pypdf/pull/4239).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-gmh7-3g9r-mjh5>
- WEB: <https://github.com/py-pdf/pypdf/pull/4239>
- WEB: <https://github.com/py-pdf/pypdf/commit/a3061e34b169d34478d520f5f049c53cfb1482b2>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.2>
