---
id: "ghsa-w23x-9jrw-r45c"
title: "GHSA-w23x-9jrw-r45c: pypdf: Possible large memory usage when retrieving alphabetical page labels"
aliases:
  - "GHSA-w23x-9jrw-r45c"
  - "CVE-2026-103000"
order: 79738998
ghsa:
  id: "GHSA-w23x-9jrw-r45c"
  severity: "HIGH"
  published: "2026-10-01T15:07:08Z"
  modified: "2026-10-01T15:07:08Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
---

# GHSA-w23x-9jrw-r45c: pypdf: Possible large memory usage when retrieving alphabetical page labels

| Field | Value |
| --- | --- |
| Advisory | GHSA-w23x-9jrw-r45c |
| Aliases | CVE-2026-103000 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-01T15:07:08Z |
| Modified | 2026-10-01T15:07:08Z |
| Reviewed by GitHub | 2026-10-01T15:07:08Z |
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

An attacker who uses this vulnerability can craft a PDF which leads to large memory consumption. This requires accessing the page labels of a document with large alphabetical labels.

##### Patches

This has been fixed in [pypdf==6.19.0](https://github.com/py-pdf/pypdf/releases/tag/6.19.0).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4096](https://github.com/py-pdf/pypdf/pull/4096).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-w23x-9jrw-r45c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-103000>
- WEB: <https://github.com/py-pdf/pypdf/pull/4096>
- WEB: <https://github.com/py-pdf/pypdf/commit/0d8b5a8832cde1ba308b5c27567b879b7b7eed4a>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.19.0>
