---
id: "ghsa-vxwm-8m4v-3m2w"
title: "GHSA-vxwm-8m4v-3m2w: pypdf allows excessive memory use through crafted CMap entries"
aliases:
  - "GHSA-vxwm-8m4v-3m2w"
  - "CVE-2026-150312"
order: 79738777
ghsa:
  id: "GHSA-vxwm-8m4v-3m2w"
  severity: "HIGH"
  published: "2026-12-22T18:45:44Z"
  modified: "2026-12-22T18:45:45Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
    - "CWE-789"
---

# GHSA-vxwm-8m4v-3m2w: pypdf allows excessive memory use through crafted CMap entries

| Field | Value |
| --- | --- |
| Advisory | GHSA-vxwm-8m4v-3m2w |
| Aliases | CVE-2026-150312 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-12-22T18:45:44Z |
| Modified | 2026-12-22T18:45:45Z |
| Reviewed by GitHub | 2026-12-22T18:45:44Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 7.2.0 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to large memory usage. This requires loading the cmaps of the file, where too large entries were only rejected after already splitting the input.

##### Patches

This has been fixed in [pypdf==7.2.0](https://github.com/py-pdf/pypdf/releases/tag/7.2.0).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4531](https://github.com/py-pdf/pypdf/pull/4531).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-vxwm-8m4v-3m2w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-150312>
- WEB: <https://github.com/py-pdf/pypdf/pull/4531>
- WEB: <https://github.com/py-pdf/pypdf/commit/9cf6e8bdde4cbbde3f62730c993c6664dae13519>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/7.2.0>
- WEB: <https://www.vulncheck.com/advisories/pypdf-before-7.2.0-excessive-memory-usage-via-cmap-parsing>
