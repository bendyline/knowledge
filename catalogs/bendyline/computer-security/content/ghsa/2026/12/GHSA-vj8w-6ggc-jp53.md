---
id: "ghsa-vj8w-6ggc-jp53"
title: "GHSA-vj8w-6ggc-jp53: d9: Directus is vulnerable to denial of service through unauthenticated Argon2 hash utility endpoints"
aliases:
  - "GHSA-vj8w-6ggc-jp53"
order: 79738788
ghsa:
  id: "GHSA-vj8w-6ggc-jp53"
  severity: "HIGH"
  published: "2026-12-11T23:35:14Z"
  modified: "2026-12-11T23:35:15Z"
  ecosystems:
    - "npm"
  packages:
    - "@wbce-d9/api"
    - "@wbce-d9/directus9"
  cwes:
    - "CWE-306"
    - "CWE-400"
    - "CWE-405"
    - "CWE-770"
---

# GHSA-vj8w-6ggc-jp53: d9: Directus is vulnerable to denial of service through unauthenticated Argon2 hash utility endpoints

| Field | Value |
| --- | --- |
| Advisory | GHSA-vj8w-6ggc-jp53 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-405](https://cwe.mitre.org/data/definitions/405.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-11T23:35:14Z |
| Modified | 2026-12-11T23:35:15Z |
| Reviewed by GitHub | 2026-12-11T23:35:14Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @wbce-d9/api | introduced 0, fixed 12.9.1 | \<= 12.9.0 |
| npm | @wbce-d9/directus9 | introduced 0, fixed 12.0.29 | \<= 12.0.28 |

## Details

> Port of upstream [GHSA-xw72-c69j-h2rj](https://github.com/directus/directus/security/advisories/GHSA-xw72-c69j-h2rj). d9 inherits the vulnerable code from Directus 9. Fixed in d9 by #529, released in `@wbce-d9/api` 12.9.1, `@wbce-d9/directus9` 12.0.29.

#### Summary

Directus exposed the utility endpoints `POST /utils/hash/generate` and `POST /utils/hash/verify` to unauthenticated callers. The verify endpoint validated a caller-supplied Argon2 hash directly. Because Argon2 reads its cost parameters (memory, iterations, parallelism) from the encoded hash string, an unauthenticated attacker could supply a hash with very high cost parameters and force the server to perform an expensive verification for each request.

##### Impact

An unauthenticated attacker can trigger high-cost password-verification work with a small number of requests. Because each verification can be configured to allocate a large amount of memory and CPU, a low volume of concurrent requests can exhaust server resources. This shares the same compute path used by legitimate authentication, so login and other authentication flows are degraded or made unavailable.

In testing, 8 concurrent requests increased administrator login latency from roughly 0.5 seconds to 6.6-7.1 seconds (about 13-14x slower than baseline). Higher-cost parameters and greater concurrency can drive the host toward memory exhaustion and process failure.

##### Affected component

The `/utils/hash/generate` and `/utils/hash/verify` HTTP endpoints (and their GraphQL and SDK equivalents), which were reachable without authentication and did not enforce a limit on the Argon2 cost parameters accepted from the request.

#### Credits

Reported by @lalalala5678

## References

- WEB: <https://github.com/LaWebcapsule/d9/security/advisories/GHSA-vj8w-6ggc-jp53>
- WEB: <https://github.com/LaWebcapsule/d9/pull/529>
- WEB: <https://github.com/LaWebcapsule/d9/commit/009767d2fe77aafb8ae8c0b1136f20387ca291db>
- PACKAGE: <https://github.com/LaWebcapsule/d9>

## Additional data

- **aliases**: (none)
