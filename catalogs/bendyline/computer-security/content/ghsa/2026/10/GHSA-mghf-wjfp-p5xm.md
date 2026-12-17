---
id: "ghsa-mghf-wjfp-p5xm"
title: "GHSA-mghf-wjfp-p5xm: Wasmtime: Cranelift backend on aarch64 can jump to incorrect target on large Wasm `br_table` instruction"
aliases:
  - "GHSA-mghf-wjfp-p5xm"
  - "CVE-2026-115893"
order: 79738971
ghsa:
  id: "GHSA-mghf-wjfp-p5xm"
  severity: "CRITICAL"
  published: "2026-10-28T21:14:14Z"
  modified: "2026-10-28T21:14:15Z"
  ecosystems:
    - "crates.io"
  packages:
    - "wasmtime"
  cwes:
    - "CWE-691"
---

# GHSA-mghf-wjfp-p5xm: Wasmtime: Cranelift backend on aarch64 can jump to incorrect target on large Wasm \`br_table\` instruction

| Field | Value |
| --- | --- |
| Advisory | GHSA-mghf-wjfp-p5xm |
| Aliases | CVE-2026-115893 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-691](https://cwe.mitre.org/data/definitions/691.html) |
| Published | 2026-10-28T21:14:14Z |
| Modified | 2026-10-28T21:14:15Z |
| Reviewed by GitHub | 2026-10-28T21:14:14Z |
| Published by NVD | 2026-10-23T22:16:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | wasmtime | introduced 0, fixed 36.0.19 |  |
| crates.io | wasmtime | introduced 37.0.0, fixed 48.0.7 |  |
| crates.io | wasmtime | introduced 49.0.0, fixed 49.0.4 |  |

## Details

#### Summary

When running with the Cranelift compiler backend on an aarch64 target, Wasmtime can compile a Wasm module with more than ~256k targets on one `br_table` instruction in a way that results in an incorrect conditional branch target. This conditional branch could then jump to arbitrary other code (at an user-controlled offset), leading to arbitrary sandbox escapes.

#### Impact

Any Wasmtime engine running on aarch64 with default settings can be forced to jump to arbitrary code by a user-controlled Wasm module. All versions of Wasmtime/Cranelift that support aarch64, since the initial release of that support in 2020 (before Wasmtime v1.0), are affected.

#### Patches

Wasmtime v36.0.19, v48.0.7, and v49.0.4 have been released which all fix this issue.

## References

- WEB: <https://github.com/bytecodealliance/wasmtime/security/advisories/GHSA-mghf-wjfp-p5xm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-115893>
- WEB: <https://github.com/bytecodealliance/wasmtime/pull/14818>
- WEB: <https://github.com/bytecodealliance/wasmtime/pull/14819>
- WEB: <https://github.com/bytecodealliance/wasmtime/pull/14820>
- WEB: <https://github.com/bytecodealliance/wasmtime/pull/14826>
- WEB: <https://github.com/bytecodealliance/wasmtime/commit/222ff3a65dab9aa7011f8c246937751a0bac5abd>
- WEB: <https://github.com/bytecodealliance/wasmtime/commit/994549891c8a706cb4f2809f9d17b9f67b31e618>
- WEB: <https://github.com/bytecodealliance/wasmtime/commit/e61df1b454be9313d61a5f8de07722a421139bbe>
- WEB: <https://github.com/bytecodealliance/wasmtime/commit/f517bd6e890c7c1291ab9fe05d8cc0c9f11e56aa>
- PACKAGE: <https://github.com/bytecodealliance/wasmtime>
- WEB: <https://github.com/bytecodealliance/wasmtime/releases/tag/v36.0.19>
- WEB: <https://github.com/bytecodealliance/wasmtime/releases/tag/v48.0.7>
- WEB: <https://github.com/bytecodealliance/wasmtime/releases/tag/v49.0.4>
- WEB: <https://rustsec.org/advisories/RUSTSEC-2026-0379.html>
