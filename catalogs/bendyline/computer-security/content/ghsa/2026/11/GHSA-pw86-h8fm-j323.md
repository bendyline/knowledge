---
id: "ghsa-pw86-h8fm-j323"
title: "GHSA-pw86-h8fm-j323: AIOHTTP: Unbounded buffering of data received during an upgrade request"
aliases:
  - "GHSA-pw86-h8fm-j323"
  - "CVE-2026-128129"
order: 79738883
ghsa:
  id: "GHSA-pw86-h8fm-j323"
  severity: "HIGH"
  published: "2026-11-16T14:52:05Z"
  modified: "2026-11-16T14:52:05Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-770"
---

# GHSA-pw86-h8fm-j323: AIOHTTP: Unbounded buffering of data received during an upgrade request

| Field | Value |
| --- | --- |
| Advisory | GHSA-pw86-h8fm-j323 |
| Aliases | CVE-2026-128129 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-11-16T14:52:05Z |
| Modified | 2026-11-16T14:52:05Z |
| Reviewed by GitHub | 2026-11-16T14:52:05Z |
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

While a request flagged as an upgrade (e.g. a WebSocket handshake) was being handled, all further data received on the connection was buffered with no size limit or flow control until the handler completed.

##### Impact

An attacker could cause unbounded memory use by streaming data behind an upgrade request to any handler that does not immediately accept or reject the upgrade.

---

Patch: https://github.com/aio-libs/aiohttp/commit/3d850ee9b92573c7e913821cbcb96005beb3f4df

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-pw86-h8fm-j323>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128129>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13501>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13511>
- WEB: <https://github.com/aio-libs/aiohttp/commit/3d850ee9b92573c7e913821cbcb96005beb3f4df>
- WEB: <https://github.com/aio-libs/aiohttp/commit/c207cadb257e0959b192ffca0548eca8c71eb96a>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
