---
id: "ghsa-package-crates-io-tokio"
title: "tokio"
aliases:
  - "crates.io/tokio"
  - "tokio (crates.io)"
  - "pkg:cargo/tokio"
ghsaPackage:
  ecosystem: "crates.io"
  name: "tokio"
  advisories: 16
  moderate: 8
  low: 6
  high: 2
  latest: "2026-10-23"
---

# tokio

Security advisories reviewed by GitHub for the crates.io package tokio: 16 advisories (2 high, 8 moderate, 6 low), most recently published 2026-10-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=tokio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5wjr-9356-4wc8](https://github.com/advisories/GHSA-5wjr-9356-4wc8) (CVE-2026-115567) | MODERATE | Tokio: Race condition in \`tokio:\:time:\:Interval\` | introduced 1.54.0, fixed 1.54.1; versions 1.54.0 | 1.54.1 | 2026-10-23 |
| [GHSA-rr8g-9fpq-6wmg](https://github.com/advisories/GHSA-rr8g-9fpq-6wmg) | LOW | Tokio broadcast channel calls clone in parallel, but does not require \`Sync\` | introduced 1.44.0, fixed 1.44.2 | 1.44.2 | 2025-04-07 |
| [GHSA-rr8g-9fpq-6wmg](https://github.com/advisories/GHSA-rr8g-9fpq-6wmg) | LOW | Tokio broadcast channel calls clone in parallel, but does not require \`Sync\` | introduced 0.2.5, fixed 1.38.2 | 1.38.2 | 2025-04-07 |
| [GHSA-rr8g-9fpq-6wmg](https://github.com/advisories/GHSA-rr8g-9fpq-6wmg) | LOW | Tokio broadcast channel calls clone in parallel, but does not require \`Sync\` | introduced 1.39.0, fixed 1.43.1 | 1.43.1 | 2025-04-07 |
| [GHSA-4q83-7cq4-p6wg](https://github.com/advisories/GHSA-4q83-7cq4-p6wg) | LOW | \`tokio:\:io:\:ReadHalf\<T\>:\:unsplit\` is Unsound | introduced 1.21.0, fixed 1.24.2 | 1.24.2 | 2023-02-04 |
| [GHSA-4q83-7cq4-p6wg](https://github.com/advisories/GHSA-4q83-7cq4-p6wg) | LOW | \`tokio:\:io:\:ReadHalf\<T\>:\:unsplit\` is Unsound | introduced 1.19.0, fixed 1.20.4 | 1.20.4 | 2023-02-04 |
| [GHSA-4q83-7cq4-p6wg](https://github.com/advisories/GHSA-4q83-7cq4-p6wg) | LOW | \`tokio:\:io:\:ReadHalf\<T\>:\:unsplit\` is Unsound | introduced 0.2.0, fixed 1.18.5 | 1.18.5 | 2023-02-04 |
| [GHSA-7rrj-xr53-82p7](https://github.com/advisories/GHSA-7rrj-xr53-82p7) (CVE-2023-22466) | MODERATE | Tokio reject_remote_clients configuration may get dropped when creating a Windows named pipe | introduced 1.7.0, fixed 1.18.4 | 1.18.4 | 2023-01-06 |
| [GHSA-7rrj-xr53-82p7](https://github.com/advisories/GHSA-7rrj-xr53-82p7) (CVE-2023-22466) | MODERATE | Tokio reject_remote_clients configuration may get dropped when creating a Windows named pipe | introduced 1.19.0, fixed 1.20.3 | 1.20.3 | 2023-01-06 |
| [GHSA-7rrj-xr53-82p7](https://github.com/advisories/GHSA-7rrj-xr53-82p7) (CVE-2023-22466) | MODERATE | Tokio reject_remote_clients configuration may get dropped when creating a Windows named pipe | introduced 1.21.0, fixed 1.23.1 | 1.23.1 | 2023-01-06 |
| [GHSA-fg7r-2g4j-5cgr](https://github.com/advisories/GHSA-fg7r-2g4j-5cgr) (CVE-2021-45710) | HIGH | Race Condition in tokio | introduced 0.1.14, fixed 1.8.4 | 1.8.4 | 2022-01-06 |
| [GHSA-fg7r-2g4j-5cgr](https://github.com/advisories/GHSA-fg7r-2g4j-5cgr) (CVE-2021-45710) | HIGH | Race Condition in tokio | introduced 1.9.0, fixed 1.13.1 | 1.13.1 | 2022-01-06 |
| [GHSA-2grh-hm3w-w7hv](https://github.com/advisories/GHSA-2grh-hm3w-w7hv) (CVE-2021-38191) | MODERATE | Race condition in tokio | introduced 1.8.0, fixed 1.8.1 | 1.8.1 | 2021-08-25 |
| [GHSA-2grh-hm3w-w7hv](https://github.com/advisories/GHSA-2grh-hm3w-w7hv) (CVE-2021-38191) | MODERATE | Race condition in tokio | introduced 1.7.0, fixed 1.7.2 | 1.7.2 | 2021-08-25 |
| [GHSA-2grh-hm3w-w7hv](https://github.com/advisories/GHSA-2grh-hm3w-w7hv) (CVE-2021-38191) | MODERATE | Race condition in tokio | introduced 1.6.0, fixed 1.6.3 | 1.6.3 | 2021-08-25 |
| [GHSA-2grh-hm3w-w7hv](https://github.com/advisories/GHSA-2grh-hm3w-w7hv) (CVE-2021-38191) | MODERATE | Race condition in tokio | introduced 0.3.0, fixed 1.5.1 | 1.5.1 | 2021-08-25 |
