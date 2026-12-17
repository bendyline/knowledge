---
id: "ghsa-package-go-github.com-go-gitea-gitea"
title: "github.com/go-gitea/gitea"
aliases:
  - "Go/github.com/go-gitea/gitea"
  - "github.com/go-gitea/gitea (Go)"
  - "pkg:golang/github.com/go-gitea/gitea"
  - "gitea"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/go-gitea/gitea"
  advisories: 20
  moderate: 10
  low: 2
  critical: 3
  high: 5
  latest: "2026-06-17"
---

# github.com/go-gitea/gitea

Security advisories reviewed by GitHub for the Go package github.com/go-gitea/gitea: 20 advisories (3 critical, 5 high, 10 moderate, 2 low), most recently published 2026-06-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgo-gitea%2Fgitea>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j5r2-4c8j-xc3m](https://github.com/advisories/GHSA-j5r2-4c8j-xc3m) (CVE-2026-25779) | MODERATE | Gitea: Open Redirect via redirect_to | introduced 0, fixed 1.26.0 | 1.26.0 | 2026-06-17 |
| [GHSA-4xx9-vc8v-87hv](https://github.com/advisories/GHSA-4xx9-vc8v-87hv) (CVE-2026-20912) | MODERATE | Gitea does not properly validate repository ownership when linking attachments to releases | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-qqgv-v353-cv8p](https://github.com/advisories/GHSA-qqgv-v353-cv8p) (CVE-2026-20904) | MODERATE | Gitea does not properly validate ownership when toggling OpenID URI visibility | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-2vgv-hgv4-22mh](https://github.com/advisories/GHSA-2vgv-hgv4-22mh) (CVE-2026-20800) | LOW | Gitea improperly exposes issue and pull request titles | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-393c-qgvj-3xph](https://github.com/advisories/GHSA-393c-qgvj-3xph) (CVE-2026-20897) | MODERATE | Gitea does not properly validate repository ownership when deleting Git LFS locks | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-9cgq-wp42-4rpq](https://github.com/advisories/GHSA-9cgq-wp42-4rpq) (CVE-2026-20888) | MODERATE | Gitea does not properly verify authorization when canceling scheduled auto-merges via the web interface | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-j8xr-c56q-m8jj](https://github.com/advisories/GHSA-j8xr-c56q-m8jj) (CVE-2026-20883) | LOW | Gitea improperly exposes issue titles and repository names through previously started stopwatches | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-rw22-5hhq-pfpf](https://github.com/advisories/GHSA-rw22-5hhq-pfpf) (CVE-2026-20750) | MODERATE | Gitea does not properly validate project ownership in organization project operations | introduced 0, fixed 1.25.4 | 1.25.4 | 2026-01-23 |
| [GHSA-r7h7-chh4-5rvm](https://github.com/advisories/GHSA-r7h7-chh4-5rvm) (CVE-2020-28991) | CRITICAL | Improper Access Control in Gitea | introduced 0.9.99, fixed 1.12.6 | 1.12.6 | 2024-04-24 |
| [GHSA-9f8c-pfvv-p4gm](https://github.com/advisories/GHSA-9f8c-pfvv-p4gm) (CVE-2021-3382) | HIGH | Buffer Overflow in gitea | introduced 1.9.0, fixed 1.13.2 | 1.13.2 | 2024-04-24 |
| [GHSA-w8xw-7crf-h23x](https://github.com/advisories/GHSA-w8xw-7crf-h23x) (CVE-2022-42968) | CRITICAL | Gitea vulnerable to Argument Injection | introduced 0, fixed 1.17.3 | 1.17.3 | 2022-10-16 |
| [GHSA-f5fj-7265-jxhj](https://github.com/advisories/GHSA-f5fj-7265-jxhj) (CVE-2018-1000803) | MODERATE | Gitea Exposes Private Email Addresses | introduced 0, fixed 1.5.1 | 1.5.1 | 2022-02-15 |
| [GHSA-hpmr-prr2-cqc4](https://github.com/advisories/GHSA-hpmr-prr2-cqc4) (CVE-2019-11229) | HIGH | Gitea Remote Code Execution | introduced 0, fixed 1.7.6 | 1.7.6 | 2022-02-15 |
| [GHSA-q47x-6mqq-4w92](https://github.com/advisories/GHSA-q47x-6mqq-4w92) (CVE-2019-11228) | HIGH | Gitea Improper Input Validation | introduced 0, fixed 1.7.6 | 1.7.6 | 2022-02-15 |
| [GHSA-g2qx-6ghw-67hm](https://github.com/advisories/GHSA-g2qx-6ghw-67hm) (CVE-2020-13246) | HIGH | Denial of Service in Gitea | introduced 0, fixed 1.12.0 | 1.12.0 | 2022-02-15 |
| [GHSA-r3gq-wxqf-q4gh](https://github.com/advisories/GHSA-r3gq-wxqf-q4gh) (CVE-2021-45329) | MODERATE | Cross-site Scripting in Gitea | introduced 0, fixed 1.5.1 | 1.5.1 | 2022-02-10 |
| [GHSA-4wp3-8q92-mh8w](https://github.com/advisories/GHSA-4wp3-8q92-mh8w) (CVE-2021-45326) | HIGH | Cross Site Request Forgery in Gitea | introduced 0, fixed 1.5.2 | 1.5.2 | 2022-02-09 |
| [GHSA-8h8p-x289-vvqr](https://github.com/advisories/GHSA-8h8p-x289-vvqr) (CVE-2021-45325) | MODERATE | Gitea displaying raw OpenID error in UI | introduced 0, fixed 1.7.0 | 1.7.0 | 2022-02-09 |
| [GHSA-jrpg-35hw-m4p9](https://github.com/advisories/GHSA-jrpg-35hw-m4p9) (CVE-2021-45327) | CRITICAL | Capture-replay in Gitea | introduced 0, fixed 1.11.2 | 1.11.2 | 2022-02-09 |
| [GHSA-36h2-95gj-w488](https://github.com/advisories/GHSA-36h2-95gj-w488) (CVE-2021-45328) | MODERATE | Open redirect in Gitea | introduced 0, fixed 1.4.3 | 1.4.3 | 2022-02-09 |
