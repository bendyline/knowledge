---
id: "ghsa-42gh-23hr-vphw"
title: "GHSA-42gh-23hr-vphw: pypdf has possible long runtimes when retrieving page labels"
aliases:
  - "GHSA-42gh-23hr-vphw"
  - "CVE-2026-119206"
order: 79738969
ghsa:
  id: "GHSA-42gh-23hr-vphw"
  severity: "HIGH"
  published: "2026-10-30T23:08:55Z"
  modified: "2026-10-30T23:08:56Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
---

# GHSA-42gh-23hr-vphw: pypdf has possible long runtimes when retrieving page labels

| Field | Value |
| --- | --- |
| Advisory | GHSA-42gh-23hr-vphw |
| Aliases | CVE-2026-119206 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-30T23:08:55Z |
| Modified | 2026-10-30T23:08:56Z |
| Reviewed by GitHub | 2026-10-30T23:08:55Z |
| Published by NVD | 2026-10-29T21:17:19Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.21.3 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to large runtimes. This requires retrieving the page labels of a file.

##### Patches

This has been fixed in [pypdf==6.21.3](https://github.com/py-pdf/pypdf/releases/tag/6.21.3).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4251](https://github.com/py-pdf/pypdf/pull/4251).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-42gh-23hr-vphw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-119206>
- WEB: <https://github.com/py-pdf/pypdf/pull/4251>
- WEB: <https://github.com/py-pdf/pypdf/commit/b891fef37000cd86baa6e9848a3387d080b3b03e>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.3>
