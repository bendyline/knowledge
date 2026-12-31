---
id: "ghsa-fxr6-p9fv-8hh3"
title: "GHSA-fxr6-p9fv-8hh3: Duplicate Advisory: Nested feed items multiply media objects in getFeed()"
aliases:
  - "GHSA-fxr6-p9fv-8hh3"
order: 79738795
ghsa:
  id: "GHSA-fxr6-p9fv-8hh3"
  severity: "HIGH"
  published: "2026-12-04T18:32:46Z"
  modified: "2026-12-22T19:48:08Z"
  withdrawn: "2026-12-22T19:48:08Z"
  ecosystems:
    - "npm"
  packages:
    - "domutils"
  cwes:
    - "CWE-770"
---

# GHSA-fxr6-p9fv-8hh3: Duplicate Advisory: Nested feed items multiply media objects in getFeed()

> This advisory was withdrawn on 2026-12-22T19:48:08Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-fxr6-p9fv-8hh3 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-12-04T18:32:46Z |
| Modified | 2026-12-22T19:48:08Z |
| Withdrawn | 2026-12-22T19:48:08Z |
| Reviewed by GitHub | 2026-12-22T19:48:08Z |
| Published by NVD | 2026-12-04T17:19:48Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | domutils | introduced 2.8.0 | \< 4.1.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-67qx-9g9r-35qr. This link is maintained to preserve external references.

#### Original Description

domutils 2.8.0 before 4.1.0 contains a memory exhaustion vulnerability in getFeed() that allows remote attackers to crash Node.js processes by supplying feeds with nested items. Attackers can nest many item or entry elements around media\:content elements, multiplying collected media objects and causing an uncatchable out-of-memory process termination.

## References

- WEB: <https://github.com/fb55/domutils/security/advisories/GHSA-67qx-9g9r-35qr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-145164>
- WEB: <https://github.com/fb55/domutils/commit/d57784b5a89b71b56abd63e6d8e625b6f6df185b>
- WEB: <https://github.com/fb55/domutils/blob/v4.0.2/src/feeds.ts#L160-L175>
- WEB: <https://github.com/fb55/domutils/blob/v4.0.2/src/feeds.ts#L210-L211>
- WEB: <https://github.com/fb55/domutils/releases/tag/v4.1.0>
- WEB: <https://www.vulncheck.com/advisories/domutils-2.8.0-before-4.1.0-memory-exhaustion-via-getfeed-nested-feed-items>

## Additional data

- **aliases**: (none)
