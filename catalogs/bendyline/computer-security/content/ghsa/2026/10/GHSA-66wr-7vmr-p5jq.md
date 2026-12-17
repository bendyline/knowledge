---
id: "ghsa-66wr-7vmr-p5jq"
title: "GHSA-66wr-7vmr-p5jq: Payload authentication token field handling issue"
aliases:
  - "GHSA-66wr-7vmr-p5jq"
  - "CVE-2026-105863"
order: 79738992
ghsa:
  id: "GHSA-66wr-7vmr-p5jq"
  severity: "CRITICAL"
  published: "2026-10-07T20:28:18Z"
  modified: "2026-10-07T20:28:18Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-290"
    - "CWE-915"
---

# GHSA-66wr-7vmr-p5jq: Payload authentication token field handling issue

| Field | Value |
| --- | --- |
| Advisory | GHSA-66wr-7vmr-p5jq |
| Aliases | CVE-2026-105863 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-290](https://cwe.mitre.org/data/definitions/290.html), [CWE-915](https://cwe.mitre.org/data/definitions/915.html) |
| Published | 2026-10-07T20:28:18Z |
| Modified | 2026-10-07T20:28:18Z |
| Reviewed by GitHub | 2026-10-07T20:28:18Z |
| Published by NVD | 2026-10-06T17:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 3.0.0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

##### Impact

Under certain field configurations, Payload could include unintended values in the authentication token issued at login.

You are affected if:

- You use an affected Payload version and have configured a custom field option that maps a field to a reserved authentication claim name.

##### Patches
Payload now restricts which field configuration options can influence the contents of the authentication token.

Users should upgrade payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

##### Workarounds
There is no complete workaround. Users should upgrade payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-66wr-7vmr-p5jq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105863>
- WEB: <https://github.com/payloadcms/payload/commit/56cd5cd050a57daebf33159e41e5ff9d4a45239c>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
