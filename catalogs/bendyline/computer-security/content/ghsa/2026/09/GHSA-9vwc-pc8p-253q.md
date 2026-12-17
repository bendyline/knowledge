---
id: "ghsa-9vwc-pc8p-253q"
title: "GHSA-9vwc-pc8p-253q: Http4s Ember HTTP/2 does not enforce SETTINGS_MAX_CONCURRENT_STREAMS"
aliases:
  - "GHSA-9vwc-pc8p-253q"
  - "CVE-2026-69203"
order: 79739084
ghsa:
  id: "GHSA-9vwc-pc8p-253q"
  severity: "HIGH"
  published: "2026-09-15T19:53:14Z"
  modified: "2026-09-15T19:53:25Z"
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

# GHSA-9vwc-pc8p-253q: Http4s Ember HTTP/2 does not enforce SETTINGS_MAX_CONCURRENT_STREAMS

| Field | Value |
| --- | --- |
| Advisory | GHSA-9vwc-pc8p-253q |
| Aliases | CVE-2026-69203 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-09-15T19:53:14Z |
| Modified | 2026-09-15T19:53:25Z |
| Reviewed by GitHub | 2026-09-15T19:53:14Z |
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

An ember server with HTTP/2 enabled (`.withHttp2`) does not enforce `SETTINGS_MAX_CONCURRENT_STREAMS` on streams opened by the peer.  A single unauthenticated connection can open an unbounded number of concurrent streams, each of which allocates per-stream server state that is never released, exhausting the heap.

#### Impact

Unauthenticated remote denial of service (memory exhaustion) against any Ember server built `.withHttp2`.  This is the resource-exhaustion class of the HTTP/2 "Rapid Reset" family (CVE-2023-44487).

The same unchecked allocation path is reachable on the client via server-initiated `PUSH_PROMISE` frames, so a malicious or compromised server can exhaust an ember-client's heap the same way.

#### Preconditions

- Server: with `.withHttp2` enabled.
- Client: makes HTTP/2 requests to malicious or compromised sites.  `enablePush` is not enforced.

#### Workarounds

- Disable HTTP/2 on `EmberServerBuilder` or `EmberClientBuilder` (default)
- Client only: avoid HTTP/2 to untrusted servers until patched.

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-9vwc-pc8p-253q>
- WEB: <https://github.com/http4s/http4s/commit/4983de1f93f2caaa3b9de310cf6a9db32c50d66e>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
