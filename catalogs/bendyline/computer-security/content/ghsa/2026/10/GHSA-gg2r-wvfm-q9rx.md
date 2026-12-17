---
id: "ghsa-gg2r-wvfm-q9rx"
title: "GHSA-gg2r-wvfm-q9rx: Pillow: MSP RLE decoder expands a tiny file into unbounded memory"
aliases:
  - "GHSA-gg2r-wvfm-q9rx"
  - "CVE-2026-112892"
order: 79738978
ghsa:
  id: "GHSA-gg2r-wvfm-q9rx"
  severity: "HIGH"
  published: "2026-10-21T21:12:56Z"
  modified: "2026-10-21T21:12:56Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pillow"
  cwes:
    - "CWE-409"
---

# GHSA-gg2r-wvfm-q9rx: Pillow: MSP RLE decoder expands a tiny file into unbounded memory

| Field | Value |
| --- | --- |
| Advisory | GHSA-gg2r-wvfm-q9rx |
| Aliases | CVE-2026-112892 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-409](https://cwe.mitre.org/data/definitions/409.html) |
| Published | 2026-10-21T21:12:56Z |
| Modified | 2026-10-21T21:12:56Z |
| Reviewed by GitHub | 2026-10-21T21:12:56Z |
| Published by NVD | 2026-10-19T22:17:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pillow | introduced 4.1.0, fixed 13.0.0 |  |

## Details

##### Summary
The MSP RLE decoder expands run-length data into an in-memory buffer with no cap tied to the declared image size. A small file that passes the pixel-count check can force hundreds of megabytes or more of allocation when the application loads pixels.

##### Details
The MSP decoder writes each run into an unbounded `io.BytesIO` and can expand roughly 85x per run:

- `src/PIL/MspImagePlugin.py:144-146`

##### Impact
Memory-exhaustion denial of service from a tiny crafted image in any application that loads pixels. The expansion is decoupled from the declared pixel count, so `MAX_IMAGE_PIXELS` does not bound it.

## References

- WEB: <https://github.com/python-pillow/Pillow/security/advisories/GHSA-gg2r-wvfm-q9rx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-112892>
- WEB: <https://github.com/python-pillow/Pillow/commit/5dcb630b9798efd91929cb873d677aeee6ed0bb3>
- PACKAGE: <https://github.com/python-pillow/Pillow>
- WEB: <https://github.com/python-pillow/Pillow/releases/tag/13.0.0>
