---
id: "ghsa-jm3w-gw2p-xjfj"
title: "GHSA-jm3w-gw2p-xjfj: AIOHTTP: Event loop stall in add_domain() wildcard matching"
aliases:
  - "GHSA-jm3w-gw2p-xjfj"
  - "CVE-2026-128124"
order: 79738883
ghsa:
  id: "GHSA-jm3w-gw2p-xjfj"
  severity: "HIGH"
  published: "2026-11-16T14:56:35Z"
  modified: "2026-11-16T14:56:35Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-1333"
---

# GHSA-jm3w-gw2p-xjfj: AIOHTTP: Event loop stall in add_domain() wildcard matching

| Field | Value |
| --- | --- |
| Advisory | GHSA-jm3w-gw2p-xjfj |
| Aliases | CVE-2026-128124 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-11-16T14:56:35Z |
| Modified | 2026-11-16T14:56:35Z |
| Reviewed by GitHub | 2026-11-16T14:56:35Z |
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

`Application.add_domain()` compiled each `*` in a host mask to `[^:]*`. With two or more wildcards in a mask, matching a long `Host` header that does not match the mask took polynomial time on the event loop.

##### Impact

An attacker could stall a server that registers a domain mask with more than one wildcard by sending requests with a long `Host` header.

##### Workaround

Use at most one `*` in a domain mask.

---

Patch: https://github.com/aio-libs/aiohttp/commit/c6ac0e44c3c573ff9616f4a6a532992538b31e43

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-jm3w-gw2p-xjfj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128124>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13943>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13945>
- WEB: <https://github.com/aio-libs/aiohttp/commit/766b882820da0651c84090e366a3b024b4a263c9>
- WEB: <https://github.com/aio-libs/aiohttp/commit/c6ac0e44c3c573ff9616f4a6a532992538b31e43>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
