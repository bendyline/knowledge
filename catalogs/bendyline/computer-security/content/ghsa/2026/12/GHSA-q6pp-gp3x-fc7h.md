---
id: "ghsa-q6pp-gp3x-fc7h"
title: "GHSA-q6pp-gp3x-fc7h: node-tar: ReadEntry.arrayBuffer() returns the whole zlib output buffer or shared Buffer pool behind a small entry, disclosing other process memory"
aliases:
  - "GHSA-q6pp-gp3x-fc7h"
  - "CVE-2026-162092"
order: 79738770
ghsa:
  id: "GHSA-q6pp-gp3x-fc7h"
  severity: "HIGH"
  published: "2026-12-29T20:03:27Z"
  modified: "2026-12-29T20:03:28Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-200"
    - "CWE-226"
---

# GHSA-q6pp-gp3x-fc7h: node-tar: ReadEntry.arrayBuffer() returns the whole zlib output buffer or shared Buffer pool behind a small entry, disclosing other process memory

| Field | Value |
| --- | --- |
| Advisory | GHSA-q6pp-gp3x-fc7h |
| Aliases | CVE-2026-162092 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-226](https://cwe.mitre.org/data/definitions/226.html) |
| Published | 2026-12-29T20:03:27Z |
| Modified | 2026-12-29T20:03:28Z |
| Reviewed by GitHub | 2026-12-29T20:03:27Z |
| Published by NVD | 2026-12-29T18:19:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 8.0.0, fixed 8.1.4 | \<= 8.1.3 |

## Details

#### Summary

In tar 8.x, `ReadEntry.arrayBuffer()` (and `bytes()`) can return the whole memory block behind the input chunk instead of a copy of the entry body. For gzip, brotli and zstd archives that's zlib's 64 KiB output buffer. For a small `Buffer` input it's Node's shared Buffer pool. A 3-byte entry comes back as a 65,536-byte `ArrayBuffer` holding whatever else the process had in that memory, such as other uploads, tokens or keys.

#### Cause

`concat()` handles the single-part case with `parts[0].slice()`, under the comment "Copy the parts into one new array":
https://github.com/isaacs/node-tar/blob/56b568e6212d3ac8512e306d1069cf7094f83f05/src/concat.ts#L2-L3

That's a copy for a plain `Uint8Array`. But `Buffer.prototype.slice` returns a view of the same memory. Body parts are `chunk.subarray(...)` of the input chunk, so they're Buffers whenever the input chunks are Buffers:
https://github.com/isaacs/node-tar/blob/56b568e6212d3ac8512e306d1069cf7094f83f05/src/parser.ts#L275-L278

That covers every compressed input decoded through `node:zlib`, and any `Buffer` passed in directly (e.g. an upload collected with `Buffer.concat` or read with `readFileSync`). `arrayBuffer()` then returns `.buffer` of that view, which is the entire backing `ArrayBuffer`:
https://github.com/isaacs/node-tar/blob/56b568e6212d3ac8512e306d1069cf7094f83f05/src/read-entry.ts#L248-L259

The README documents `arrayBuffer()` as "A new `ArrayBuffer`". The same code is in 8.0.0, and 7.x has no `arrayBuffer()`.

#### What was run

npm `tar@8.1.3` (latest), Node v24.23.0 (`node:24` image), loopback only, using the attached `poc/run.sh`:

    minimal.mjs                                       entry size   arrayBuffer.byteLength
    plain Buffer input                                6            65536 (contains another Buffer's string)
    gzip input                                        6            65536 (79 nonzero bytes past the archive)
    control: same archive as a plain Uint8Array       6            6

A small upload service (`poc/server.mjs`) that stores each entry's `arrayBuffer()` and lets the owner download it was also run:
- Gzip uploads streamed from the request: alice uploads a private 35,290-byte diary. mallory then uploads a 3-byte file and downloads it, and gets 65,536 bytes back. On the first try, 557 lines of alice's diary were in it.
- Uploads collected into a `Buffer`, tokens stored only as hashes: mallory's 3-byte download contained alice's bearer token, and mallory read alice's file with it (HTTP 200).
- Controls: mallory gets 404 for alice's file with her own token and 401 with a guessed token.

#### Impact

Any app that reads entry bodies with the documented `arrayBuffer()`/`bytes()` and shows or stores the result can hand other process memory to whoever submits an archive: other users' files, tokens or keys. No options are needed, and it's the default entry point. It also silently corrupts stored bodies: alice's diary is stored as 65,536 bytes starting with the tar header. How much leaks depends on heap reuse for compressed input; for pooled Buffers every small Buffer in the process shares the slab.

#### Fix

Copy explicitly in the single-part case, without the overridable `slice`:

    if (parts.length === 1) return new Uint8Array(parts[0] as Uint8Array)

(or `Uint8Array.prototype.slice.call(parts[0])`), plus a test with a `Buffer` part.

Reported by Dickson Wu (SEAL & CertiK).

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-q6pp-gp3x-fc7h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162092>
- WEB: <https://github.com/isaacs/node-tar/commit/31e0dddd470f3fff7a91cfd8194ee3fe740c3856>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.1.4>
