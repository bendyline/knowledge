---
id: "ghsa-package-go-github.com-amir20-dozzle"
title: "github.com/amir20/dozzle"
aliases:
  - "Go/github.com/amir20/dozzle"
  - "github.com/amir20/dozzle (Go)"
  - "pkg:golang/github.com/amir20/dozzle"
  - "dozzle"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/amir20/dozzle"
  advisories: 6
  moderate: 1
  low: 2
  high: 3
  latest: "2026-09-24"
---

# github.com/amir20/dozzle

Security advisories reviewed by GitHub for the Go package github.com/amir20/dozzle: 6 advisories (3 high, 1 moderate, 2 low), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Famir20%2Fdozzle>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xcw9-qmmf-vqxj](https://github.com/advisories/GHSA-xcw9-qmmf-vqxj) (CVE-2026-62286) | MODERATE | Dozzle label filters do not restrict container event and statistics streams | introduced 0, fixed 1.29.1-0.20260622172006-19c01e0fb491 | 1.29.1-0.20260622172006-19c01e0fb491 | 2026-09-24 |
| [GHSA-p2w3-6x73-2f6x](https://github.com/advisories/GHSA-p2w3-6x73-2f6x) (CVE-2026-73087) | LOW | Dozzle: SSRF guard bypass via IPv6 transition addresses (6to4/NAT64/Teredo) in webhook notification dispatcher | introduced 0, fixed 1.29.1-0.20260804193351-8cf7ccd5ee04 | 1.29.1-0.20260804193351-8cf7ccd5ee04 | 2026-09-08 |
| [GHSA-3v9w-6365-9w54](https://github.com/advisories/GHSA-3v9w-6365-9w54) (CVE-2026-45298) | HIGH | Dozzle: Pre-auth SSRF with response-body reflection via POST /api/notifications/test-webhook (default no-auth deploy) | introduced 0, last_affected 8.14.12 |  | 2026-05-18 |
| [GHSA-j643-x8pv-8m67](https://github.com/advisories/GHSA-j643-x8pv-8m67) (CVE-2026-44985) | HIGH | Dozzle's Cross-Site WebSocket Hijacking (CSWSH) on exec/attach endpointsbypasses authentication | introduced 0, last_affected 10.5.1 |  | 2026-05-11 |
| [GHSA-m855-r557-5rc5](https://github.com/advisories/GHSA-m855-r557-5rc5) (CVE-2026-24740) | HIGH | Dozzle Agent Label-Based Access Control Bypass Allows Unauthorized Container Shell Access | introduced 0, fixed 1.29.1-0.20260125230338-620e59aa2463 | 1.29.1-0.20260125230338-620e59aa2463 | 2026-01-27 |
| [GHSA-w7qr-q9fh-fj35](https://github.com/advisories/GHSA-w7qr-q9fh-fj35) (CVE-2024-47182) | LOW | Dozzle uses unsafe hash for passwords | introduced 0, fixed 8.5.3 | 8.5.3 | 2024-10-09 |
