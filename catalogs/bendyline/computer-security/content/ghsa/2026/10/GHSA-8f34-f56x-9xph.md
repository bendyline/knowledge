---
id: "ghsa-8f34-f56x-9xph"
title: "GHSA-8f34-f56x-9xph: msgpack5: Truncated map32 headers throw an unexpected error"
aliases:
  - "GHSA-8f34-f56x-9xph"
  - "CVE-2026-107302"
order: 79738991
ghsa:
  id: "GHSA-8f34-f56x-9xph"
  severity: "HIGH"
  published: "2026-10-08T17:40:10Z"
  modified: "2026-10-19T19:28:58Z"
  ecosystems:
    - "npm"
  packages:
    - "msgpack5"
  cwes:
    - "CWE-125"
---

# GHSA-8f34-f56x-9xph: msgpack5: Truncated map32 headers throw an unexpected error

| Field | Value |
| --- | --- |
| Advisory | GHSA-8f34-f56x-9xph |
| Aliases | CVE-2026-107302 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-125](https://cwe.mitre.org/data/definitions/125.html) |
| Published | 2026-10-08T17:40:10Z |
| Modified | 2026-10-19T19:28:58Z |
| Reviewed by GitHub | 2026-10-08T17:40:10Z |
| Published by NVD | 2026-10-08T18:17:19Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | msgpack5 | introduced 4.1.0, fixed 6.1.0 |  |

## Details

##### Impact

A truncated `map32` header causes an out-of-bounds buffer read and throws `RangeError` instead of `IncompleteBufferError`. Applications that rely on `IncompleteBufferError` to wait for additional bytes may terminate a request, stream, or worker unexpectedly. No adjacent memory is disclosed because the buffer implementation checks bounds.

##### Patches

The decoder now validates the complete five-byte `map32` header before reading its length and reports truncated input as `IncompleteBufferError`.

##### Workarounds

Require at least five bytes before decoding a value beginning with `0xdf`, or catch `RangeError` and treat it as incomplete input only for truncated `map32` headers.

## References

- WEB: <https://github.com/mcollina/msgpack5/security/advisories/GHSA-8f34-f56x-9xph>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-107302>
- WEB: <https://github.com/mcollina/msgpack5/commit/15443a1f2aa682a6aa37f1705ac628de5b866ad1>
- PACKAGE: <https://github.com/mcollina/msgpack5>
- WEB: <https://github.com/mcollina/msgpack5/releases/tag/v6.1.0>
