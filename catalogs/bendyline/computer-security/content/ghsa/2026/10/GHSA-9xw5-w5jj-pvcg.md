---
id: "ghsa-9xw5-w5jj-pvcg"
title: "GHSA-9xw5-w5jj-pvcg: AIOHTTP: File descriptor exhaustion in multipart requests"
aliases:
  - "GHSA-9xw5-w5jj-pvcg"
  - "CVE-2026-111066"
order: 79738979
ghsa:
  id: "GHSA-9xw5-w5jj-pvcg"
  severity: "HIGH"
  published: "2026-10-20T19:52:09Z"
  modified: "2026-10-20T19:52:09Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-9xw5-w5jj-pvcg: AIOHTTP: File descriptor exhaustion in multipart requests

| Field | Value |
| --- | --- |
| Advisory | GHSA-9xw5-w5jj-pvcg |
| Aliases | CVE-2026-111066 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-20T19:52:09Z |
| Modified | 2026-10-20T19:52:09Z |
| Reviewed by GitHub | 2026-10-20T19:52:09Z |
| Published by NVD | 2026-10-19T17:17:03Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | aiohttp | introduced 2.0.0, fixed 3.14.4 |  |

## Details

##### Summary

An attacker can exhaust file descriptors with specially crafted multipart requests.

##### Impact

If a handler uses `Request.post()`, it may be possible for an attacker to use an unlimited number of file descriptors, potentially resulting in resource exhaustion.

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-9xw5-w5jj-pvcg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-111066>
- WEB: <https://github.com/aio-libs/aiohttp/commit/2d94633b7f1b4c1ba07d647b629a8440652b2d09>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
