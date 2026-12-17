---
id: "ghsa-jw7q-gvrg-4vj3"
title: "GHSA-jw7q-gvrg-4vj3: pypdf: Possible long runtimes for partially malformed FlateDecode streams (Follow-up)"
aliases:
  - "GHSA-jw7q-gvrg-4vj3"
  - "CVE-2026-102997"
order: 79738998
ghsa:
  id: "GHSA-jw7q-gvrg-4vj3"
  severity: "HIGH"
  published: "2026-10-01T15:06:33Z"
  modified: "2026-10-01T15:06:34Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-jw7q-gvrg-4vj3: pypdf: Possible long runtimes for partially malformed FlateDecode streams (Follow-up)

| Field | Value |
| --- | --- |
| Advisory | GHSA-jw7q-gvrg-4vj3 |
| Aliases | CVE-2026-102997 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-10-01T15:06:33Z |
| Modified | 2026-10-01T15:06:34Z |
| Reviewed by GitHub | 2026-10-01T15:06:33Z |
| Published by NVD | 2026-09-30T21:17:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.18.1 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to long runtimes. This requires a partially malformed `/FlateDecode` stream, where the byte-by-byte decompression is used.

##### Patches

This has been fixed in [pypdf==6.18.1](https://github.com/py-pdf/pypdf/releases/tag/6.18.1).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4073](https://github.com/py-pdf/pypdf/pull/4073).

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-jw7q-gvrg-4vj3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102997>
- WEB: <https://github.com/py-pdf/pypdf/pull/4073>
- WEB: <https://github.com/py-pdf/pypdf/commit/d9d38cf99b115deb562d3b68f36c33027bc04f79>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.18.1>
