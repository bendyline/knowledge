---
id: "ghsa-package-npm-astrojs-node"
title: "@astrojs/node"
aliases:
  - "npm/@astrojs/node"
  - "@astrojs/node (npm)"
  - "pkg:npm/@astrojs/node"
ghsaPackage:
  ecosystem: "npm"
  name: "@astrojs/node"
  advisories: 10
  moderate: 8
  high: 1
  low: 1
  latest: "2026-11-13"
---

# @astrojs/node

Security advisories reviewed by GitHub for the npm package @astrojs/node: 10 advisories (1 high, 8 moderate, 1 low), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40astrojs%2Fnode>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r3h5-4585-7x3w](https://github.com/advisories/GHSA-r3h5-4585-7x3w) (CVE-2026-126364) | MODERATE | Astro: Image endpoint in @astrojs/node can read files from a case-variant sibling of the output directory on case-sensitive filesystems | introduced 0, last_affected 11.1.11 |  | 2026-11-13 |
| [GHSA-qh8j-hqjv-7m4x](https://github.com/advisories/GHSA-qh8j-hqjv-7m4x) (CVE-2026-102984) | HIGH | Astro: Malformed port in the Host header can crash the Node adapter | introduced 0, fixed 11.1.3 | 11.1.3 | 2026-09-30 |
| [GHSA-r557-wffq-wvrc](https://github.com/advisories/GHSA-r557-wffq-wvrc) (CVE-2026-59730) | LOW | @astrojs/node: Backslash-prefixed paths not recognized as internal by trailing-slash redirect | introduced 8.1.0, fixed 11.0.2 | 11.0.2 | 2026-07-20 |
| [GHSA-c57f-mm3j-27q9](https://github.com/advisories/GHSA-c57f-mm3j-27q9) (CVE-2026-41322) | MODERATE | Astro: Cache Poisoning due to incorrect error handling when if-match header is malformed | introduced 0, fixed 10.0.5 | 10.0.5 | 2026-04-23 |
| [GHSA-3rmj-9m5h-8fpv](https://github.com/advisories/GHSA-3rmj-9m5h-8fpv) (CVE-2026-29772) | MODERATE | Astro: Memory exhaustion DoS due to missing request body size limit in Server Islands | introduced 0, fixed 10.0.0 | 10.0.0 | 2026-03-24 |
| [GHSA-jm64-8m5q-4qh8](https://github.com/advisories/GHSA-jm64-8m5q-4qh8) (CVE-2026-27729) | MODERATE | Astro has memory exhaustion DoS due to missing request body size limit in Server Actions | introduced 9.0.0, fixed 9.5.4 | 9.5.4 | 2026-02-25 |
| [GHSA-cj9f-h6r6-4cx2](https://github.com/advisories/GHSA-cj9f-h6r6-4cx2) (CVE-2026-27829) | MODERATE | Astro is vulnerable to SSRF due to missing allowlist enforcement in remote image inferSize | introduced 9.0.0, fixed 9.5.4 | 9.5.4 | 2026-02-25 |
| [GHSA-qq67-mvv5-fw3g](https://github.com/advisories/GHSA-qq67-mvv5-fw3g) (CVE-2026-25545) | MODERATE | Astro has Full-Read SSRF in error rendering via Host: header injection | introduced 0, fixed 9.5.4 | 9.5.4 | 2026-02-23 |
| [GHSA-xf8x-j4p2-f749](https://github.com/advisories/GHSA-xf8x-j4p2-f749) (CVE-2025-55303) | MODERATE | Astro allows unauthorized third-party images in \_image endpoint | introduced 0, fixed 9.1.1 | 9.1.1 | 2025-08-19 |
| [GHSA-9x9c-ghc5-jhw9](https://github.com/advisories/GHSA-9x9c-ghc5-jhw9) (CVE-2025-55207) | MODERATE | @astrojs/node's trailing slash handling causes open redirect issue | introduced 0, fixed 9.4.1 | 9.4.1 | 2025-08-15 |
