---
id: "ghsa-2g87-pp6c-29x5"
title: "GHSA-2g87-pp6c-29x5: aiohttp: Multiple instances of excessive or unbounded memory/CPU use"
aliases:
  - "GHSA-2g87-pp6c-29x5"
  - "CVE-2026-123817"
order: 79738980
ghsa:
  id: "GHSA-2g87-pp6c-29x5"
  severity: "HIGH"
  published: "2026-10-19T17:07:23Z"
  modified: "2026-11-09T21:18:33Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-770"
---

# GHSA-2g87-pp6c-29x5: aiohttp: Multiple instances of excessive or unbounded memory/CPU use

| Field | Value |
| --- | --- |
| Advisory | GHSA-2g87-pp6c-29x5 |
| Aliases | CVE-2026-123817 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-19T17:07:23Z |
| Modified | 2026-11-09T21:18:33Z |
| Reviewed by GitHub | 2026-10-19T17:07:23Z |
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

While reassembling a WebSocket frame that arrived across many small transport reads, the reader kept one `bytes` object per read with no bound on the count. The per-object overhead is many times larger than the payload bytes, so a frame delivered a few bytes at a time could use far more memory than `max_msg_size` allows.

##### Impact

An attacker could cause excessive memory use in a WebSocket server, or a malicious server against a client, by sending a frame in a large number of tiny segments.

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-2g87-pp6c-29x5>
- WEB: <https://github.com/aio-libs/aiohttp/commit/09bcaa73ff084a0c539bbf16a0a78743acb7141f>
- WEB: <https://github.com/aio-libs/aiohttp/commit/0ae507423f681161efa77d20052b4054397c7fb6>
- WEB: <https://github.com/aio-libs/aiohttp/commit/3d850ee9b92573c7e913821cbcb96005beb3f4df>
- WEB: <https://github.com/aio-libs/aiohttp/commit/47babd8c23ca79e2bae6cc8dcb5752b61e369fc7>
- WEB: <https://github.com/aio-libs/aiohttp/commit/615fec3d4f088f30d2ee72cad760152e92aa1c53>
- WEB: <https://github.com/aio-libs/aiohttp/commit/6963ee0befec1502b6bb7b4db6c72d044c08f4fa>
- WEB: <https://github.com/aio-libs/aiohttp/commit/6a4f6682817839313b04b8e5cea2b39c1a88ab4f>
- WEB: <https://github.com/aio-libs/aiohttp/commit/8cfbe9abe5e11b84006a10f9bdf82bf607671dab>
- WEB: <https://github.com/aio-libs/aiohttp/commit/a555ab698e08e9baea7386d5b4c0761cb8956fdd>
- WEB: <https://github.com/aio-libs/aiohttp/commit/c6ac0e44c3c573ff9616f4a6a532992538b31e43>
- WEB: <https://github.com/aio-libs/aiohttp/commit/d925a80539ffd227da1d93ab4a5bff123cc777db>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
