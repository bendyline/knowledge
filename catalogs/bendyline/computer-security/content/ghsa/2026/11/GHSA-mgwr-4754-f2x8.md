---
id: "ghsa-mgwr-4754-f2x8"
title: "GHSA-mgwr-4754-f2x8: Duplicate Advisory: probe-image-size EXIF sub-IFD fan-out blocks the event loop (9.6 KB JPEG, 23 s)"
aliases:
  - "GHSA-mgwr-4754-f2x8"
order: 79738878
ghsa:
  id: "GHSA-mgwr-4754-f2x8"
  severity: "HIGH"
  published: "2026-11-21T00:31:25Z"
  modified: "2026-12-21T21:31:48Z"
  withdrawn: "2026-12-21T21:31:47Z"
  ecosystems:
    - "npm"
  packages:
    - "probe-image-size"
  cwes:
    - "CWE-407"
---

# GHSA-mgwr-4754-f2x8: Duplicate Advisory: probe-image-size EXIF sub-IFD fan-out blocks the event loop (9.6 KB JPEG, 23 s)

> This advisory was withdrawn on 2026-12-21T21:31:47Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-mgwr-4754-f2x8 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-21T00:31:25Z |
| Modified | 2026-12-21T21:31:48Z |
| Withdrawn | 2026-12-21T21:31:47Z |
| Reviewed by GitHub | 2026-12-21T21:31:47Z |
| Published by NVD | 2026-11-20T23:16:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | probe-image-size | introduced 0 | \< 7.5.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-gvwc-5hr5-44p8. This link is maintained to preserve external references.

#### Original Description
probe-image-size before 7.5.0 contains an algorithmic-complexity denial of service vulnerability in lib/exif_utils.js that allows remote unauthenticated attackers to exhaust CPU by supplying self-referencing EXIF IFDs. Attackers can submit a crafted 9.6 KB JPEG with repeated ExifIFD and InteropIFD pointers to block the Node.js event loop for about 23 seconds.

## References

- WEB: <https://github.com/nodeca/probe-image-size/security/advisories/GHSA-gvwc-5hr5-44p8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-134164>
- WEB: <https://github.com/nodeca/probe-image-size/commit/d91678eaff2aad93f7b05bc5212b75856164ec7a>
- WEB: <https://github.com/nodeca/probe-image-size/blob/64565c3c8b4b69655426cdfce250e6a93455c9da/lib/exif_utils.js#L210-L216>
- WEB: <https://www.npmjs.com/package/probe-image-size/v/7.5.0>
- WEB: <https://www.vulncheck.com/advisories/probe-image-size-before-7.5.0-denial-of-service-via-exif-sub-ifd-traversal>

## Additional data

- **aliases**: (none)
