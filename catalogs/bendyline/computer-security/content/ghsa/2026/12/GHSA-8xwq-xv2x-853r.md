---
id: "ghsa-8xwq-xv2x-853r"
title: "GHSA-8xwq-xv2x-853r: codebase-memory-mcp: Heap buffer overflow on artifact import via int-truncated decompression capacity"
aliases:
  - "GHSA-8xwq-xv2x-853r"
  - "CVE-2026-114495"
order: 79738798
ghsa:
  id: "GHSA-8xwq-xv2x-853r"
  severity: "HIGH"
  published: "2026-12-01T00:39:56Z"
  modified: "2026-12-01T00:39:56Z"
  ecosystems:
    - "npm"
    - "PyPI"
  packages:
    - "codebase-memory-mcp"
  cwes:
    - "CWE-190"
    - "CWE-681"
    - "CWE-787"
---

# GHSA-8xwq-xv2x-853r: codebase-memory-mcp: Heap buffer overflow on artifact import via int-truncated decompression capacity

| Field | Value |
| --- | --- |
| Advisory | GHSA-8xwq-xv2x-853r |
| Aliases | CVE-2026-114495 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-190](https://cwe.mitre.org/data/definitions/190.html), [CWE-681](https://cwe.mitre.org/data/definitions/681.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html) |
| Published | 2026-12-01T00:39:56Z |
| Modified | 2026-12-01T00:39:56Z |
| Reviewed by GitHub | 2026-12-01T00:39:56Z |
| Published by NVD | 2026-11-20T20:17:10Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | codebase-memory-mcp | introduced 0, fixed 0.9.0 |  |
| PyPI | codebase-memory-mcp | introduced 0, fixed 0.9.0 |  |

## Details

##### Summary

When a repository contains a `.codebase-memory/` artifact, indexing it imports the artifact automatically. Before 0.9.0 the decompression buffer was allocated with the 64-bit `original_size` from the attacker-controlled `artifact.json`, but the capacity handed to the Zstandard decompressor was truncated to `int`. A size with bit 31 set became negative, was sign-extended back to a huge `size_t`, and the decompressor wrote the frame's full content past the real allocation.

##### Impact

Indexing a malicious repository could corrupt heap memory with attacker-controlled bytes: a reliable crash and potentially code execution. No extra interaction beyond indexing the repository is needed.

##### Patches

Fixed in stable 0.9.0. The import path takes the decompressed size from the Zstandard frame header, validates it against the metadata and a size cap, and uses the same size_t capacity for allocation and decompression. The decoded length is checked. codebase-memory-mcp has verified this correction in published v0.12.1, together with the size-mismatch regression. That regression is not a direct multi-gigabyte reproduction; this advisory does not claim that all decompression resource-exhaustion cases are eliminated.

##### Workarounds

Upgrade to a fixed release; the codebase-memory-mcp verified recommendation is v0.12.1. On affected versions, avoid indexing untrusted repositories that contain a .codebase-memory/ artifact.

##### Credit

Reported privately by Aaron (@aaronjmars). codebase-memory-mcp thanks them for the precise report and re-verification.

## References

- WEB: <https://github.com/DeusData/codebase-memory-mcp/security/advisories/GHSA-8xwq-xv2x-853r>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114495>
- WEB: <https://github.com/DeusData/codebase-memory-mcp/pull/941>
- WEB: <https://github.com/DeusData/codebase-memory-mcp/commit/a2f09c7ce97205147f127c2c8b12861bf74a02a3>
- PACKAGE: <https://github.com/DeusData/codebase-memory-mcp>
- WEB: <https://github.com/DeusData/codebase-memory-mcp/releases/tag/v0.9.0>
