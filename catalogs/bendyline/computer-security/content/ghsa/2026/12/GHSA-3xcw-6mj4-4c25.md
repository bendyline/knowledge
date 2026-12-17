---
id: "ghsa-3xcw-6mj4-4c25"
title: "GHSA-3xcw-6mj4-4c25: d9: Directus' Authenticated Users Can Extract Concealed Fields via Aggregate Queries"
aliases:
  - "GHSA-3xcw-6mj4-4c25"
order: 79738791
ghsa:
  id: "GHSA-3xcw-6mj4-4c25"
  severity: "HIGH"
  published: "2026-12-08T18:09:00Z"
  modified: "2026-12-08T18:09:00Z"
  ecosystems:
    - "npm"
  packages:
    - "@wbce-d9/api"
    - "@wbce-d9/directus9"
  cwes:
    - "CWE-200"
    - "CWE-863"
---

# GHSA-3xcw-6mj4-4c25: d9: Directus' Authenticated Users Can Extract Concealed Fields via Aggregate Queries

| Field | Value |
| --- | --- |
| Advisory | GHSA-3xcw-6mj4-4c25 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-08T18:09:00Z |
| Modified | 2026-12-08T18:09:00Z |
| Reviewed by GitHub | 2026-12-08T18:09:00Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @wbce-d9/api | introduced 0, fixed 12.6.1 | \<= 12.6.0 |
| npm | @wbce-d9/directus9 | introduced 0, fixed 12.0.21 | \<= 12.0.20 |

## Details

> Port of upstream [GHSA-38hg-ww64-rrwc](https://github.com/advisories/GHSA-38hg-ww64-rrwc) (CVE-2026-35442). d9 inherits the vulnerable code from Directus 9. Fixed in d9 by #425, released in `@wbce-d9/api` 12.6.1, `@wbce-d9/directus9` 12.0.21.

##### Summary

Aggregate functions (`min`, `max`) applied to fields with the `conceal` special type incorrectly return raw database values instead of the masked placeholder. When combined with `groupBy`, any authenticated user with read access to the affected collection can extract concealed field values, including static API tokens and two-factor authentication secrets from `directus_users`.

##### Details

Fields marked with `conceal` are protected by payload processing logic that replaces real values with a masked placeholder on read. This protection works correctly for standard item queries, but aggregate query results are structured differently, operations are nested under their function name rather than appearing as flat field keys. The masking logic does not account for this nested structure, causing it to silently skip concealed fields in aggregate responses and return their raw values to the client.

##### Impact

- **Account Takeover** An authenticated attacker can harvest static API tokens for all users, including administrators, enabling immediate authentication as any account without credentials.

- **2FA Bypass** TOTP seeds stored in directus_users can similarly be extracted, allowing an attacker to bypass two-factor authentication for any account.

## References

- WEB: <https://github.com/LaWebcapsule/d9/security/advisories/GHSA-3xcw-6mj4-4c25>
- WEB: <https://github.com/LaWebcapsule/d9/pull/425>
- WEB: <https://github.com/LaWebcapsule/d9/commit/7e0403632d8c11d2d2bcba1b43aec432a6ed185d>
- PACKAGE: <https://github.com/LaWebcapsule/d9>

## Additional data

- **aliases**: (none)
