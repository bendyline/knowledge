---
id: "ghsa-gwq9-9ffj-mvrv"
title: "GHSA-gwq9-9ffj-mvrv: snappy-java: Heap buffer overflow in Snappy.uncompress*Array typed-array methods"
aliases:
  - "GHSA-gwq9-9ffj-mvrv"
  - "CVE-2026-93451"
order: 79738972
ghsa:
  id: "GHSA-gwq9-9ffj-mvrv"
  severity: "HIGH"
  published: "2026-10-27T15:33:42Z"
  modified: "2026-10-27T15:33:42Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.xerial.snappy:snappy-java"
  cwes:
    - "CWE-193"
    - "CWE-787"
---

# GHSA-gwq9-9ffj-mvrv: snappy-java: Heap buffer overflow in Snappy.uncompress\*Array typed-array methods

| Field | Value |
| --- | --- |
| Advisory | GHSA-gwq9-9ffj-mvrv |
| Aliases | CVE-2026-93451 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-193](https://cwe.mitre.org/data/definitions/193.html), [CWE-787](https://cwe.mitre.org/data/definitions/787.html) |
| Published | 2026-10-27T15:33:42Z |
| Modified | 2026-10-27T15:33:42Z |
| Reviewed by GitHub | 2026-10-27T15:33:42Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.xerial.snappy:snappy-java` | introduced 0, fixed 1.1.10.9 | \<= 1.1.10.8 |

## Details

##### Impact
`Snappy.uncompressCharArray`, `uncompressShortArray`, `uncompressIntArray`, `uncompressLongArray`, `uncompressFloatArray` and `uncompressDoubleArray` sized the result array by dividing the declared uncompressed byte length by the element size, but native code wrote the full byte length. If the declared length is not a multiple of the element size, up to 7 bytes are written past the end of the Java array, corrupting the heap.

##### Patches
Fixed in 1.1.10.9 ([#739](https://github.com/xerial/snappy-java/pull/739)). These methods now reject uncompressed lengths that are not a multiple of the element size with `SnappyIOException`.

##### Workarounds
Check that `Snappy.uncompressedLength(input)` is a multiple of the element size before calling these methods.

## References

- WEB: <https://github.com/xerial/snappy-java/security/advisories/GHSA-gwq9-9ffj-mvrv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-93451>
- WEB: <https://github.com/xerial/snappy-java/issues/729>
- WEB: <https://github.com/xerial/snappy-java/pull/739>
- WEB: <https://github.com/xerial/snappy-java/commit/943c6043a292568575e8347af4507d015e802c75>
- PACKAGE: <https://github.com/xerial/snappy-java>
- WEB: <https://github.com/xerial/snappy-java/blob/v1.1.10.8/src/main/java/org/xerial/snappy/Snappy.java#L802>
- WEB: <https://github.com/xerial/snappy-java/releases/tag/v1.1.10.9>
- WEB: <https://www.vulncheck.com/advisories/snappy-java-through-1.1.10.8-buffer-overflow-via-typed-uncompress-methods>
