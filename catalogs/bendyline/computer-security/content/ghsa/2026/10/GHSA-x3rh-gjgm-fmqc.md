---
id: "ghsa-x3rh-gjgm-fmqc"
title: "GHSA-x3rh-gjgm-fmqc: pypdf has possible large memory usage when parsing cross-reference streams"
aliases:
  - "GHSA-x3rh-gjgm-fmqc"
  - "CVE-2026-119209"
order: 79738969
ghsa:
  id: "GHSA-x3rh-gjgm-fmqc"
  severity: "HIGH"
  published: "2026-10-30T23:07:28Z"
  modified: "2026-10-30T23:07:28Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-x3rh-gjgm-fmqc: pypdf has possible large memory usage when parsing cross-reference streams

| Field | Value |
| --- | --- |
| Advisory | GHSA-x3rh-gjgm-fmqc |
| Aliases | CVE-2026-119209 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-30T23:07:28Z |
| Modified | 2026-10-30T23:07:28Z |
| Reviewed by GitHub | 2026-10-30T23:07:28Z |
| Published by NVD | 2026-10-29T21:17:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.21.3 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to large memory usage. This requires opening a file with cross-reference streams.

##### Patches

This has been fixed in [pypdf==6.21.3](https://github.com/py-pdf/pypdf/releases/tag/6.21.3).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4269](https://github.com/py-pdf/pypdf/pull/4269).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-x3rh-gjgm-fmqc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-119209>
- WEB: <https://github.com/py-pdf/pypdf/pull/4269>
- WEB: <https://github.com/py-pdf/pypdf/commit/a93fe3a901fd00af38f0a105c3ba7175fa72dcb4>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.3>
