---
id: "ghsa-4ww4-68q3-h7g5"
title: "GHSA-4ww4-68q3-h7g5: Payload: Field-level write access bypass in Payload on MongoDB"
aliases:
  - "GHSA-4ww4-68q3-h7g5"
  - "CVE-2026-106100"
order: 79738992
ghsa:
  id: "GHSA-4ww4-68q3-h7g5"
  severity: "HIGH"
  published: "2026-10-07T16:19:57Z"
  modified: "2026-10-07T16:19:57Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/db-mongodb"
  cwes:
    - "CWE-639"
    - "CWE-915"
---

# GHSA-4ww4-68q3-h7g5: Payload: Field-level write access bypass in Payload on MongoDB

| Field | Value |
| --- | --- |
| Advisory | GHSA-4ww4-68q3-h7g5 |
| Aliases | CVE-2026-106100 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:H/A:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-915](https://cwe.mitre.org/data/definitions/915.html) |
| Published | 2026-10-07T16:19:57Z |
| Modified | 2026-10-07T16:19:57Z |
| Reviewed by GitHub | 2026-10-07T16:19:57Z |
| Published by NVD | 2026-10-06T17:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/db-mongodb | introduced 0, fixed 3.87.0 |  |
| npm | @payloadcms/db-mongodb | introduced 4.0.0-canary.0, fixed 4.0.0-canary.20 |  |

## Details

##### Impact
A vulnerability in field-level access control could allow an authenticated user to modify fields they are not permitted to change on documents they can otherwise update.

You are affected if:
Payload version < `3.87.0` (or a `4.0.0-canary` release before `4.0.0-canary.20`) using the MongoDB adapter (`@payloadcms/db-mongodb`) with any collection that relies on field-level access control to restrict writes under certain conditions.

Relational adapters (Postgres, SQLite) are not affected.

##### Patches
Handling of incoming field data has been hardened so field-level access control is enforced consistently.

Users should upgrade to `3.87.0` (or `4.0.0-canary.20` on the `4.x` line) or later.

##### Workarounds
There is no complete workaround. Upgrading to `3.87.0` (or `4.0.0-canary.20` on the `4.x` line) is recommended.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-4ww4-68q3-h7g5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106100>
- WEB: <https://github.com/payloadcms/payload/commit/2a69863deb0e3c87e36c1b3b17ab2d5b02fcb941>
- WEB: <https://github.com/payloadcms/payload/commit/8f77dffa9552885ec2710768cfee15b57e389935>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.87.0>
