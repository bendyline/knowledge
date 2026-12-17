---
id: "ghsa-3hmc-phch-vq53"
title: "GHSA-3hmc-phch-vq53: d9: Directus Vulnerable to Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver"
aliases:
  - "GHSA-3hmc-phch-vq53"
order: 79738790
ghsa:
  id: "GHSA-3hmc-phch-vq53"
  severity: "HIGH"
  published: "2026-12-09T22:46:27Z"
  modified: "2026-12-09T22:46:28Z"
  ecosystems:
    - "npm"
  packages:
    - "@wbce-d9/api"
    - "@wbce-d9/directus9"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-3hmc-phch-vq53: d9: Directus Vulnerable to Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver

| Field | Value |
| --- | --- |
| Advisory | GHSA-3hmc-phch-vq53 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-09T22:46:27Z |
| Modified | 2026-12-09T22:46:28Z |
| Reviewed by GitHub | 2026-12-09T22:46:27Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @wbce-d9/api | introduced 0, fixed 12.7.3 | \<= 12.7.2 |
| npm | @wbce-d9/directus9 | introduced 0, fixed 12.0.25 | \<= 12.0.24 |

## Details

> Port of upstream [GHSA-6q22-g298-grjh](https://github.com/advisories/GHSA-6q22-g298-grjh). d9 inherits the vulnerable code from Directus 9. Fixed in d9 by #468, released in `@wbce-d9/api` 12.7.3, `@wbce-d9/directus9` 12.0.25.

#### Summary

The GraphQL specification permits a single query to repeat the same field multiple times using aliases, with each alias resolved independently by default. Directus did not deduplicate resolver invocations within a single request, meaning each alias triggered a full, independent execution of the underlying resolver.

The health check resolver ran all backend checks (database connectivity, cache, storage writes, and SMTP verification) on every invocation. Combined with unauthenticated access to the system GraphQL endpoint, this allowed an attacker to amplify resource consumption significantly from a single HTTP request, exhausting the database connection pool, storage I/O, and SMTP connections.

#### Fix

A request-scoped resolver deduplication mechanism was introduced and applied broadly across all GraphQL read resolvers, both system and items endpoints. When multiple aliases in a single request invoke the same resolver with identical arguments, only the first call executes; all subsequent aliases share its result. This eliminates the amplification factor regardless of how many aliases an attacker includes in a query.

#### Impact

- **Service degradation or outage:** Database connection pool exhaustion prevents all Directus operations for all users
- **Storage I/O saturation:** Concurrent file writes can overwhelm disk I/O
- **SMTP resource exhaustion:** Concurrent SMTP verification calls may overwhelm the mail server
- **No authentication required:** Any network-accessible attacker can trigger this condition
- **Single-request impact:** A single request is sufficient to cause significant resource consumption

#### Credit

This vulnerability was discovered and reported by [bugbunny.ai](https://bugbunny.ai).

## References

- WEB: <https://github.com/LaWebcapsule/d9/security/advisories/GHSA-3hmc-phch-vq53>
- WEB: <https://github.com/github/advisory-database-curation/issues/468>
- WEB: <https://github.com/LaWebcapsule/d9/commit/cfb05b8fc5bb00d15b00ed385caa848f694b2ccf>
- PACKAGE: <https://github.com/LaWebcapsule/d9>

## Additional data

- **aliases**: (none)
