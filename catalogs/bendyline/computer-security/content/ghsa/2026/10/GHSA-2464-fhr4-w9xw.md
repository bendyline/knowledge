---
id: "ghsa-2464-fhr4-w9xw"
title: "GHSA-2464-fhr4-w9xw: Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used"
aliases:
  - "GHSA-2464-fhr4-w9xw"
order: 79738977
ghsa:
  id: "GHSA-2464-fhr4-w9xw"
  severity: "CRITICAL"
  published: "2026-10-22T15:52:53Z"
  modified: "2026-10-22T15:52:53Z"
  ecosystems:
    - "npm"
  packages:
    - "next"
  cwes:
    - "CWE-1395"
---

# GHSA-2464-fhr4-w9xw: Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used

| Field | Value |
| --- | --- |
| Advisory | GHSA-2464-fhr4-w9xw |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-1395](https://cwe.mitre.org/data/definitions/1395.html) |
| Published | 2026-10-22T15:52:53Z |
| Modified | 2026-10-22T15:52:53Z |
| Reviewed by GitHub | 2026-10-22T15:52:53Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | next | introduced 10.0.0, fixed 15.5.28 | \<= 15.5.27 |
| npm | next | introduced 16.0.0, fixed 16.4.1 | \<= 16.4.0 |

## Details

#### Impact

A memory-related vulnerability has been discovered in an upstream library used for Image Optimization can lead to possible remote code execution (RCE) when Next.js runs on glibc-based Linux.

#### Workaround

Ensure the version of `sharp` used by Next.js is greater than or equal to `0.35.5`. Fresh installs automatically get a fixed version of `sharp`.
Upgrading Next.js to the patched versions will ensure package managers automatically provide a fixed version of `sharp` to Next.js.

## References

- WEB: <https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96889>
- WEB: <https://github.com/vercel/next.js/commit/5e3b687b5edb868b064bdc058d768a7021e7f6ad>
- WEB: <https://github.com/vercel/next.js/commit/9571ec899f063df6533351bec390ccb2cc0af6a3>
- PACKAGE: <https://github.com/vercel/next.js>
- WEB: <https://github.com/vercel/next.js/releases/tag/v15.5.28>
- WEB: <https://github.com/vercel/next.js/releases/tag/v16.4.1>

## Additional data

- **aliases**: (none)
