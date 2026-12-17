---
id: "ghsa-5v64-555j-wjxm"
title: "GHSA-5v64-555j-wjxm: Rack: Multipart parsing allows DoS via unbounded scan buffer growth"
aliases:
  - "GHSA-5v64-555j-wjxm"
  - "CVE-2026-125111"
order: 79738889
ghsa:
  id: "GHSA-5v64-555j-wjxm"
  severity: "HIGH"
  published: "2026-11-10T19:35:49Z"
  modified: "2026-11-10T19:35:49Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "rack"
  cwes:
    - "CWE-400"
---

# GHSA-5v64-555j-wjxm: Rack: Multipart parsing allows DoS via unbounded scan buffer growth

| Field | Value |
| --- | --- |
| Advisory | GHSA-5v64-555j-wjxm |
| Aliases | CVE-2026-125111 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-11-10T19:35:49Z |
| Modified | 2026-11-10T19:35:49Z |
| Reviewed by GitHub | 2026-11-10T19:35:49Z |
| Published by NVD | 2026-11-09T22:18:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | rack | introduced 0, fixed 2.2.25 |  |
| RubyGems | rack | introduced 3.0.0, fixed 3.1.23 |  |
| RubyGems | rack | introduced 3.2.0, fixed 3.2.8 |  |

## Details

#### Summary

`Rack::Multipart::Parser` reads the request body in chunks of `rack.multipart.buffer_size` (1 MiB by default) into an internal scan buffer. Parsed bytes are only discarded from that buffer when a chunk ends inside a part body. A request whose parts are sized so that every chunk ends inside, or immediately after, a part's headers is never compacted, so the buffer grows to the size of the request.

This results in a denial of service condition through memory exhaustion for applications that parse multipart requests.

#### Details

The parser appends each chunk read from the input to a `StringScanner` and advances through boundaries, headers, and bodies. In the body state, when no closing boundary is found, the consumed prefix is removed before more data is read. In the header state, and in the body state when no body bytes have been consumed yet, the parser requests more data without removing anything. Bytes skipped between parts are not counted against any limit.

An attacker can therefore construct parts that each fit within one chunk and align the chunk boundaries with the part headers. The existing limits on buffered non-file field data, header size, and preamble size do not apply, because each individual part remains small. With default limits the buffer can reach roughly 4 GiB (4096 parts of about 1 MiB). Ordinary file uploads aligned the same way are bounded by the file part limit at roughly 128 MiB per request.

#### Impact

Any application that parses multipart requests with Rack is affected in its default configuration. An unauthenticated attacker can cause a single request to hold memory proportional to its size for the duration of parsing, exhausting worker memory. The attack requires only a well-formed multipart body.

#### Mitigation

* Update to a patched version of Rack in which the parser discards parsed bytes from its scan buffer before reading more data.
* Limit the request body size at a reverse proxy or application boundary.
* Set `RACK_MULTIPART_PARSER_BYTESIZE_LIMIT` to the largest multipart body the application needs to accept, which bounds the memory a single request can hold.

## References

- WEB: <https://github.com/rack/rack/security/advisories/GHSA-5v64-555j-wjxm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-125111>
- WEB: <https://github.com/rack/rack/commit/244e75a840cee0823f86d5d01dc374505a8abed8>
- WEB: <https://github.com/rack/rack/commit/2eaa5b1026a03a43b6537b1a0b233707ba887702>
- WEB: <https://github.com/rack/rack/commit/c9b4698595050838342bd3b5a0fc9ab908065f8f>
- PACKAGE: <https://github.com/rack/rack>
- WEB: <https://github.com/rubysec/ruby-advisory-db/blob/master/gems/rack/GHSA-5v64-555j-wjxm.yml>
