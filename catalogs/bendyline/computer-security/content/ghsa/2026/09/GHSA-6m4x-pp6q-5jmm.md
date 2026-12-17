---
id: "ghsa-6m4x-pp6q-5jmm"
title: "GHSA-6m4x-pp6q-5jmm: Http4s Ember HTTP/2: unbounded inbound body buffering"
aliases:
  - "GHSA-6m4x-pp6q-5jmm"
  - "CVE-2026-69202"
order: 79739084
ghsa:
  id: "GHSA-6m4x-pp6q-5jmm"
  severity: "HIGH"
  published: "2026-09-15T19:52:58Z"
  modified: "2026-09-15T19:52:58Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-ember-core_2.12"
    - "org.http4s:http4s-ember-core_2.13"
    - "org.http4s:http4s-ember-core_3"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-6m4x-pp6q-5jmm: Http4s Ember HTTP/2: unbounded inbound body buffering

| Field | Value |
| --- | --- |
| Advisory | GHSA-6m4x-pp6q-5jmm |
| Aliases | CVE-2026-69202 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-09-15T19:52:58Z |
| Modified | 2026-09-15T19:52:58Z |
| Reviewed by GitHub | 2026-09-15T19:52:58Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.http4s:http4s-ember-core_2.12` | introduced 0, fixed 0.23.35 | \<= 0.23.34 |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 0, fixed 0.23.35 | \<= 0.23.34 |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 0, fixed 0.23.35 | \<= 0.23.34 |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 1.0.0-M1, fixed 1.0.0-M47 | \<= 1.0.0-M46 |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 1.0.0-M1, fixed 1.0.0-M47 | \<= 1.0.0-M46 |

## Details

Ember's HTTP/2 stack replenishes the inbound flow-control window based on bytes
received off the wire, not bytes consumed by the application.  Received DATA is buffered in an unbounded per-stream channel.  Flow control therefore
provides no backpressure: a peer can stream a large or unbounded body faster than the application drains it and the connection retains every payload in heap.

This is the read-path mirror of the [outbound queue issue](https://github.com/http4s/http4s/security/advisories/GHSA-8f3q-3jmv-7prw).

This affects an Ember receiving a request body and an Ember client receiving a response body from a hostile server.

##### Impact

Unauthenticated remote denial of service (OOM) against any Ember server built
`.withHttp2` for a non-draining or slow-draining route, and against an Ember client consuming from a hostile or compromised server.

##### Workarounds

- Disable HTTP/2 to remove the vector entirely.
- Apply an aggregate request-entity size limit (e.g. `EntityLimiter` middleware) on routes that consume the body.
- Ensure handlers fully drain request bodies with aggressive idle timeouts.

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-6m4x-pp6q-5jmm>
- WEB: <https://github.com/http4s/http4s/commit/22d2335975d02dc9fb9fb75cfe002279521d86ac>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
