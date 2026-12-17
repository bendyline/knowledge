---
id: "ghsa-6fj4-rcr3-r7rr"
title: "GHSA-6fj4-rcr3-r7rr: lopdf has a stack overflow via deeply nested PDF objects"
aliases:
  - "GHSA-6fj4-rcr3-r7rr"
order: 79738983
ghsa:
  id: "GHSA-6fj4-rcr3-r7rr"
  severity: "HIGH"
  published: "2026-10-16T19:55:39Z"
  modified: "2026-10-16T19:55:39Z"
  ecosystems:
    - "crates.io"
  packages:
    - "lopdf"
  cwes:
    - "CWE-1124"
---

# GHSA-6fj4-rcr3-r7rr: lopdf has a stack overflow via deeply nested PDF objects

| Field | Value |
| --- | --- |
| Advisory | GHSA-6fj4-rcr3-r7rr |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1124](https://cwe.mitre.org/data/definitions/1124.html) |
| Published | 2026-10-16T19:55:39Z |
| Modified | 2026-10-16T19:55:39Z |
| Reviewed by GitHub | 2026-10-16T19:55:39Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | lopdf | introduced 0, fixed 0.42.0 |  |

## Details

`lopdf::Document::load_mem` (and the other `load*` entry points) parses nested PDF arrays and dictionaries with unbounded recursion. A small crafted PDF whose Catalog contains a deeply nested array (`/X [[[ … ]]]`, on the order of 10,000 levels) exhausts the call stack and aborts the process with `SIGABRT`.

Because this is a stack-overflow abort rather than a `panic!`, it cannot be caught with `catch_unwind`: any service that parses untrusted PDF input with lopdf can be crashed by a ~21 KB file, resulting in a denial of service.

Confirmed on lopdf 0.41.0 and earlier; fixed in 0.42.0. Default configuration, no features changed.

#### Proof of concept

```rust
fn main() {
    let bytes = std::fs::read("poc.pdf").unwrap(); // ~10,380-deep nested array in the Catalog
    let _ = lopdf::Document::load_mem(&bytes);     // stack overflow -> SIGABRT
}
```

An equivalent PoC is a minimal PDF whose Catalog `/X` value is `"[" * 10380 + "]" * 10380`.

#### Suggested fix

Enforce a maximum object-nesting depth in the parser and return an `Err` instead of recursing without bound.

## References

- WEB: <https://github.com/J-F-Liu/lopdf/issues/502>
- WEB: <https://github.com/J-F-Liu/lopdf/pull/503>
- WEB: <https://github.com/J-F-Liu/lopdf/commit/c755394ad7dd651ccfe77c618f90ab779da1dfd9>
- PACKAGE: <https://github.com/J-F-Liu/lopdf>
- WEB: <https://rustsec.org/advisories/RUSTSEC-2026-0187.html>

## Additional data

- **aliases**: (none)
