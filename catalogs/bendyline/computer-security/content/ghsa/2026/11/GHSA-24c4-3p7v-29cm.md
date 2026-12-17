---
id: "ghsa-24c4-3p7v-29cm"
title: "GHSA-24c4-3p7v-29cm: AIOHTTP: Base64 multipart parts bypass client_max_size"
aliases:
  - "GHSA-24c4-3p7v-29cm"
  - "CVE-2026-128127"
order: 79738883
ghsa:
  id: "GHSA-24c4-3p7v-29cm"
  severity: "HIGH"
  published: "2026-11-16T14:53:12Z"
  modified: "2026-11-16T14:53:12Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-400"
---

# GHSA-24c4-3p7v-29cm: AIOHTTP: Base64 multipart parts bypass client_max_size

| Field | Value |
| --- | --- |
| Advisory | GHSA-24c4-3p7v-29cm |
| Aliases | CVE-2026-128127 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-11-16T14:53:12Z |
| Modified | 2026-11-16T14:53:12Z |
| Reviewed by GitHub | 2026-11-16T14:53:12Z |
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

When reading a multipart part with `Content-Transfer-Encoding: base64`, `BodyPartReader.read_chunk()` kept reading until the chunk length was a multiple of 4, with no byte limit. A part with a short `Content-Length`, or a long run of whitespace, could cause the entire remaining body to be read into memory within a single call before any size check, or spin on the event loop.

##### Impact

An attacker could bypass `client_max_size` to cause excessive memory use, or block the event loop, with a specially crafted multipart request to any handler that reads multipart data.

---

Patch: https://github.com/aio-libs/aiohttp/commit/a555ab698e08e9baea7386d5b4c0761cb8956fdd

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-24c4-3p7v-29cm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128127>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13509>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13513>
- WEB: <https://github.com/aio-libs/aiohttp/commit/2d9c5c1062eff0034fb3ab120897a6c1b3ff7041>
- WEB: <https://github.com/aio-libs/aiohttp/commit/a555ab698e08e9baea7386d5b4c0761cb8956fdd>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
