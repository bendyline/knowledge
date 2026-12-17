---
id: "ghsa-4vqv-7265-gm2w"
title: "GHSA-4vqv-7265-gm2w: pypdf has possible large memory usage for exceptions in strict mode"
aliases:
  - "GHSA-4vqv-7265-gm2w"
  - "CVE-2026-119207"
order: 79738969
ghsa:
  id: "GHSA-4vqv-7265-gm2w"
  severity: "HIGH"
  published: "2026-10-30T23:08:39Z"
  modified: "2026-10-30T23:08:40Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
    - "CWE-405"
---

# GHSA-4vqv-7265-gm2w: pypdf has possible large memory usage for exceptions in strict mode

| Field | Value |
| --- | --- |
| Advisory | GHSA-4vqv-7265-gm2w |
| Aliases | CVE-2026-119207 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-405](https://cwe.mitre.org/data/definitions/405.html) |
| Published | 2026-10-30T23:08:39Z |
| Modified | 2026-10-30T23:08:40Z |
| Reviewed by GitHub | 2026-10-30T23:08:39Z |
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

An attacker who uses this vulnerability can craft a PDF which leads to large memory usage. This requires loading an invalid dictionary.

##### Patches

This has been fixed in [pypdf==6.21.3](https://github.com/py-pdf/pypdf/releases/tag/6.21.3).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4265](https://github.com/py-pdf/pypdf/pull/4265).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-4vqv-7265-gm2w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-119207>
- WEB: <https://github.com/py-pdf/pypdf/pull/4265>
- WEB: <https://github.com/py-pdf/pypdf/commit/64270258c0eced720f7960aecf8cef31afd39f8d>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.3>
