---
id: "ghsa-cp4q-fqw9-4hf6"
title: "GHSA-cp4q-fqw9-4hf6: Http4s Ember HTTP/2: unbounded continuation frame accumulation"
aliases:
  - "GHSA-cp4q-fqw9-4hf6"
  - "CVE-2026-69218"
order: 79739084
ghsa:
  id: "GHSA-cp4q-fqw9-4hf6"
  severity: "HIGH"
  published: "2026-09-15T20:01:08Z"
  modified: "2026-09-15T20:01:08Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-ember-core_2.12"
    - "org.http4s:http4s-ember-core_2.13"
    - "org.http4s:http4s-ember-core_3"
  cwes:
    - "CWE-770"
---

# GHSA-cp4q-fqw9-4hf6: Http4s Ember HTTP/2: unbounded continuation frame accumulation

| Field | Value |
| --- | --- |
| Advisory | GHSA-cp4q-fqw9-4hf6 |
| Aliases | CVE-2026-69218 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-09-15T20:01:08Z |
| Modified | 2026-09-15T20:01:08Z |
| Reviewed by GitHub | 2026-09-15T20:01:08Z |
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

When Ember receives an HTTP/2 `HEADERS` or `PUSH_PROMISE` frame without the `END_HEADERS` flag, it buffers the header block fragment and waits for subsequent `CONTINUATION` frames.  These accumulate unbounded until the connection closes. 

##### Impact

A remote, unauthenticated peer can exhaust the heap on any Ember endpoint that has HTTP/2 enabled:

- **ember-server with `.withHttp2`**: any HTTP/2 client can trigger this against any reachable path (including paths that return 404).  No authentication is required because the attack completes before the request is decoded.
- **ember-client with `.withHttp2`**:  a malicious or compromised origin server can trigger this via the response header block.  A single in-flight request is sufficient.

Memory consumption is bounded only by the attacker's upload bandwidth and the connection lifetime.

##### Prerequisites

- `EmberServerBuilder` configured with `.withHttp2`.
    - For the server: the attacker can establish an HTTP/2 connection
    - For the client: the application makes a request to an attacker-controlled origin.
HTTP/2 incoming headers exceeding the configured size limit are buffer in order to generate an informative HTTP 413 response. If a client does not stop sending headers, this leads to memory exhaustion.

##### Patches

The fix bounds the accumulated header-block size at `SETTINGS_MAX_HEADER_LIST_SIZE` (derived from `EmberServerBuilder.maxHeaderSize` / `EmberClientBuilder.maxResponseHeaderSize`).  When a `CONTINUATION` frame would push the accumulated block over that limit, the connection is terminated with `GOAWAY`.  The `receiveHeadersTimeout` additionally bounds how long an incomplete header block may remain open.

##### Workarounds

- Disable HTTP/2 (`.withHttp2`) until upgraded (default).  It is off by default.
- If HTTP/2 must remain enabled, place ember behind a reverse proxy that terminates HTTP/2 and speaks HTTP/1.1 to ember.

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-cp4q-fqw9-4hf6>
- WEB: <https://github.com/http4s/http4s/commit/6e8eccd64a6a74ab4811897881e95e0e1b3a818e>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
