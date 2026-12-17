---
id: "ghsa-8r29-2mp2-pmrw"
title: "GHSA-8r29-2mp2-pmrw: Payload Ecommerce has an order confirmation validation issue"
aliases:
  - "GHSA-8r29-2mp2-pmrw"
  - "CVE-2026-105850"
order: 79738993
ghsa:
  id: "GHSA-8r29-2mp2-pmrw"
  severity: "HIGH"
  published: "2026-10-06T16:17:54Z"
  modified: "2026-10-06T16:17:54Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/plugin-ecommerce"
  cwes:
    - "CWE-837"
---

# GHSA-8r29-2mp2-pmrw: Payload Ecommerce has an order confirmation validation issue

| Field | Value |
| --- | --- |
| Advisory | GHSA-8r29-2mp2-pmrw |
| Aliases | CVE-2026-105850 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-837](https://cwe.mitre.org/data/definitions/837.html) |
| Published | 2026-10-06T16:17:54Z |
| Modified | 2026-10-06T16:17:54Z |
| Reviewed by GitHub | 2026-10-06T16:17:54Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/plugin-ecommerce | introduced 0, fixed 3.90.0 |  |
| npm | @payloadcms/plugin-ecommerce | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact
When using the Stripe payment adapter, an order confirmation could be processed more than once under certain conditions.

You are affected if:
- You use `@payloadcms/plugin-ecommerce` with the Stripe payment adapter.

Deployments that do not use the Stripe payment flow are not affected.

#### Patches
Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

#### Workarounds
Ensure Stripe order confirmations can only be processed once. This is a temporary mitigation; upgrading to a patched version is recommended.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-8r29-2mp2-pmrw>
- WEB: <https://github.com/payloadcms/payload/commit/6c0c4dc9b4ce1ac87b03fbb5dd7356b8559cbc4e>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
