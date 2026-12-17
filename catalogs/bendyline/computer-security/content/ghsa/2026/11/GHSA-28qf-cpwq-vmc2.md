---
id: "ghsa-28qf-cpwq-vmc2"
title: "GHSA-28qf-cpwq-vmc2: AIOHTTP: Pure-Python parser request replay and buffer growth behind a declined upgrade"
aliases:
  - "GHSA-28qf-cpwq-vmc2"
  - "CVE-2026-128130"
order: 79738883
ghsa:
  id: "GHSA-28qf-cpwq-vmc2"
  severity: "HIGH"
  published: "2026-11-16T14:51:53Z"
  modified: "2026-11-16T14:51:53Z"
  ecosystems:
    - "PyPI"
  packages:
    - "aiohttp"
  cwes:
    - "CWE-770"
    - "CWE-835"
---

# GHSA-28qf-cpwq-vmc2: AIOHTTP: Pure-Python parser request replay and buffer growth behind a declined upgrade

| Field | Value |
| --- | --- |
| Advisory | GHSA-28qf-cpwq-vmc2 |
| Aliases | CVE-2026-128130 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html), [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-11-16T14:51:53Z |
| Modified | 2026-11-16T14:51:53Z |
| Reviewed by GitHub | 2026-11-16T14:51:53Z |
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

When the pipelined request queue was full, the pure-Python parser stored the unparsed remainder internally and also returned it to the caller. After a handler declined an upgrade request, the buffered data was re-fed, so the buffer grew with each handled request and already-handled requests were dispatched to the application again.

##### Impact

If users are using the Python parser (`AIOHTTP_NO_EXTENSIONS`, or not a standard wheel installed), an attacker could cause excessive memory use and cause pipelined requests to be processed more than once.

##### Workaround

Switch to the default C parser.

---

Patch: https://github.com/aio-libs/aiohttp/commit/47babd8c23ca79e2bae6cc8dcb5752b61e369fc7

## References

- WEB: <https://github.com/aio-libs/aiohttp/security/advisories/GHSA-28qf-cpwq-vmc2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128130>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13356>
- WEB: <https://github.com/aio-libs/aiohttp/pull/13360>
- WEB: <https://github.com/aio-libs/aiohttp/commit/47babd8c23ca79e2bae6cc8dcb5752b61e369fc7>
- WEB: <https://github.com/aio-libs/aiohttp/commit/72eaa429cf89b1e20212590f3e704444239569fb>
- PACKAGE: <https://github.com/aio-libs/aiohttp>
- WEB: <https://github.com/aio-libs/aiohttp/releases/tag/v3.14.4>
