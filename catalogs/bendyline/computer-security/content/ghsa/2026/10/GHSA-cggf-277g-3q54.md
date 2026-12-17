---
id: "ghsa-cggf-277g-3q54"
title: "GHSA-cggf-277g-3q54: pypdf has possible large memory usage when parsing page tree"
aliases:
  - "GHSA-cggf-277g-3q54"
  - "CVE-2026-119204"
order: 79738969
ghsa:
  id: "GHSA-cggf-277g-3q54"
  severity: "HIGH"
  published: "2026-10-30T23:13:01Z"
  modified: "2026-10-30T23:13:01Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
---

# GHSA-cggf-277g-3q54: pypdf has possible large memory usage when parsing page tree

| Field | Value |
| --- | --- |
| Advisory | GHSA-cggf-277g-3q54 |
| Aliases | CVE-2026-119204 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-30T23:13:01Z |
| Modified | 2026-10-30T23:13:01Z |
| Reviewed by GitHub | 2026-10-30T23:13:01Z |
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

An attacker who uses this vulnerability can craft a PDF which leads to large memory usage. This requires parsing the page tree with many shared resources.

##### Patches

This has been fixed in [pypdf==6.21.4](https://github.com/py-pdf/pypdf/releases/tag/6.21.4).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4290](https://github.com/py-pdf/pypdf/pull/4290).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-cggf-277g-3q54>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-119204>
- WEB: <https://github.com/py-pdf/pypdf/pull/4290>
- WEB: <https://github.com/py-pdf/pypdf/commit/ea4ac663133f1b3de1d7a8f2e6fa239802fde79e>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.4>
