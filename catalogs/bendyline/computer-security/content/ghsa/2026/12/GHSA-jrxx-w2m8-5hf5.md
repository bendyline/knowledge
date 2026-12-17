---
id: "ghsa-jrxx-w2m8-5hf5"
title: "GHSA-jrxx-w2m8-5hf5: http4s: Unbounded WebSocket message buffering enables denial of service"
aliases:
  - "GHSA-jrxx-w2m8-5hf5"
  - "CVE-2026-69209"
order: 79738783
ghsa:
  id: "GHSA-jrxx-w2m8-5hf5"
  severity: "HIGH"
  published: "2026-12-16T18:24:14Z"
  modified: "2026-12-16T18:24:15Z"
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

# GHSA-jrxx-w2m8-5hf5: http4s: Unbounded WebSocket message buffering enables denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-jrxx-w2m8-5hf5 |
| Aliases | CVE-2026-69209 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-16T18:24:14Z |
| Modified | 2026-12-16T18:24:15Z |
| Reviewed by GitHub | 2026-12-16T18:24:14Z |
| Published by NVD | 2026-09-15T19:17:37Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.http4s:http4s-ember-core_2.12` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 1.0.0-M1, fixed 1.0.0-M47 |  |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 1.0.0-M1, fixed 1.0.0-M47 |  |

## Details

Two related WebSocket buffering defects allow a client that completes the handshake to exhaust server memory:

- Defragmentation accumulates fragments into an unbounded accumulator.
- The frame transcoder accepts any declared length up to `Int.MaxValue`

#### Impact

Unauthenticated (post-handshake) remote denial of service via memory exhaustion on
any server exposing a WebSocket endpoint.

The issues are in the core shared websocket model shared by
http4s-blaze-server and http4s-ember-server.

#### Preconditions

- Server exposes a WebSocket endpoint.
- A remote client completes the WebSocket handshake.

#### Workarounds

None

#### Patches

A default of 64 MiB is applied to the transcoder (for a single frame) and defragmenter (for a stream).

Both limits are configurable in ember-server via the new `withMaxWebSocketMessageSize` on `EmberServerBuilder`.

#### Related

- [RFC6455 §5.4](https://www.rfc-editor.org/info/rfc6455/#section-5.4): Fragmentation

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-jrxx-w2m8-5hf5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-69209>
- WEB: <https://github.com/http4s/http4s/commit/d578c3c9da6193627d40fa785e612cda7fcd77b3>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
- WEB: <https://www.rfc-editor.org/info/rfc6455/#section-5.4>
