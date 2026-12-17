---
id: "ghsa-h4cc-hm5h-fmm9"
title: "GHSA-h4cc-hm5h-fmm9: AIOHTTP: Concatenated compressed streams cause excessive CPU use"
aliases:
  - "GHSA-h4cc-hm5h-fmm9"
  - "CVE-2026-128131"
order: 79738883
ghsa:
  id: "GHSA-h4cc-hm5h-fmm9"
  severity: "HIGH"
  published: "2026-11-16T14:51:27Z"
  modified: "2026-11-16T14:51:27Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-h4cc-hm5h-fmm9: AIOHTTP: Concatenated compressed streams cause excessive CPU use

| Field | Value |
| --- | --- |
| Advisory | GHSA-h4cc-hm5h-fmm9 |
| Aliases | CVE-2026-128131 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-16T14:51:27Z |
| Modified | 2026-11-16T14:51:27Z |
| Reviewed by GitHub | 2026-11-16T14:51:27Z |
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

When decompressing a payload made up of many concatenated compressed members (gzip, deflate or zstd), each member was decoded by passing the entire remaining input to a new decompressor, resulting in quadratic CPU time. Empty members produce no output, so `client_max_size` and output backpressure did not limit the work.

##### Impact

An attacker could block the event loop of a server with a specially crafted compressed request body or WebSocket message. A malicious server could do the same to a client.

---

Patch: https://github.com/aio-libs/aiohttp/commit/d925a80539ffd227da1d93ab4a5bff123cc777db

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-h4cc-hm5h-fmm9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128131>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13362>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13391>
- WEB: <https://github.com/aio-libs/aiohttp/commit/d041d4d0fd48c3f0832084d33be16cf1c4835f85>
- WEB: <https://github.com/aio-libs/aiohttp/commit/d925a80539ffd227da1d93ab4a5bff123cc777db>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
