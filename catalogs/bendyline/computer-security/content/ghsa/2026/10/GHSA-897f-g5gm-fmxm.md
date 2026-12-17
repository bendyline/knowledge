---
id: "ghsa-897f-g5gm-fmxm"
title: "GHSA-897f-g5gm-fmxm: Wasmtime: Bit-packing in Cranelift compiler causes silent overflow and miscompilation"
aliases:
  - "GHSA-897f-g5gm-fmxm"
  - "CVE-2026-115889"
order: 79738976
ghsa:
  id: "GHSA-897f-g5gm-fmxm"
  severity: "CRITICAL"
  published: "2026-10-23T22:02:20Z"
  modified: "2026-10-23T22:02:20Z"
  ecosystems:
    - "crates.io"
  packages:
    - "wasmtime"
  cwes:
    - "CWE-197"
    - "CWE-843"
---

# GHSA-897f-g5gm-fmxm: Wasmtime: Bit-packing in Cranelift compiler causes silent overflow and miscompilation

| Field | Value |
| --- | --- |
| Advisory | GHSA-897f-g5gm-fmxm |
| Aliases | CVE-2026-115889 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-197](https://cwe.mitre.org/data/definitions/197.html), [CWE-843](https://cwe.mitre.org/data/definitions/843.html) |
| Published | 2026-10-23T22:02:20Z |
| Modified | 2026-10-23T22:02:20Z |
| Reviewed by GitHub | 2026-10-23T22:02:20Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | wasmtime | introduced 0, fixed 36.0.19 |  |
| crates.io | wasmtime | introduced 37.0.0, fixed 43.0.0 |  |

## Details

#### Summary

In Wasmtime prior to v43, the Cranelift compiler backend bit-packs its SSA value indices in a way that can result in silent overflow in release builds, and result in incorrect value references in the IR resulting in arbitrary miscompilation. A very large Wasm function body, or one that is specially crafted to use many SSA values, can use this to force type-confusion or other arbitrary side-effects and escape the sandbox.

Cranelift was changed in Wasmtime v43 to use a full `u32` index, with checks if that limit is exceeded, and so is no longer susceptible to this bug.

#### Impact

A Wasmtime engine with default settings (using the Cranelift backend) on any architecture/platform could experience a sandbox escape from a specially-crafted Wasm module.

#### Patches

Wasmtime v36.0.19 has been released which fixes this issue.

## References

- WEB: <https://github.com/bytecodealliance/wasmtime/security/advisories/GHSA-897f-g5gm-fmxm>
- WEB: <https://github.com/bytecodealliance/wasmtime/pull/12613>
- WEB: <https://github.com/bytecodealliance/wasmtime/pull/14818>
- WEB: <https://github.com/bytecodealliance/wasmtime/commit/ba8f7d70caa1825b7f64fa75cd9d03f4a438dae0>
- WEB: <https://github.com/bytecodealliance/wasmtime/commit/f517bd6e890c7c1291ab9fe05d8cc0c9f11e56aa>
- PACKAGE: <https://github.com/bytecodealliance/wasmtime>
- WEB: <https://github.com/bytecodealliance/wasmtime/releases/tag/v36.0.19>
- WEB: <https://github.com/bytecodealliance/wasmtime/releases/tag/v43.0.0>
- WEB: <https://rustsec.org/advisories/RUSTSEC-2026-0380.html>
