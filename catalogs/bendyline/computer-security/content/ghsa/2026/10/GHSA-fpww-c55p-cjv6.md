---
id: "ghsa-fpww-c55p-cjv6"
title: "GHSA-fpww-c55p-cjv6: Payload: Polymorphic join queries could disclose hidden fields"
aliases:
  - "GHSA-fpww-c55p-cjv6"
  - "CVE-2026-105847"
order: 79738993
ghsa:
  id: "GHSA-fpww-c55p-cjv6"
  severity: "HIGH"
  published: "2026-10-06T16:09:04Z"
  modified: "2026-10-06T16:09:04Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-200"
    - "CWE-639"
---

# GHSA-fpww-c55p-cjv6: Payload: Polymorphic join queries could disclose hidden fields

| Field | Value |
| --- | --- |
| Advisory | GHSA-fpww-c55p-cjv6 |
| Aliases | CVE-2026-105847 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-10-06T16:09:04Z |
| Modified | 2026-10-06T16:09:04Z |
| Reviewed by GitHub | 2026-10-06T16:09:04Z |
| Published by NVD | null |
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

A user with query access could use polymorphic join filters to infer hidden or read-restricted field values, including password-reset tokens.

You are affected if:

- You use an affected Payload version.
- Users can query a collection with a polymorphic join to sensitive fields.

##### Patches

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

##### Workarounds

There is no complete workaround. Restricting read access to sensitive collections reduces exposure but does not replace upgrading.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-fpww-c55p-cjv6>
- WEB: <https://github.com/payloadcms/payload/commit/caa3f69b5aecc6e7c2b459ed87972cbca9f33ee5>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
