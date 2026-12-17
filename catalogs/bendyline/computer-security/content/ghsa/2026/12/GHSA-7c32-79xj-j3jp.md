---
id: "ghsa-7c32-79xj-j3jp"
title: "GHSA-7c32-79xj-j3jp: node-tar: A small archive exhausts memory or CPU through path-reservation bookkeeping"
aliases:
  - "GHSA-7c32-79xj-j3jp"
  - "CVE-2026-140240"
order: 79738797
ghsa:
  id: "GHSA-7c32-79xj-j3jp"
  severity: "HIGH"
  published: "2026-12-02T01:23:10Z"
  modified: "2026-12-02T01:23:10Z"
  ecosystems:
    - "npm"
  packages:
    - "tar"
  cwes:
    - "CWE-401"
    - "CWE-407"
    - "CWE-770"
---

# GHSA-7c32-79xj-j3jp: node-tar: A small archive exhausts memory or CPU through path-reservation bookkeeping

| Field | Value |
| --- | --- |
| Advisory | GHSA-7c32-79xj-j3jp |
| Aliases | CVE-2026-140240 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-401](https://cwe.mitre.org/data/definitions/401.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-02T01:23:10Z |
| Modified | 2026-12-02T01:23:10Z |
| Reviewed by GitHub | 2026-12-02T01:23:10Z |
| Published by NVD | 2026-12-01T18:17:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tar | introduced 0, fixed 8.0.2 |  |

## Details

##### Summary

The GHSA-f5x3-32g6-xq36 fix bounded the depth (component count) of `entry.path` with `maxDepth`. The path-reservation code still computes every ancestor prefix of each reserved path, and its cost grows with the number of components multiplied by the path length. That bound doesn't apply to `linkpath`, nor to long components within the depth limit. Reservation state and some caches are also never released for the life of an extraction.


##### Details

| # | Issue | Location | Default options |
| --- | --- | --- | --- |
| VULN-002 | `linkpath` has no depth or length bound and is reserved for every entry type. `getDirs` cost is quadratic in its length, so an archive of a few hundred bytes compressed aborts the Node process | `src/path-reservations.ts:25-38`, via `src/unpack.ts:729-734` | Yes (async `x`/`Unpack`) |
| VULN-023 | Within `maxDepth`, very long components make the same `getDirs` computation exhaust memory (the depth fix bounds count, not length) | `src/path-reservations.ts:25-38`, via `src/unpack.ts:734` | Yes (async) |
| VULN-009 | `PathReservations.#reservations` entries are never deleted, so ancestor strings for every entry are kept until the `Unpack` ends | `src/path-reservations.ts:64` | Yes (async) |
| VULN-012 | The `normalizeUnicode` cache is capped by entry count (10k), not bytes, so long names make it large | `src/normalize-unicode.ts:5-35` | Yes (async) |
| VULN-024 | `filesFilter` memoises every path prefix; memory grows with depth × length. The GHSA-r292 fix bounded recursion depth, not the memo | `src/list.ts:35-52` | Needs a file list |

Not the same as open PR #470, which fixes a reservation deadlock when a linkpath is a parent of the entry path.


##### Proof of concept

`exploit_tests/test_vuln_002_*`, `_023_`, `_009_`, `_012_` and `_024_`. Each test runs a control archive and an attack archive against the unmodified 7.5.22 build, with output recorded in `exploit_tests/evidence/`. All were run on macOS.


##### Impact

Any service that extracts untrusted archives with the default async API can be made to exhaust memory or CPU, and crash, by a very small upload (VULN-002, VULN-023). The others raise memory use in long-running or large extractions.

## References

- WEB: <https://github.com/isaacs/node-tar/security/advisories/GHSA-7c32-79xj-j3jp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-140240>
- WEB: <https://github.com/isaacs/node-tar/commit/73b352e0010d6c99794ea7374800816a46d3bdb2>
- WEB: <https://github.com/isaacs/node-tar/commit/de87900752566867b422de0ebfe6592b30fa9786>
- PACKAGE: <https://github.com/isaacs/node-tar>
- WEB: <https://github.com/isaacs/node-tar/releases/tag/v8.0.2>
