---
id: "ghsa-package-go-github.com-drakkan-sftpgo-v2"
title: "github.com/drakkan/sftpgo/v2"
aliases:
  - "Go/github.com/drakkan/sftpgo/v2"
  - "github.com/drakkan/sftpgo/v2 (Go)"
  - "pkg:golang/github.com/drakkan/sftpgo/v2"
  - "sftpgo"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/drakkan/sftpgo/v2"
  advisories: 12
  moderate: 9
  low: 1
  high: 2
  latest: "2026-10-15"
---

# github.com/drakkan/sftpgo/v2

Security advisories reviewed by GitHub for the Go package github.com/drakkan/sftpgo/v2: 12 advisories (2 high, 9 moderate, 1 low), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdrakkan%2Fsftpgo%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wwv9-g5x4-966q](https://github.com/advisories/GHSA-wwv9-g5x4-966q) (CVE-2026-103028) | MODERATE | SFTPGo source-side file-pattern filter bypass during copy operations | introduced 2.5.0, fixed 2.7.6 | 2.7.6 | 2026-10-15 |
| [GHSA-q7pc-356p-hggc](https://github.com/advisories/GHSA-q7pc-356p-hggc) (CVE-2026-77375) | MODERATE | SFTPGo: Denial of service via malformed SSH channel request | introduced 0, fixed 2.7.5 | 2.7.5 | 2026-10-15 |
| [GHSA-3vcg-pv95-pq54](https://github.com/advisories/GHSA-3vcg-pv95-pq54) (CVE-2026-49245) | LOW | SFTPGo has stored XSS via inline parameter on public shares and user file download | introduced 2.2.0, fixed 2.7.3 | 2.7.3 | 2026-07-02 |
| [GHSA-h64p-8h4r-6gfh](https://github.com/advisories/GHSA-h64p-8h4r-6gfh) (CVE-2026-49244) | MODERATE | SFTPGo has path confinement bypass in public browsable share partial ZIP download | introduced 2.2.0, fixed 2.7.3 | 2.7.3 | 2026-07-02 |
| [GHSA-m83q-5wr4-4gfp](https://github.com/advisories/GHSA-m83q-5wr4-4gfp) (CVE-2026-30915) | MODERATE | SFTPGo improperly sanitizes placeholders in group home directories/key prefixes | introduced 2.3.0, fixed 2.7.1 | 2.7.1 | 2026-03-13 |
| [GHSA-x8qh-7475-c5mp](https://github.com/advisories/GHSA-x8qh-7475-c5mp) (CVE-2026-30914) | MODERATE | SFTPGo Vulnerable to Path Traversal and Permission Bypass via Path Normalization Discrepancy | introduced 0, fixed 2.7.1 | 2.7.1 | 2026-03-13 |
| [GHSA-vj7w-3m8c-6vpx](https://github.com/advisories/GHSA-vj7w-3m8c-6vpx) (CVE-2025-24366) | HIGH | SFTPGo has insufficient sanitization of user provided rsync command | introduced 0.9.5, fixed 2.6.5 | 2.6.5 | 2025-02-07 |
| [GHSA-6943-qr24-82vx](https://github.com/advisories/GHSA-6943-qr24-82vx) (CVE-2024-52801) | MODERATE | sftpgo vulnerable to brute force takeover of OpenID Connect session cookies | introduced 2.3.0, fixed 2.6.4 | 2.6.4 | 2024-12-02 |
| [GHSA-49cc-xrjf-9qf7](https://github.com/advisories/GHSA-49cc-xrjf-9qf7) (CVE-2024-52309) | MODERATE | SFTPGo allows administrators to restrict command execution from the EventManager | introduced 2.4.0, fixed 2.6.3 | 2.6.3 | 2024-11-21 |
| [GHSA-x72p-g37q-4xr9](https://github.com/advisories/GHSA-x72p-g37q-4xr9) (CVE-2024-40430) (withdrawn) | MODERATE | Withdrawn: SFTPGo's JWT implmentation lacks certain security measures | introduced 0, last_affected 2.6.2 |  | 2024-07-22 |
| [GHSA-hw5f-6wvv-xcrh](https://github.com/advisories/GHSA-hw5f-6wvv-xcrh) (CVE-2024-37897) | MODERATE | SFTPGo has insufficient access control for password reset | introduced 2.2.0, fixed 2.6.1 | 2.6.1 | 2024-06-20 |
| [GHSA-54qx-8p8w-xhg8](https://github.com/advisories/GHSA-54qx-8p8w-xhg8) (CVE-2022-36071) | HIGH | SFTPGo vulnerable to recovery codes abuse | introduced 2.2.0, fixed 2.3.4 | 2.3.4 | 2022-09-16 |
