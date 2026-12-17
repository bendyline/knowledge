---
id: "ghsa-8r27-mm5g-38ww"
title: "GHSA-8r27-mm5g-38ww: blakesmith/ar: Denial of service through negative archive-member size"
aliases:
  - "GHSA-8r27-mm5g-38ww"
order: 79738798
ghsa:
  id: "GHSA-8r27-mm5g-38ww"
  severity: "HIGH"
  published: "2026-12-01T01:27:06Z"
  modified: "2026-12-01T01:27:06Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/blakesmith/ar"
  cwes:
    - "CWE-129"
---

# GHSA-8r27-mm5g-38ww: blakesmith/ar: Denial of service through negative archive-member size

| Field | Value |
| --- | --- |
| Advisory | GHSA-8r27-mm5g-38ww |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-129](https://cwe.mitre.org/data/definitions/129.html) |
| Published | 2026-12-01T01:27:06Z |
| Modified | 2026-12-01T01:27:06Z |
| Reviewed by GitHub | 2026-12-01T01:27:06Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/blakesmith/ar | introduced 0, last_affected 0.0.0-20190502131153-809d4375e1fb3-809d4375e1fb |  |

## Details

Reader.Next parses the 10-byte decimal size field of an archive member header with strconv.ParseInt without rejecting negative values. A header with a negative size leaves the reader with a negative remaining byte count, causing the subsequent call to Reader.Read to panic with a slice bounds out of range error when slicing the caller's buffer.

## References

- WEB: <https://github.com/blakesmith/ar/issues/16>
- WEB: <https://github.com/golang/vulndb/issues/6905>
- PACKAGE: <https://github.com/blakesmith/ar>

## Additional data

- **aliases**: (none)
