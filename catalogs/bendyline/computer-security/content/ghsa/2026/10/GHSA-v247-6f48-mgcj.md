---
id: "ghsa-v247-6f48-mgcj"
title: "GHSA-v247-6f48-mgcj: pypdf: Possible long runtimes with large amount of embedded files"
aliases:
  - "GHSA-v247-6f48-mgcj"
  - "CVE-2026-102999"
order: 79738998
ghsa:
  id: "GHSA-v247-6f48-mgcj"
  severity: "HIGH"
  published: "2026-10-01T15:07:35Z"
  modified: "2026-10-01T15:07:35Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-v247-6f48-mgcj: pypdf: Possible long runtimes with large amount of embedded files

| Field | Value |
| --- | --- |
| Advisory | GHSA-v247-6f48-mgcj |
| Aliases | CVE-2026-102999 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-10-01T15:07:35Z |
| Modified | 2026-10-01T15:07:35Z |
| Reviewed by GitHub | 2026-10-01T15:07:35Z |
| Published by NVD | 2026-09-30T21:17:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.19.0 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to long runtimes. This requires accessing the embedded files through the dictionary-based API.

##### Patches

This has been fixed in [pypdf==6.19.0](https://github.com/py-pdf/pypdf/releases/tag/6.19.0).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4081](https://github.com/py-pdf/pypdf/pull/4081).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-v247-6f48-mgcj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102999>
- WEB: <https://github.com/py-pdf/pypdf/pull/4081>
- WEB: <https://github.com/py-pdf/pypdf/commit/6b10556d13609a68f9ed18bb29fdd8bba88eb2c3>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.19.0>
