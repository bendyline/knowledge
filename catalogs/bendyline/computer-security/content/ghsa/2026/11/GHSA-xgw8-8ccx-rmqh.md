---
id: "ghsa-xgw8-8ccx-rmqh"
title: "GHSA-xgw8-8ccx-rmqh: AIOHTTP: Too many URL-encoded form fields block the event loop"
aliases:
  - "GHSA-xgw8-8ccx-rmqh"
  - "CVE-2026-128126"
order: 79738883
ghsa:
  id: "GHSA-xgw8-8ccx-rmqh"
  severity: "HIGH"
  published: "2026-11-16T14:54:10Z"
  modified: "2026-11-16T14:54:10Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-407"
---

# GHSA-xgw8-8ccx-rmqh: AIOHTTP: Too many URL-encoded form fields block the event loop

| Field | Value |
| --- | --- |
| Advisory | GHSA-xgw8-8ccx-rmqh |
| Aliases | CVE-2026-128126 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-16T14:54:10Z |
| Modified | 2026-11-16T14:54:10Z |
| Reviewed by GitHub | 2026-11-16T14:54:10Z |
| Published by NVD | 2026-11-13T21:17:44Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | aiohttp | introduced 0, fixed 3.14.4 | \<= 3.14.3 |

## Details

##### Summary

`Request.post()` had no limit on the number of fields in a URL-encoded form body. Inserting a large number of repeated keys into a `MultiDict` took quadratic time on the event loop.

##### Impact

An attacker could block the event loop with a form POST within the default `client_max_size` to any handler that calls `Request.post()`.

---

Patch: https://github.com/aio-libs/aiohttp/commit/615fec3d4f088f30d2ee72cad760152e92aa1c53

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-xgw8-8ccx-rmqh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128126>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13738>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13741>
- WEB: <https://github.com/aio-libs/aiohttp/commit/615fec3d4f088f30d2ee72cad760152e92aa1c53>
- WEB: <https://github.com/aio-libs/aiohttp/commit/8b0100572936df28977b9de8a6cc7e464c0b521e>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
