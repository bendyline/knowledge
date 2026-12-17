---
id: "ghsa-p96c-xwx8-3cqj"
title: "GHSA-p96c-xwx8-3cqj: Payload has a tenant authorization bypass in Multi-Tenant Plugin"
aliases:
  - "GHSA-p96c-xwx8-3cqj"
  - "CVE-2026-105860"
order: 79738992
ghsa:
  id: "GHSA-p96c-xwx8-3cqj"
  severity: "HIGH"
  published: "2026-10-07T20:29:53Z"
  modified: "2026-10-07T20:29:53Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/plugin-multi-tenant"
  cwes:
    - "CWE-862"
---

# GHSA-p96c-xwx8-3cqj: Payload has a tenant authorization bypass in Multi-Tenant Plugin

| Field | Value |
| --- | --- |
| Advisory | GHSA-p96c-xwx8-3cqj |
| Aliases | CVE-2026-105860 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-10-07T20:29:53Z |
| Modified | 2026-10-07T20:29:53Z |
| Reviewed by GitHub | 2026-10-07T20:29:53Z |
| Published by NVD | 2026-10-06T17:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/plugin-multi-tenant | introduced 0, fixed 3.90.0 |  |
| npm | @payloadcms/plugin-multi-tenant | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact

When using the default tenant array field access, an authenticated user could assign themselves to other tenants.

**You are affected if:**

- You are using `@payloadcms/plugin-multi-tenant`

If you configure the tenants arrayFieldAccess.create/update functions, a secured replacement membership field, you are not affected by this specific default behavior.

#### Patches

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

#### Workarounds

Configure tenants arrayFieldAccess.create and tenants arrayFieldAccess.update so only trusted users authorized for all tenants can modify memberships.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-p96c-xwx8-3cqj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105860>
- WEB: <https://github.com/payloadcms/payload/commit/19b58692d20d3947f31124bf7a88ac14a5ebf02e>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
