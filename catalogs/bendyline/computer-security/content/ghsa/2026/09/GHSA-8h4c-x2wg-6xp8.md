---
id: "ghsa-8h4c-x2wg-6xp8"
title: "GHSA-8h4c-x2wg-6xp8: Http4s Ember accepts Transfer-Encoding combined with Content-Length (CL.TE request smuggling)"
aliases:
  - "GHSA-8h4c-x2wg-6xp8"
  - "CVE-2026-69204"
order: 79739084
ghsa:
  id: "GHSA-8h4c-x2wg-6xp8"
  severity: "CRITICAL"
  published: "2026-09-15T19:53:44Z"
  modified: "2026-09-15T19:53:44Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-ember-core_2.12"
    - "org.http4s:http4s-ember-core_2.13"
    - "org.http4s:http4s-ember-core_3"
  cwes:
    - "CWE-444"
---

# GHSA-8h4c-x2wg-6xp8: Http4s Ember accepts Transfer-Encoding combined with Content-Length (CL.TE request smuggling)

| Field | Value |
| --- | --- |
| Advisory | GHSA-8h4c-x2wg-6xp8 |
| Aliases | CVE-2026-69204 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-444](https://cwe.mitre.org/data/definitions/444.html) |
| Published | 2026-09-15T19:53:44Z |
| Modified | 2026-09-15T19:53:44Z |
| Reviewed by GitHub | 2026-09-15T19:53:44Z |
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

#### Summary

Ember's HTTP/1.1 request parser does not reject a message that carries both a
`Transfer-Encoding` and a `Content-Length` header. RFC 9112 §6.1 requires a
server to treat such a message as a framing error and close the connection.
An intermediary that follows the RFC's CL-strip-and-forward path (or that
prioritises `Content-Length`) will frame the body differently from Ember,
enabling HTTP request smuggling (CL.TE).

#### Impact

##### Server

Request smuggling when ember-server is an origin behind an intermediary that
forwards both headers over a keep-alive backend connection and frames by
`Content-Length` while Ember frames by chunked:

- Front-end security bypass: the smuggled request reaches paths the
  intermediary's ACL/auth layer would have blocked, with attacker-chosen
  method and headers.
- Cross-user request hijack: a dangling smuggled prefix concatenates with the
  next victim's request on the shared backend socket, capturing its headers.
- Cache poisoning: the smuggled response is associated with the next request
  key in a caching proxy.

##### Client

ember-client shares the same parser on the response path. An upstream that
sends both headers can desync a pooled client connection. This requires a
malicious or compromised upstream.

#### Preconditions

- Unauthenticated remote attacker (server)
- ember-server as origin behind a keep-alive intermediary
- Intermediary forwards a request carrying both `Transfer-Encoding` and
  `Content-Length` (RFC says it MAY reject; many forward) and frames by
  `Content-Length`
- Malicious or compromised upstream (client)

#### Workarounds

- Intermediary strictly rejects requests carrying both `Transfer-Encoding`
  and `Content-Length`
- Intermediary buffers and re-encodes request bodies
- Disable backend keep-alive between the intermediary and Ember

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-8h4c-x2wg-6xp8>
- WEB: <https://github.com/http4s/http4s/commit/9feaf8677951a52af906ae9664ff6f0543d9d810>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
