---
id: "ghsa-jr96-gvgh-j3r4"
title: "GHSA-jr96-gvgh-j3r4: pypdf: Possible long runtimes for repeated malformed cross-reference entries (Follow-up)"
aliases:
  - "GHSA-jr96-gvgh-j3r4"
  - "CVE-2026-115585"
order: 79738976
ghsa:
  id: "GHSA-jr96-gvgh-j3r4"
  severity: "HIGH"
  published: "2026-10-23T20:54:27Z"
  modified: "2026-10-23T20:54:27Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pypdf"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-jr96-gvgh-j3r4: pypdf: Possible long runtimes for repeated malformed cross-reference entries (Follow-up)

| Field | Value |
| --- | --- |
| Advisory | GHSA-jr96-gvgh-j3r4 |
| Aliases | CVE-2026-115585 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-10-23T20:54:27Z |
| Modified | 2026-10-23T20:54:27Z |
| Reviewed by GitHub | 2026-10-23T20:54:27Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pypdf | introduced 0, fixed 6.21.2 |  |

## Details

##### Impact

An attacker who uses this vulnerability can craft a PDF which leads to long runtimes. This requires cross-reference streams with repeated malformed cross-reference streams.

##### Patches

This has been fixed in [pypdf==6.21.2](https://github.com/py-pdf/pypdf/releases/tag/6.21.2).

##### Workarounds

If you cannot upgrade yet, consider applying the changes from PR [#4240](https://github.com/py-pdf/pypdf/pull/4240).

##### Notes

This is a follow-up to https://github.com/py-pdf/pypdf/security/advisories/GHSA-55h5-xmcq-c37v, which had the side-effect of still loading the whole stream again despite the cache being present.

## References

- WEB: <https://github.com/py-pdf/pypdf/security/advisories/GHSA-jr96-gvgh-j3r4>
- WEB: <https://github.com/py-pdf/pypdf/pull/4240>
- WEB: <https://github.com/py-pdf/pypdf/commit/68a0e5046cc9e14a6c24a21a713f3c7fbde18b4b>
- PACKAGE: <https://github.com/py-pdf/pypdf>
- WEB: <https://github.com/py-pdf/pypdf/releases/tag/6.21.2>
