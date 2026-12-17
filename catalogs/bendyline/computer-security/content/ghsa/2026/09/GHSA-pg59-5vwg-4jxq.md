---
id: "ghsa-pg59-5vwg-4jxq"
title: "GHSA-pg59-5vwg-4jxq: SIPGO: DoS via unvalidated Content-Length in the stream parser"
aliases:
  - "GHSA-pg59-5vwg-4jxq"
  - "CVE-2026-58268"
order: 79739077
ghsa:
  id: "GHSA-pg59-5vwg-4jxq"
  severity: "HIGH"
  published: "2026-09-22T19:57:51Z"
  modified: "2026-09-22T19:57:52Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/emiago/sipgo"
  cwes:
    - "CWE-789"
---

# GHSA-pg59-5vwg-4jxq: SIPGO: DoS via unvalidated Content-Length in the stream parser

| Field | Value |
| --- | --- |
| Advisory | GHSA-pg59-5vwg-4jxq |
| Aliases | CVE-2026-58268 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-09-22T19:57:51Z |
| Modified | 2026-09-22T19:57:52Z |
| Reviewed by GitHub | 2026-09-22T19:57:51Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/emiago/sipgo | introduced 0, fixed 1.4.1 | \<= 1.4.0 |

## Details

##### Summary

The stream parser allocates the SIP body buffer from the `Content-Length` header before validating its size, which can lead to an unauthenticated DoS.

##### Details

`ParserStream.parseSingle` allocates the body buffer from the declared `Content-Length` with no size check (https://github.com/emiago/sipgo/blob/v1.4.0/sip/parser_stream.go#L195):

```go
body := make([]byte, contentLength)   // contentLength is client-controlled, up to 2^32-1 (uint32)
```

The `ParseMaxMessageLength` (65535) check is in the caller `ParseNext` (https://github.com/emiago/sipgo/blob/v1.4.0/sip/parser_stream.go#L132), and only runs after `parseSingle` has already allocated the buffer.

##### PoC

Tested on emiago/sipgo v1.4.0 (latest).

Send a single message with a large `Content-Length` and no body to a SIP server:

```
INVITE sip:victim@example.com SIP/2.0
Via: SIP/2.0/TCP attacker.example;branch=z9hG4bK1
From: <sip:attacker@attacker.example>;tag=1
To: <sip:victim@example.com>
Call-ID: 1@attacker.example
CSeq: 1 INVITE
Content-Length: 4000000000                     // <- a large Content-Length

```

##### Suggested Fix

Validate `contentLength` against `ParseMaxMessageLength` before the allocation.

##### Impact

Unauthenticated DoS. Any service using `sipgo` with a stream transport (TCP/TLS/WS/WSS) can be forced to run out of memory.

## References

- WEB: <https://github.com/emiago/sipgo/security/advisories/GHSA-pg59-5vwg-4jxq>
- WEB: <https://github.com/emiago/sipgo/commit/a7be60a07f48c06b3cdd5a7d35eb820b3df5736c>
- PACKAGE: <https://github.com/emiago/sipgo>
- WEB: <https://github.com/emiago/sipgo/releases/tag/v1.4.1>
