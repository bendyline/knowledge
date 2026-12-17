---
id: "ghsa-94x4-5g3f-jjxp"
title: "GHSA-94x4-5g3f-jjxp: Duplicate Advisory: snappy-java: Unbounded memory allocation from attacker-declared uncompressed lengtha"
aliases:
  - "GHSA-94x4-5g3f-jjxp"
order: 79738990
ghsa:
  id: "GHSA-94x4-5g3f-jjxp"
  severity: "HIGH"
  published: "2026-10-09T15:31:33Z"
  modified: "2026-10-27T15:33:17Z"
  withdrawn: "2026-10-27T15:33:17Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.xerial.snappy:snappy-java"
  cwes:
    - "CWE-789"
---

# GHSA-94x4-5g3f-jjxp: Duplicate Advisory: snappy-java: Unbounded memory allocation from attacker-declared uncompressed lengtha

> This advisory was withdrawn on 2026-10-27T15:33:17Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-94x4-5g3f-jjxp |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-789](https://cwe.mitre.org/data/definitions/789.html) |
| Published | 2026-10-09T15:31:33Z |
| Modified | 2026-10-27T15:33:17Z |
| Withdrawn | 2026-10-27T15:33:17Z |
| Reviewed by GitHub | 2026-10-27T15:33:17Z |
| Published by NVD | 2026-10-09T15:17:11Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.xerial.snappy:snappy-java` | introduced 0 | \< 1.1.10.9 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-q233-g92q-qxp6. This link is maintained to preserve external references.

#### Original Description
Xerial snappy-java before 1.1.10.9 contains an unbounded memory allocation vulnerability that allows attackers to exhaust JVM memory by declaring a large uncompressed length in compressed input. Attackers can supply a few crafted bytes to Snappy.uncompress, uncompressString, SnappyInputStream or SnappyFramedInputStream to force allocations up to 2 GB, causing OutOfMemoryError and denial of service.

## References

- WEB: <https://github.com/xerial/snappy-java/security/advisories/GHSA-q233-g92q-qxp6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-108106>
- WEB: <https://github.com/xerial/snappy-java/commit/943c6043a292568575e8347af4507d015e802c75>
- WEB: <https://github.com/xerial/snappy-java>
- WEB: <https://github.com/xerial/snappy-java/blob/v1.1.10.8/src/main/java/org/xerial/snappy/Snappy.java#L517>
- WEB: <https://github.com/xerial/snappy-java/releases/tag/v1.1.10.9>
- WEB: <https://www.vulncheck.com/advisories/xerial-snappy-java-before-1.1.10.9-unbounded-memory-allocation-denial-of-service>

## Additional data

- **aliases**: (none)
