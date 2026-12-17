---
id: "ghsa-5wr8-gcqf-gqf3"
title: "GHSA-5wr8-gcqf-gqf3: aiohttp server lacks an initial request/header timeout"
aliases:
  - "GHSA-5wr8-gcqf-gqf3"
  - "CVE-2026-111064"
order: 79738980
ghsa:
  id: "GHSA-5wr8-gcqf-gqf3"
  severity: "HIGH"
  published: "2026-10-19T17:08:04Z"
  modified: "2026-10-19T17:08:04Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-770"
---

# GHSA-5wr8-gcqf-gqf3: aiohttp server lacks an initial request/header timeout

| Field | Value |
| --- | --- |
| Advisory | GHSA-5wr8-gcqf-gqf3 |
| Aliases | CVE-2026-111064 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-19T17:08:04Z |
| Modified | 2026-10-19T17:08:04Z |
| Reviewed by GitHub | 2026-10-19T17:08:04Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | aiohttp | introduced 0, fixed 3.14.4 | \<= 3.14.3 |

## Details

##### Summary

The keepalive timeout was not used during the initial portion of a request.

##### Impact

An attacker could keep an idle connection open indefinitely before sending any data.

##### Workaround

Use a reverse proxy (as recommended for all production deployments) with sensible keepalive limits.

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-5wr8-gcqf-gqf3>
- WEB: <https://github.com/aio-libs/aiohttp/commit/be846822b4b3a5a54b6163e794b42dc06fba54a3>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
