---
id: "ghsa-p3m5-59mp-jv5r"
title: "GHSA-p3m5-59mp-jv5r: Next.js: Denial of Service in App Router using Server Actions"
aliases:
  - "GHSA-p3m5-59mp-jv5r"
  - "CVE-2026-94482"
order: 79738977
ghsa:
  id: "GHSA-p3m5-59mp-jv5r"
  severity: "HIGH"
  published: "2026-10-22T15:50:34Z"
  modified: "2026-10-22T15:50:34Z"
  ecosystems:
    - "npm"
  packages:
    - "next"
  cwes:
    - "CWE-770"
---

# GHSA-p3m5-59mp-jv5r: Next.js: Denial of Service in App Router using Server Actions

| Field | Value |
| --- | --- |
| Advisory | GHSA-p3m5-59mp-jv5r |
| Aliases | CVE-2026-94482 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-22T15:50:34Z |
| Modified | 2026-10-22T15:50:34Z |
| Reviewed by GitHub | 2026-10-22T15:50:34Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | next | introduced 13.0.0, fixed 15.5.28 | \<= 15.5.27 |
| npm | next | introduced 16.0.0, fixed 16.4.1 | \<= 16.4.0 |

## Details

#### Impact

Crafted requests targeting Next.js applications using App Router with at least one Server Action can lead to excessive CPU usage blocking processing of further requests in the same process.

#### Workarounds

No workaround exists besides upgrading. Applications using Pages Router or not using Server Actions are not vulnerable.

## References

- WEB: <https://github.com/vercel/next.js/security/advisories/GHSA-p3m5-59mp-jv5r>
- PACKAGE: <https://github.com/vercel/next.js>
- WEB: <https://github.com/vercel/next.js/releases/tag/v15.5.28>
- WEB: <https://github.com/vercel/next.js/releases/tag/v16.4.1>
