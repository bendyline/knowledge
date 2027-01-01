---
id: "ghsa-r36q-8586-9vhq"
title: "GHSA-r36q-8586-9vhq: Duplicate Advisory: cron-parser: Unbounded cron field expansion causes heap exhaustion (DoS) in `CronExpressionParser.parse()`"
aliases:
  - "GHSA-r36q-8586-9vhq"
order: 79738874
ghsa:
  id: "GHSA-r36q-8586-9vhq"
  severity: "HIGH"
  published: "2026-11-25T21:30:37Z"
  modified: "2026-12-21T22:41:16Z"
  withdrawn: "2026-12-21T22:41:15Z"
  ecosystems:
    - "npm"
  packages:
    - "cron-parser"
  cwes:
    - "CWE-770"
---

# GHSA-r36q-8586-9vhq: Duplicate Advisory: cron-parser: Unbounded cron field expansion causes heap exhaustion (DoS) in \`CronExpressionParser.parse()\`

> This advisory was withdrawn on 2026-12-21T22:41:15Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-r36q-8586-9vhq |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-11-25T21:30:37Z |
| Modified | 2026-12-21T22:41:16Z |
| Withdrawn | 2026-12-21T22:41:15Z |
| Reviewed by GitHub | 2026-12-21T22:41:15Z |
| Published by NVD | 2026-11-25T20:18:39Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | cron-parser | introduced 0 | \< 5.10.1 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-r9w7-75q6-r884. This link is maintained to preserve external references.

#### Original Description
Cron-parser through 5.10.0 contains an unbounded memory allocation vulnerability in CronExpressionParser.parse() that allows unauthenticated attackers to exhaust memory by supplying oversized cron fields. Attackers can submit a roughly 1.6 MB expression of repeated wildcard tokens that expand into huge arrays, exhausting the V8 heap and crashing the Node.js process.

## References

- WEB: <https://github.com/harrisiirak/cron-parser/security/advisories/GHSA-r9w7-75q6-r884>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-137058>
- WEB: <https://github.com/harrisiirak/cron-parser/pull/450>
- WEB: <https://github.com/harrisiirak/cron-parser/commit/95bac55c58b88d1b40b25ce637d983fb59645a14>
- WEB: <https://github.com/harrisiirak/cron-parser/blob/v5.10.0/src/CronExpressionParser.ts#L399-L428>
- WEB: <https://github.com/harrisiirak/cron-parser/releases/tag/v5.10.1>
- WEB: <https://www.vulncheck.com/advisories/cron-parser-through-5.10.0-unbounded-memory-allocation-via-cronexpressionparser-parse>

## Additional data

- **aliases**: (none)
