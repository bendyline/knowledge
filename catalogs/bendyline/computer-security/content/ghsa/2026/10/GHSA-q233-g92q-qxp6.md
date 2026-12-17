---
id: "ghsa-q233-g92q-qxp6"
title: "GHSA-q233-g92q-qxp6: snappy-java: Unbounded memory allocation from attacker-declared uncompressed lengtha"
aliases:
  - "GHSA-q233-g92q-qxp6"
  - "CVE-2026-108106"
order: 79738972
ghsa:
  id: "GHSA-q233-g92q-qxp6"
  severity: "HIGH"
  published: "2026-10-27T15:33:22Z"
  modified: "2026-10-27T15:33:22Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.xerial.snappy:snappy-java"
  cwes:
    - "CWE-770"
    - "CWE-789"
---

# GHSA-q233-g92q-qxp6: snappy-java: Unbounded memory allocation from attacker-declared uncompressed lengtha

| Field | Value |
| --- | --- |
| Advisory | GHSA-q233-g92q-qxp6 |
| Aliases | CVE-2026-108106 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html), [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-10-27T15:33:22Z |
| Modified | 2026-10-27T15:33:22Z |
| Reviewed by GitHub | 2026-10-27T15:33:22Z |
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
Several decompression paths in snappy-java allocate an output buffer sized by the uncompressed length declared in the first bytes of the compressed data, before decompressing or validating it. A few bytes of crafted input can therefore force an allocation of up to 2 GB, causing `OutOfMemoryError` (denial of service), or a `NegativeArraySizeException` for declared lengths of 2^31 or more.

Affected entry points include `Snappy.uncompress(byte[])`, `Snappy.uncompressString`, the `Snappy.uncompress*Array` methods, `SnappyInputStream`, and `SnappyFramedInputStream`. The `maxChunkSize` limit added for CVE-2023-43642 bounds only the compressed chunk length, so it does not prevent this.

##### Patches
Fixed in 1.1.10.9 (#739). `Snappy.uncompressedLength()` now rejects negative declared lengths, and lengths larger than any valid Snappy stream of the given size can produce. The densest Snappy element expands 3 bytes to 64, so the limit is 64/3 of the compressed size. Allocations are therefore proportional to the input actually received.

##### Workarounds
Before decompressing untrusted data, check that `Snappy.uncompressedLength(input)` is within an application-specific limit.

## References

- WEB: <https://github.com/xerial/snappy-java/security/advisories/GHSA-q233-g92q-qxp6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-108106>
- WEB: <https://github.com/xerial/snappy-java/pull/739>
- WEB: <https://github.com/xerial/snappy-java/commit/943c6043a292568575e8347af4507d015e802c75>
- PACKAGE: <https://github.com/xerial/snappy-java>
- WEB: <https://github.com/xerial/snappy-java/blob/v1.1.10.8/src/main/java/org/xerial/snappy/Snappy.java#L517>
- WEB: <https://github.com/xerial/snappy-java/releases/tag/v1.1.10.9>
- WEB: <https://www.vulncheck.com/advisories/xerial-snappy-java-before-1.1.10.9-unbounded-memory-allocation-denial-of-service>
