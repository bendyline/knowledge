---
id: "ghsa-qv6h-rv94-w285"
title: "GHSA-qv6h-rv94-w285: pypdf: Possible large memory usage when retrieving Roman page labels"
aliases:
  - "GHSA-qv6h-rv94-w285"
  - "CVE-2026-102993"
order: 79738998
ghsa:
  id: "GHSA-qv6h-rv94-w285"
  severity: "HIGH"
  published: "2026-10-01T15:03:45Z"
  modified: "2026-10-01T15:03:45Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-qv6h-rv94-w285: pypdf: Possible large memory usage when retrieving Roman page labels

| Field | Value |
| --- | --- |
| Advisory | GHSA-qv6h-rv94-w285 |
| Aliases | CVE-2026-102993 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-01T15:03:45Z |
| Modified | 2026-10-01T15:03:45Z |
| Reviewed by GitHub | 2026-10-01T15:03:45Z |
| Published by NVD | 2026-09-30T20:17:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.17.0 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to large memory consumption. This requires accessing the page labels of a document with large Roman numerals.

##### Patches

This has been fixed in [pypdf==6.17.0](https://github.com/py-pdf/pypdf/releases/tag/6.17.0).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4047](https://github.com/py-pdf/pypdf/pull/4047).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-qv6h-rv94-w285>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102993>
- WEB: <https://github.com/py-pdf/pypdf/pull/4047>
- WEB: <https://github.com/py-pdf/pypdf/commit/89db7c4fe9315ecc964bfdf05a4e8c4b94175163>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.17.0>
