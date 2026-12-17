---
id: "ghsa-php9-fj8v-98fj"
title: "GHSA-php9-fj8v-98fj: pypdf: Possible long runtimes when generating appearance streams"
aliases:
  - "GHSA-php9-fj8v-98fj"
  - "CVE-2026-102998"
order: 79738998
ghsa:
  id: "GHSA-php9-fj8v-98fj"
  severity: "HIGH"
  published: "2026-10-01T15:07:21Z"
  modified: "2026-10-01T15:07:21Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
---

# GHSA-php9-fj8v-98fj: pypdf: Possible long runtimes when generating appearance streams

| Field | Value |
| --- | --- |
| Advisory | GHSA-php9-fj8v-98fj |
| Aliases | CVE-2026-102998 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-01T15:07:21Z |
| Modified | 2026-10-01T15:07:21Z |
| Reviewed by GitHub | 2026-10-01T15:07:21Z |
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

An attacker who uses this vulnerability can craft a PDF which leads to long runtimes. This requires updating form field values with flattening enabled, which triggers appearance stream generation.

##### Patches

This has been fixed in [pypdf==6.19.0](https://github.com/py-pdf/pypdf/releases/tag/6.19.0).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4087](https://github.com/py-pdf/pypdf/pull/4087).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-php9-fj8v-98fj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102998>
- WEB: <https://github.com/py-pdf/pypdf/pull/4087>
- WEB: <https://github.com/py-pdf/pypdf/commit/959467a9b95be83e2dc5ae873ece5f371263ede7>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.19.0>
