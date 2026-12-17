---
id: "ghsa-5rmc-48h2-hvcm"
title: "GHSA-5rmc-48h2-hvcm: AIOHTTP: WebSocket receive queue limits bypassed by small or compressed messages"
aliases:
  - "GHSA-5rmc-48h2-hvcm"
  - "CVE-2026-128132"
order: 79738883
ghsa:
  id: "GHSA-5rmc-48h2-hvcm"
  severity: "HIGH"
  published: "2026-11-16T14:51:01Z"
  modified: "2026-11-16T14:51:01Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-5rmc-48h2-hvcm: AIOHTTP: WebSocket receive queue limits bypassed by small or compressed messages

| Field | Value |
| --- | --- |
| Advisory | GHSA-5rmc-48h2-hvcm |
| Aliases | CVE-2026-128132 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-11-16T14:51:01Z |
| Modified | 2026-11-16T14:51:01Z |
| Reviewed by GitHub | 2026-11-16T14:51:01Z |
| Published by NVD | 2026-11-13T21:17:45Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | aiohttp | introduced 0, fixed 3.14.4 | \<= 3.14.3 |

## Details

##### Summary

The WebSocket reader continued parsing frames already received after the receive queue had paused the transport, and empty messages were not counted towards the queue size. With permessage-deflate, a single read of compressed frames could add many megabytes of decompressed messages to the queue.

##### Impact

An attacker could cause excessive memory use in a WebSocket server, or a malicious server against a client, by sending many small or compressed messages faster than the application consumes them.

---

Patch: https://github.com/aio-libs/aiohttp/commit/0ae507423f681161efa77d20052b4054397c7fb6

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-5rmc-48h2-hvcm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128132>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13393>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13545>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13546>
- WEB: <https://github.com/aio-libs/aiohttp/commit/0ae507423f681161efa77d20052b4054397c7fb6>
- WEB: <https://github.com/aio-libs/aiohttp/commit/5e54037933fa8422be5fa8a2002d118ed2d4e5e0>
- WEB: <https://github.com/aio-libs/aiohttp/commit/b62321b6fa264a89f4aca084ad60fc38a59ffa51>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
