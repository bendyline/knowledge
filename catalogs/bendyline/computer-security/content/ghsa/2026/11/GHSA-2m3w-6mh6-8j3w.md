---
id: "ghsa-2m3w-6mh6-8j3w"
title: "GHSA-2m3w-6mh6-8j3w: PapaParse: quadratic-time quoted CSV parsing causes denial of service"
aliases:
  - "GHSA-2m3w-6mh6-8j3w"
  - "CVE-2026-127056"
order: 79738887
ghsa:
  id: "GHSA-2m3w-6mh6-8j3w"
  severity: "HIGH"
  published: "2026-11-12T15:31:55Z"
  modified: "2026-12-21T19:19:54Z"
  ecosystems:
    - "npm"
  packages:
    - "papaparse"
  cwes:
    - "CWE-407"
---

# GHSA-2m3w-6mh6-8j3w: PapaParse: quadratic-time quoted CSV parsing causes denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-2m3w-6mh6-8j3w |
| Aliases | CVE-2026-127056 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-12T15:31:55Z |
| Modified | 2026-12-21T19:19:54Z |
| Reviewed by GitHub | 2026-12-21T19:19:53Z |
| Published by NVD | 2026-11-12T13:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | papaparse | introduced 0, fixed 5.7.1 |  |

## Details

PapaParse before 5.7.1 contains an inefficient algorithmic complexity vulnerability that allows remote unauthenticated attackers to cause denial of service by submitting delimiter-free quoted CSV input to Papa.parse(). Attackers can supply a single-column quoted CSV with no delimiters, triggering repeated full-buffer indexOf scans per row that grow quadratically with input size, exhausting CPU and blocking the Node.js event loop or freezing a browser tab.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-127056>
- WEB: <https://github.com/mholt/PapaParse/commit/a50fe19aae08b966de444119333fe4a8b7aa6b2f>
- PACKAGE: <https://github.com/mholt/PapaParse>
- WEB: <https://www.vulncheck.com/advisories/papaparse-before-quadratic-time-parsing-dos-via-indexof-scan>
