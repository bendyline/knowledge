---
id: "ghsa-9fpx-fr6j-2vh6"
title: "GHSA-9fpx-fr6j-2vh6: GeoNode has OS command injection via uploaded file layer name"
aliases:
  - "GHSA-9fpx-fr6j-2vh6"
  - "CVE-2026-33050"
order: 79738893
ghsa:
  id: "GHSA-9fpx-fr6j-2vh6"
  severity: "HIGH"
  published: "2026-11-06T19:39:38Z"
  modified: "2026-11-06T19:39:38Z"
  ecosystems:
    - "PyPI"
  packages:
    - "GeoNode"
  cwes:
    - "CWE-78"
---

# GHSA-9fpx-fr6j-2vh6: GeoNode has OS command injection via uploaded file layer name

| Field | Value |
| --- | --- |
| Advisory | GHSA-9fpx-fr6j-2vh6 |
| Aliases | CVE-2026-33050 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-11-06T19:39:38Z |
| Modified | 2026-11-06T19:39:38Z |
| Reviewed by GitHub | 2026-11-06T19:39:38Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | GeoNode | introduced 0, fixed 5.1.0 |  |

## Details

Arbitrary OS commands can be executed on the GeoNode by uploading a vector file with a crafted layer name.

## References

- WEB: <https://github.com/GeoNode/geonode/security/advisories/GHSA-9fpx-fr6j-2vh6>
- WEB: <https://github.com/GeoNode/geonode/commit/1408290c0bb54872924a9b334a516db9758a2180>
- PACKAGE: <https://github.com/GeoNode/geonode>
