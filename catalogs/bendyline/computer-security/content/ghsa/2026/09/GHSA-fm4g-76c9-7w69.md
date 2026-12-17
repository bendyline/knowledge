---
id: "ghsa-fm4g-76c9-7w69"
title: "GHSA-fm4g-76c9-7w69: Http4s: DigestAuth nonce map grows unbounded"
aliases:
  - "GHSA-fm4g-76c9-7w69"
  - "CVE-2026-69208"
order: 79739084
ghsa:
  id: "GHSA-fm4g-76c9-7w69"
  severity: "HIGH"
  published: "2026-09-15T19:54:37Z"
  modified: "2026-09-15T19:54:37Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-ember-server_2.12"
    - "org.http4s:http4s-ember-server_2.13"
    - "org.http4s:http4s-ember-server_3"
  cwes:
    - "CWE-400"
    - "CWE-401"
---

# GHSA-fm4g-76c9-7w69: Http4s: DigestAuth nonce map grows unbounded

| Field | Value |
| --- | --- |
| Advisory | GHSA-fm4g-76c9-7w69 |
| Aliases | CVE-2026-69208 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-401](https://cwe.mitre.org/data/definitions/401.html) |
| Published | 2026-09-15T19:54:37Z |
| Modified | 2026-09-15T19:54:37Z |
| Reviewed by GitHub | 2026-09-15T19:54:37Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.http4s:http4s-ember-server_2.12` | introduced 0, fixed 0.23.35 | \<= 0.23.34 |
| Maven | `org.http4s:http4s-ember-server_2.13` | introduced 0, fixed 0.23.35 | \<= 0.23.34 |
| Maven | `org.http4s:http4s-ember-server_3` | introduced 0, fixed 0.23.35 | \<= 0.23.34 |
| Maven | `org.http4s:http4s-ember-server_2.13` | introduced 1.0.0-M1, fixed 1.0.0-M47 | \<= 1.0.0-M46 |
| Maven | `org.http4s:http4s-ember-server_3` | introduced 1.0.0-M1, fixed 1.0.0-M47 | \<= 1.0.0-M46 |

## Details

The `DigestAuth` server middleware's stale-nonce cleanup uses an inverted comparison: it removes *fresh* nonces and stops at the first *stale* one.  Because a new nonce is created for every unauthenticated challenge, an attacker can drive the nonce map to grow without bound until the JVM runs out of heap.

#### Impact

Unauthenticated remote denial of service (gradual heap exhaustion / OOM) against
any service using DigestAuth.  The leak is persistent.

#### Preconditions

- Application uses `DigestAuth` on at least one route.

#### Workarounds

- Front the DigestAuth protected routes with a rate limiter to slow the leak.
- Restart periodically.

#### Fixes

- The eviction logic is corrected.
- A max cache size of 1000000 is imposed to protected against a burst between evictions.  This limit is not yet configurable.

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-fm4g-76c9-7w69>
- WEB: <https://github.com/http4s/http4s/commit/8cfeda8472954d631dfbe5dc026463a27653e482>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
