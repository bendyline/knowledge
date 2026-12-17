---
id: "ghsa-3rp8-rxj8-mvjw"
title: "GHSA-3rp8-rxj8-mvjw: AIOHTTP: WebSocket max_msg_size bypass via integer overflow"
aliases:
  - "GHSA-3rp8-rxj8-mvjw"
  - "CVE-2026-128128"
order: 79738883
ghsa:
  id: "GHSA-3rp8-rxj8-mvjw"
  severity: "HIGH"
  published: "2026-11-16T14:52:40Z"
  modified: "2026-11-16T14:52:40Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-770"
---

# GHSA-3rp8-rxj8-mvjw: AIOHTTP: WebSocket max_msg_size bypass via integer overflow

| Field | Value |
| --- | --- |
| Advisory | GHSA-3rp8-rxj8-mvjw |
| Aliases | CVE-2026-128128 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-11-16T14:52:40Z |
| Modified | 2026-11-16T14:52:40Z |
| Reviewed by GitHub | 2026-11-16T14:52:40Z |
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

The `max_msg_size` check in the WebSocket reader added the declared frame length to the size of the partial message already buffered. In the C extension this addition is 64-bit arithmetic, so a declared length close to 2**63 overflowed and the check passed.

##### Impact

An attacker could bypass `max_msg_size` and cause unbounded memory use by streaming an oversized WebSocket message after a small non-final fragment.

##### Workaround

If unable to upgrade, the Python reader is unaffected and can be used with `AIOHTTP_NO_EXTENSIONS=1`.

---

Patch: https://github.com/aio-libs/aiohttp/commit/8cfbe9abe5e11b84006a10f9bdf82bf607671dab

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-3rp8-rxj8-mvjw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128128>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13415>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13494>
- WEB: <https://github.com/aio-libs/aiohttp/commit/8c8906a19f64e52ef6a7d44d65217eb3c5af413f>
- WEB: <https://github.com/aio-libs/aiohttp/commit/8cfbe9abe5e11b84006a10f9bdf82bf607671dab>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
