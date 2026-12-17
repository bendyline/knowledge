---
id: "ghsa-vcw3-r3fx-j444"
title: "GHSA-vcw3-r3fx-j444: Ajenti has potential Remote Code Execution"
aliases:
  - "GHSA-vcw3-r3fx-j444"
  - "CVE-2026-27975"
order: 79738972
ghsa:
  id: "GHSA-vcw3-r3fx-j444"
  severity: "HIGH"
  published: "2026-10-27T13:27:58Z"
  modified: "2026-10-27T13:27:58Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aj"
  cwes:
    - "CWE-284"
---

# GHSA-vcw3-r3fx-j444: Ajenti has potential Remote Code Execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-vcw3-r3fx-j444 |
| Aliases | CVE-2026-27975 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U` |
| Weaknesses | [CWE-284](https://cwe.mitre.org/data/definitions/284.html) |
| Published | 2026-10-27T13:27:58Z |
| Modified | 2026-10-27T13:27:58Z |
| Reviewed by GitHub | 2026-10-27T13:27:58Z |
| Published by NVD | 2026-02-26T03:16:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | aj | introduced 0, fixed 2.2.13 |  |

## Details

##### Impact

An unauthenticated user could gain access to a server to execute arbitrary code on this server.

##### Patches

This is fixed in the version 2.2.13. Users should upgrade to this version as soon as possible.

## References

- WEB: <https://github.com/ajenti/ajenti/security/advisories/GHSA-vcw3-r3fx-j444>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-27975>
- PACKAGE: <https://github.com/ajenti/ajenti>
- WEB: <https://github.com/ajenti/ajenti/releases/tag/v2.2.13>
