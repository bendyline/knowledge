---
id: "ghsa-9hmx-4f52-v64x"
title: "GHSA-9hmx-4f52-v64x: node-tar: Decompression within the ratio limit is buffered in memory without backpressure, and zero-size entries queue without bound"
aliases:
  - "GHSA-9hmx-4f52-v64x"
  - "CVE-2026-140231"
order: 79738797
ghsa:
  id: "GHSA-9hmx-4f52-v64x"
  severity: "HIGH"
  published: "2026-12-02T18:28:28Z"
  modified: "2026-12-02T18:28:28Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-409"
    - "CWE-770"
---

# GHSA-9hmx-4f52-v64x: node-tar: Decompression within the ratio limit is buffered in memory without backpressure, and zero-size entries queue without bound

| Field | Value |
| --- | --- |
| Advisory | GHSA-9hmx-4f52-v64x |
| Aliases | CVE-2026-140231 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-409](https://cwe.mitre.org/data/definitions/409.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-02T18:28:28Z |
| Modified | 2026-12-02T18:28:28Z |
| Reviewed by GitHub | 2026-12-02T18:28:28Z |
| Published by NVD | 2026-12-01T17:17:35Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 0, fixed 8.0.0 |  |

## Details

##### Summary

The GHSA-23hp-3jrh-7fp fix (7.5.19, commit 2812e93) aborts when the total decompressed size exceeds `maxDecompressionRatio` times the compressed size. That limits total work, not how much is held in memory at once. When reading from a file, each read chunk is inflated synchronously and its output is buffered in a paused `ReadEntry`, so memory use isn't bounded while staying under the ratio. In the same write, zero-size entries are queued without any limit.

##### Details

| # | Location | Default options |
| --- | --- | --- |
| VULN-008 | `src/parse.ts:576-577, 551-555, 343` → `src/read-entry.ts:131` | Yes (`x({file})`, `t({file})`) |
| VULN-011 | `src/parse.ts:268-273` (same root cause) | Yes |

##### Proof of concept

`exploit_tests/test_vuln_008_*` and `_011_` measure memory for a control archive and an attack archive against the unmodified 7.5.22 build. Output is in `exploit_tests/evidence/`. The tests were run on macOS.

##### Impact

A service that extracts or lists untrusted compressed archives can be made to use much more memory than the archive size suggests, without hitting the ratio limit.

##### Suggested fix

Queue compressed input and inflate in small slices only while consumers aren't paused, and stop accepting zero-size entries while the queue is non-empty. One patch covering both was validated on a copy of the source (`fixes/VULN-008.diff`).

**Versions:** tested on 7.5.22 (main @ 2a22bfc). 7.5.23 changes only the publishing workflow (no `src/` changes), so it is affected too.

##### Reproduction bundle

A bundle with the tests, recorded evidence and proposed fix diffs for this report is ready. This form takes no attachments, so I'll add it to the temporary private fork, or send it however you prefer.

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-9hmx-4f52-v64x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140231>
- WEB: <https://github.com/isaacs/node-tar/commit/da66090c7a44b2140bd4a6343c478a8e411e1aa7>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.0.0>
