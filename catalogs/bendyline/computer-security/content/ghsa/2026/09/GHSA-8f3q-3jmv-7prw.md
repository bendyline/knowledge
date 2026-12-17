---
id: "ghsa-8f3q-3jmv-7prw"
title: "GHSA-8f3q-3jmv-7prw: Http4s Ember HTTP/2 has an unbounded outbound frame queue"
aliases:
  - "GHSA-8f3q-3jmv-7prw"
  - "CVE-2026-69213"
order: 79739084
ghsa:
  id: "GHSA-8f3q-3jmv-7prw"
  severity: "HIGH"
  published: "2026-09-15T20:00:36Z"
  modified: "2026-09-15T20:00:36Z"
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

# GHSA-8f3q-3jmv-7prw: Http4s Ember HTTP/2 has an unbounded outbound frame queue

| Field | Value |
| --- | --- |
| Advisory | GHSA-8f3q-3jmv-7prw |
| Aliases | CVE-2026-69213 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-09-15T20:00:36Z |
| Modified | 2026-09-15T20:00:36Z |
| Reviewed by GitHub | 2026-09-15T20:00:36Z |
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
| Maven | `org.http4s:http4s-ember-core_3` | introduced 1.0.0-M1, fixed 1.0.0-M47 | \<= 1.0.0-M46 |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 1.0.0-M1, fixed 1.0.0-M47 | \<= 1.0.0-M46 |

## Details

Ember's HTTP/2 connection serializes all outgoing frames through a single unbounded queue drained by one writer fiber (`writeLoop`).  When the write side stalls, any frames the connection keeps producing accumulate in that queue without limit.  The peer can drive this cheaply because the connection emits a control frame in response to inbound frames it does not flow-control: one `PING` ACK per `PING`, one `SETTINGS` ACK per `SETTINGS`, and a `WINDOW_UPDATE` per inbound DATA.  A single unauthenticated connection can therefore exhaust heap and OOM the process.

This affects an ember server (malicious client) and an ember client (malicious/compromised server that floods the client and stops reading its ACKs).

#### Impact

Unauthenticated remote denial of service (OOM) against any ember server built `.withHttp2`, from a single connection, at negligible attacker cost (tiny control frames).  Also affects an ember client talking to a hostile HTTP/2 server.

#### Preconditions

- Ember server or client built `.withHttp2`, speaking to a hostile or compromised peer.

#### Workarounds

- Disable HTTP/2 (do not call `.withHttp2`).

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-8f3q-3jmv-7prw>
- WEB: <https://github.com/http4s/http4s/commit/13fe24d6440bde2f1eb70121486cf59c278e6bae>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
