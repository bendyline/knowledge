---
id: "ghsa-f7hx-52q9-hcrf"
title: "GHSA-f7hx-52q9-hcrf: Payload: Unauthorized update to collection documents"
aliases:
  - "GHSA-f7hx-52q9-hcrf"
  - "CVE-2026-105859"
order: 79738992
ghsa:
  id: "GHSA-f7hx-52q9-hcrf"
  severity: "CRITICAL"
  published: "2026-10-07T20:28:27Z"
  modified: "2026-10-07T20:28:27Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-639"
    - "CWE-862"
---

# GHSA-f7hx-52q9-hcrf: Payload: Unauthorized update to collection documents

| Field | Value |
| --- | --- |
| Advisory | GHSA-f7hx-52q9-hcrf |
| Aliases | CVE-2026-105859 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-10-07T20:28:27Z |
| Modified | 2026-10-07T20:28:27Z |
| Reviewed by GitHub | 2026-10-07T20:28:27Z |
| Published by NVD | 2026-10-06T17:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact

An attacker can submit a request to a specific endpoint that permits collection documents to be updated regardless of access control and field level access control.

**You are affected if:**

- You are configuring `orderable: true` with any collection or join field.

#### Patches

In the patched version access control is properly enforced.

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-f7hx-52q9-hcrf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105859>
- WEB: <https://github.com/payloadcms/payload/commit/36fa9af73dd04fa59f4b4a06d11454538c4c1409>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
