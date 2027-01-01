---
id: "ghsa-package-npm-adm-zip"
title: "adm-zip"
aliases:
  - "npm/adm-zip"
  - "adm-zip (npm)"
  - "pkg:npm/adm-zip"
ghsaPackage:
  ecosystem: "npm"
  name: "adm-zip"
  advisories: 9
  moderate: 4
  high: 5
  latest: "2026-09-29"
---

# adm-zip

Security advisories reviewed by GitHub for the npm package adm-zip: 9 advisories (5 high, 4 moderate), most recently published 2026-09-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=adm-zip>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p634-w6r4-rjp2](https://github.com/advisories/GHSA-p634-w6r4-rjp2) | MODERATE | adm-zip: Duplicate ZIP entry names: getEntry() and extractAllTo() resolve to different content | introduced 0, fixed 0.6.1 | 0.6.1 | 2026-09-29 |
| [GHSA-c6fg-446q-cg94](https://github.com/advisories/GHSA-c6fg-446q-cg94) | MODERATE | adm-zip: getDataAsync() bypasses the maxOutputLength size guard enforced by the synchronous getData() path | introduced 0, fixed 0.6.1 | 0.6.1 | 2026-09-29 |
| [GHSA-8238-w5pm-2374](https://github.com/advisories/GHSA-8238-w5pm-2374) | HIGH | adm-zip: Unhandled error event in async DEFLATE decompression crashes Node.js process (DoS) | introduced 0, fixed 0.6.1 | 0.6.1 | 2026-09-29 |
| [GHSA-rcw4-f5rp-g42v](https://github.com/advisories/GHSA-rcw4-f5rp-g42v) | HIGH | adm-zip: Decompression-bomb protection (fix for CVE-2026-39244) can be bypassed by declaring uncompressed size as 0 | introduced 0, fixed 0.6.1 | 0.6.1 | 2026-09-29 |
| [GHSA-j5f4-cc29-5x44](https://github.com/advisories/GHSA-j5f4-cc29-5x44) (CVE-2026-102282) | HIGH | adm-zip extraction preserves SUID/SGID bits from untrusted ZIPs -\> local privilege escalation | introduced 0, fixed 0.6.1 | 0.6.1 | 2026-09-29 |
| [GHSA-7q85-xj36-vmfc](https://github.com/advisories/GHSA-7q85-xj36-vmfc) (CVE-2026-77301) | HIGH | adm-zip: Uncontrolled memory allocation via the declared uncompressed size (DoS) | introduced 0, fixed 0.6.1 | 0.6.1 | 2026-09-18 |
| [GHSA-vwc7-r8mq-g2x9](https://github.com/advisories/GHSA-vwc7-r8mq-g2x9) (CVE-2026-76845) | MODERATE | adm-zip extraction follows destination symlinks, allowing arbitrary file overwrite | introduced 0.5.9, last_affected 0.6.0 |  | 2026-08-24 |
| [GHSA-xcpc-8h2w-3j85](https://github.com/advisories/GHSA-xcpc-8h2w-3j85) (CVE-2026-39244) | HIGH | adm-zip: Crafted ZIP file triggers 4GB memory allocation | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-07-10 |
| [GHSA-3v6h-hqm4-2rg6](https://github.com/advisories/GHSA-3v6h-hqm4-2rg6) (CVE-2018-1002204) | MODERATE | Arbitrary File Write in adm-zip | introduced 0, fixed 0.4.11 | 0.4.11 | 2018-07-27 |
