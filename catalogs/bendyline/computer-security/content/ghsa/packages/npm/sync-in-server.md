---
id: "ghsa-package-npm-sync-in-server"
title: "@sync-in/server"
aliases:
  - "npm/@sync-in/server"
  - "@sync-in/server (npm)"
  - "pkg:npm/@sync-in/server"
ghsaPackage:
  ecosystem: "npm"
  name: "@sync-in/server"
  advisories: 7
  moderate: 5
  high: 2
  latest: "2026-09-22"
---

# @sync-in/server

Security advisories reviewed by GitHub for the npm package @sync-in/server: 7 advisories (2 high, 5 moderate), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40sync-in%2Fserver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-29hq-23m2-2j47](https://github.com/advisories/GHSA-29hq-23m2-2j47) (CVE-2026-58272) | MODERATE | Sync-in Server has Username/Login Enumeration via Timing Side-Channel on POST /api/auth/login (incomplete fix of the prior timing-attack advisory) | introduced 0, fixed 2.4.1 | 2.4.1 | 2026-09-22 |
| [GHSA-jx63-h26r-8cph](https://github.com/advisories/GHSA-jx63-h26r-8cph) (CVE-2026-58270) | MODERATE | Sync-in Server has a ReDoS via Unsanitized Regex in Sync Diff \`pathFilters\` | introduced 0, fixed 2.4.0 | 2.4.0 | 2026-09-22 |
| [GHSA-92cr-jxw4-5wjg](https://github.com/advisories/GHSA-92cr-jxw4-5wjg) (CVE-2026-58269) | HIGH | Sync-in Server has a complete 2FA Bypass via \`POST /api/auth/token\` | introduced 0, fixed 2.4.0 | 2.4.0 | 2026-09-22 |
| [GHSA-274f-6w77-8qm9](https://github.com/advisories/GHSA-274f-6w77-8qm9) (CVE-2026-58271) | MODERATE | @sync-in/server vulnerable to TOTP Brute-Force via \`POST /api/app/sync/register\` | introduced 0, fixed 2.4.0 | 2.4.0 | 2026-09-22 |
| [GHSA-q4x5-8cj6-52wg](https://github.com/advisories/GHSA-q4x5-8cj6-52wg) (CVE-2026-47684) | HIGH | Sync-in Server: SSRF protection bypass via IPv4-mapped IPv6 addresses in regExpPrivateIP | introduced 0, fixed 2.3.0 | 2.3.0 | 2026-06-05 |
| [GHSA-43fj-qp3h-hrh5](https://github.com/advisories/GHSA-43fj-qp3h-hrh5) (CVE-2026-41161) | MODERATE | Sync-in Server has Username Enumeration via Timing Attack | introduced 0, fixed 2.2.0 | 2.2.0 | 2026-04-15 |
| [GHSA-9jmq-xgjm-p8c2](https://github.com/advisories/GHSA-9jmq-xgjm-p8c2) (CVE-2025-67438) | MODERATE | Sync-in Server has a stored cross-site scripting (XSS) vulnerability | introduced 0, fixed 1.9.3 | 1.9.3 | 2026-02-20 |
