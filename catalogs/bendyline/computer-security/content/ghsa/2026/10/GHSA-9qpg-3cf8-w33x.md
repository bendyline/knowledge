---
id: "ghsa-9qpg-3cf8-w33x"
title: "GHSA-9qpg-3cf8-w33x: Payload: Uploaded XML files could execute same-origin JavaScript"
aliases:
  - "GHSA-9qpg-3cf8-w33x"
  - "CVE-2026-105868"
order: 79738992
ghsa:
  id: "GHSA-9qpg-3cf8-w33x"
  severity: "HIGH"
  published: "2026-10-07T20:28:53Z"
  modified: "2026-10-07T20:28:53Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-434"
---

# GHSA-9qpg-3cf8-w33x: Payload: Uploaded XML files could execute same-origin JavaScript

| Field | Value |
| --- | --- |
| Advisory | GHSA-9qpg-3cf8-w33x |
| Aliases | CVE-2026-105868 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-434](https://cwe.mitre.org/data/definitions/434.html) |
| Published | 2026-10-07T20:28:53Z |
| Modified | 2026-10-07T20:28:53Z |
| Reviewed by GitHub | 2026-10-07T20:28:53Z |
| Published by NVD | 2026-10-06T17:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

##### Impact
Under certain local upload configurations, an uploaded XML file and stylesheet could execute JavaScript in the Payload origin when a logged-in user opens the file.

You are affected if:
- You accept XML uploads (accepted by default).

##### Patches
Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

##### Workarounds
Disallow XML/XSL uploads.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-9qpg-3cf8-w33x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105868>
- WEB: <https://github.com/payloadcms/payload/commit/a8c3a8e8e2680c96ec4f66f5b3854c5df6c35adf>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
