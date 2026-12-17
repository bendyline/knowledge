---
id: "ghsa-7hvw-3c2q-45qg"
title: "GHSA-7hvw-3c2q-45qg: bep/imagemeta: Unbounded memory allocation decoding PNG `zTXt` \"Raw profile type iptc\" chunks"
aliases:
  - "GHSA-7hvw-3c2q-45qg"
  - "CVE-2026-103025"
order: 79738879
ghsa:
  id: "GHSA-7hvw-3c2q-45qg"
  severity: "HIGH"
  published: "2026-11-20T00:20:52Z"
  modified: "2026-11-20T00:20:52Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/bep/imagemeta"
  cwes:
    - "CWE-409"
    - "CWE-789"
---

# GHSA-7hvw-3c2q-45qg: bep/imagemeta: Unbounded memory allocation decoding PNG \`zTXt\` "Raw profile type iptc" chunks

| Field | Value |
| --- | --- |
| Advisory | GHSA-7hvw-3c2q-45qg |
| Aliases | CVE-2026-103025 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-409](https://cwe.mitre.org/data/definitions/409.html), [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-11-20T00:20:52Z |
| Modified | 2026-11-20T00:20:52Z |
| Reviewed by GitHub | 2026-11-20T00:20:52Z |
| Published by NVD | 2026-11-19T20:17:12Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/bep/imagemeta | introduced 0, fixed 0.17.3 |  |

## Details

A crafted PNG can make `imagemeta.Decode` allocate memory far in excess of the input file's size, leading to memory exhaustion. Two separate paths in the `zTXt` "Raw profile type iptc" branch are affected: the declared chunk length drives an allocation directly, and the embedded zlib stream is decompressed without an output bound. A 42-byte file allocated 256 MB, and a 127 KB file allocated 460 MB.

##### Impact

Denial of service by memory exhaustion against any application that decodes untrusted PNG images with this library. The decompression bomb is the more reliable vector, since it produces genuinely resident memory; the effect of the oversized `make` depends on the platform's overcommit behavior and any configured `GOMEMLIMIT` or cgroup limit.

##### Patches

Fixed in v0.17.3. 

##### Workarounds

Reject or bound PNG input size before calling `Decode`, or clear `IPTC` from `Options.Sources` if IPTC metadata is not required.

##### Credits

Reported by Arpit Jain ([@arpitjain099](https://github.com/arpitjain099)).

## References

- WEB: <https://github.com/bep/imagemeta/security/advisories/GHSA-7hvw-3c2q-45qg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-103025>
- WEB: <https://github.com/bep/imagemeta/pull/69>
- WEB: <https://github.com/bep/imagemeta/commit/2289fdf83fcd238d86f72e65c588da687c998437>
- PACKAGE: <https://github.com/bep/imagemeta>
- WEB: <https://github.com/bep/imagemeta/releases/tag/v0.17.3>
