---
id: "ghsa-75pg-wvh3-34jr"
title: "GHSA-75pg-wvh3-34jr: golang.org/x/net/html has quadratic complexity when coalescing text nodes"
aliases:
  - "GHSA-75pg-wvh3-34jr"
  - "CVE-2026-78661"
order: 79738971
ghsa:
  id: "GHSA-75pg-wvh3-34jr"
  severity: "HIGH"
  published: "2026-10-28T00:30:30Z"
  modified: "2026-12-21T18:27:36Z"
  ecosystems:
    - "Go"
  packages:
    - "golang.org/x/net/html"
  cwes:
    - "CWE-407"
---

# GHSA-75pg-wvh3-34jr: golang.org/x/net/html has quadratic complexity when coalescing text nodes

| Field | Value |
| --- | --- |
| Advisory | GHSA-75pg-wvh3-34jr |
| Aliases | CVE-2026-78661 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-10-28T00:30:30Z |
| Modified | 2026-12-21T18:27:36Z |
| Reviewed by GitHub | 2026-12-21T18:27:35Z |
| Published by NVD | 2026-10-27T22:18:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | golang.org/x/net/html | introduced 0, fixed 0.62.0 |  |

## Details

When coalescing adjacent text nodes in addText and fosterParent, appending to an existing TextNode's Data via string concatenation (n.Data += text) reallocated and copied the accumulated string on every token. Inputs containing many short text runs separated by ignored end tags (such as "a</x>") caused O(n^2) allocations and byte copies. Accumulate coalesced text in per-node byte slices during parsing and materialize Data strings once at the end of parse.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-78661>
- WEB: <https://github.com/golang/net/commit/4af4fce62e93c5621a316363718b9dc78fbb0355>
- WEB: <https://github.com/golang/net/releases/tag/v0.62.0>
- WEB: <https://go.dev/cl/849365>
- WEB: <https://go.dev/issue/82224>
- WEB: <https://groups.google.com/g/golang-announce/c/sqrs2vTx_Xs>
- WEB: <https://pkg.go.dev/vuln/GO-2026-6860>
