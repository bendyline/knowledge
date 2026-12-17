---
id: "ghsa-p83c-4wj9-p6w9"
title: "GHSA-p83c-4wj9-p6w9: http4s: Ember Server Accepts Duplicate Content-Length Headers"
aliases:
  - "GHSA-p83c-4wj9-p6w9"
  - "CVE-2026-69217"
order: 79738869
ghsa:
  id: "GHSA-p83c-4wj9-p6w9"
  severity: "HIGH"
  published: "2026-11-30T18:41:03Z"
  modified: "2026-11-30T18:41:04Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.http4s:http4s-ember-core_2.12"
    - "org.http4s:http4s-ember-core_2.13"
    - "org.http4s:http4s-ember-core_3"
  cwes:
    - "CWE-444"
---

# GHSA-p83c-4wj9-p6w9: http4s: Ember Server Accepts Duplicate Content-Length Headers

| Field | Value |
| --- | --- |
| Advisory | GHSA-p83c-4wj9-p6w9 |
| Aliases | CVE-2026-69217 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-444](https://cwe.mitre.org/data/definitions/444.html) |
| Published | 2026-11-30T18:41:03Z |
| Modified | 2026-11-30T18:41:04Z |
| Reviewed by GitHub | 2026-11-30T18:41:03Z |
| Published by NVD | 2026-09-15T20:17:41Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.http4s:http4s-ember-core_2.12` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 0, fixed 0.23.35 |  |
| Maven | `org.http4s:http4s-ember-core_2.13` | introduced 1.0.0-M2, fixed 1.0.0-M47 |  |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 1.0.0-M2, fixed 1.0.0-M47 |  |
| Maven | `org.http4s:http4s-ember-core_3` | introduced 0, fixed 0.23.35 |  |

## Details

Ember's HTTP/1.1 parser accepts a request that carries two `Content-Length` headers with differing values, accepting the latter value.  [RFC 9112 §6.3](https://www.rfc-editor.org/info/rfc9112/#section-6.3-2.5) requires a recipient to respond `400` (Bad Request) and close the connection. 

When an Ember server is deployed behind a intermediary that frames on a different occurrence of the header, HTTP request smuggling (CL.CL desync) is possible.

#### Impact

##### Server

The server is vulnerable to HTTP request smuggling when deployed as an origin behind an intermediary that maintains keep-alive connections and frames requests using a different Content-Length value than Ember, which uses a last-wins policy.

- Front-end security bypass: the smuggled request reaches paths the intermediary might have blocked, with attacker-chosen method and headers.
- Cross-user request hijack: a dangling smuggled prefix concatenates with the next victim's request on the shared backend socket, capturing its sensitive headers (e.g., `Cookie` or `Authorization`).
- Cache poisoning: the smuggled response is associated with the next request key in a caching proxy.

##### Client

The same parser is used by the client and applies to the response path.  The threat is narrower and less severe than the server:

- The upstream server (origin or intermediary) must be malicious or compromised.
- The client must be deployed as a proxy shared across multiple downstream consumers.  If the misframed bytes are attached to a different downstream user's request on a pooled connection, cross-user response hijack or cache poisoning are possible.

#### Preconditions

- Any `EmberServerBuilder` HTTP/1.1 config behind an intermediary
- Unauthenticated remote attacker able to reach the intermediary
- That intermediary forwards at least two differing `Content-Length` headers without rejecting and frames on a different occurrence of the header
- Intermediary keeps persistent upstream connections

#### Patches

The issue is addressed in http4s-0.23.35.

#### Workarounds

- Use a strictly-conformant intermediary that rejects differing `Content-Length` with `400`

#### Resources

- [RFC9112 §6.3: Message Body Length](https://www.rfc-editor.org/info/rfc9112/#name-message-body-length)
- [RFC9112 §11.2: Request Smuggling](https://www.rfc-editor.org/info/rfc9112/#name-request-smuggling)

## References

- WEB: <https://github.com/http4s/http4s/security/advisories/GHSA-p83c-4wj9-p6w9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-69217>
- WEB: <https://github.com/http4s/http4s/commit/24e8d34e3ea89f8f23e0053ec9944f6467e8086d>
- PACKAGE: <https://github.com/http4s/http4s>
- WEB: <https://github.com/http4s/http4s/releases/tag/v0.23.35>
- WEB: <https://github.com/http4s/http4s/releases/tag/v1.0.0-M47>
