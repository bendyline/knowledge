---
id: "ghsa-package-go-github.com-nezhahq-nezha"
title: "github.com/nezhahq/nezha"
aliases:
  - "Go/github.com/nezhahq/nezha"
  - "github.com/nezhahq/nezha (Go)"
  - "pkg:golang/github.com/nezhahq/nezha"
  - "nezha"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/nezhahq/nezha"
  advisories: 19
  moderate: 10
  low: 1
  critical: 4
  high: 4
  latest: "2026-10-15"
---

# github.com/nezhahq/nezha

Security advisories reviewed by GitHub for the Go package github.com/nezhahq/nezha: 19 advisories (4 critical, 4 high, 10 moderate, 1 low), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fnezhahq%2Fnezha>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qjpp-gffx-2wm9](https://github.com/advisories/GHSA-qjpp-gffx-2wm9) (CVE-2026-100394) | MODERATE | Nezha Monitoring: Whole-instance DoS in Nezha dashboard: a member can crash the process for every tenant | introduced 0.0.0-20260628010923-fd31e5f1b0f8, fixed 0.0.0-20260721131105-c893aa57867d | 0.0.0-20260721131105-c893aa57867d | 2026-10-15 |
| [GHSA-rf68-8gjr-36q7](https://github.com/advisories/GHSA-rf68-8gjr-36q7) | LOW | Nezha: OAuth2 redirect_uri Host header injection regression when dashboard_host is empty | versions 2.2.3 |  | 2026-09-15 |
| [GHSA-ww5p-j6cj-6mqq](https://github.com/advisories/GHSA-ww5p-j6cj-6mqq) | MODERATE | Nezha Dashboard: DDNS and Notification credential exposure via unredacted list API | introduced 0, fixed 2.2.5 | 2.2.5 | 2026-06-26 |
| [GHSA-9rc6-8cjv-rcvx](https://github.com/advisories/GHSA-9rc6-8cjv-rcvx) (CVE-2026-53523) | MODERATE | Nezha Monitoring: OAuth2 Redirect URL — Host Header Injection | introduced 1.0.0, fixed 2.2.0 | 2.2.0 | 2026-06-26 |
| [GHSA-jg62-j5h6-8mpq](https://github.com/advisories/GHSA-jg62-j5h6-8mpq) (CVE-2026-53522) | MODERATE | Nezha Monitoring: Unbounded WebSocket Streams — Resource Exhaustion DoS | introduced 1.0.0, fixed 2.2.0 | 2.2.0 | 2026-06-26 |
| [GHSA-5c25-7vpj-9mqh](https://github.com/advisories/GHSA-5c25-7vpj-9mqh) (CVE-2026-53519) | CRITICAL | Nezha Monitoring: Pre-auth path traversal via /dashboard.. prefix confusion leaks jwt_secret_key | introduced 0, fixed 2.0.13 | 2.0.13 | 2026-06-26 |
| [GHSA-39g2-8x68-pmx8](https://github.com/advisories/GHSA-39g2-8x68-pmx8) (CVE-2026-53521) | MODERATE | Nezha Monitoring: Stored future DDNS profile ID allows unauthorized use of another user's DDNS profile context | introduced 2.0.14, fixed 2.1.0 | 2.1.0 | 2026-06-26 |
| [GHSA-x6fg-52vr-hj4w](https://github.com/advisories/GHSA-x6fg-52vr-hj4w) (CVE-2026-53520) | MODERATE | Nezha Monitoring: Authenticated users can claim the dashboard Host through NAT and preempt all dashboard routing | introduced 2.0.14, fixed 2.1.0 | 2.1.0 | 2026-06-26 |
| [GHSA-q6xx-5vr8-p898](https://github.com/advisories/GHSA-q6xx-5vr8-p898) | CRITICAL | Nezha vulnerable to cross-tenant terminal/file-manager session hijack via WebSocket stream UUID without ownership check | introduced 1.14.13, last_affected 1.14.14 |  | 2026-06-26 |
| [GHSA-q6xx-5vr8-p898](https://github.com/advisories/GHSA-q6xx-5vr8-p898) | CRITICAL | Nezha vulnerable to cross-tenant terminal/file-manager session hijack via WebSocket stream UUID without ownership check | introduced 2.0.0, fixed 2.0.10 | 2.0.10 | 2026-06-26 |
| [GHSA-vrmh-5mmx-hjwx](https://github.com/advisories/GHSA-vrmh-5mmx-hjwx) (CVE-2026-49397) | MODERATE | Nezha's private services (\`EnableShowInService: false\`) are enumerable via per-server endpoints, leaking name and timing data | introduced 2.0.0, fixed 2.0.14 | 2.0.14 | 2026-06-10 |
| [GHSA-8qhj-4f8c-j8qg](https://github.com/advisories/GHSA-8qhj-4f8c-j8qg) (CVE-2026-49396) | HIGH | Nezha has cross-site GET request that can trigger stored cron commands on a victim's agents | introduced 1.0.0, fixed 2.0.14 | 2.0.14 | 2026-06-10 |
| [GHSA-4g6j-g789-rghm](https://github.com/advisories/GHSA-4g6j-g789-rghm) (CVE-2026-48119) | HIGH | Nezha's authenticated agents can forge service-monitor results for other users' services | introduced 0.20.0, fixed 1.14.15-0.20260521020202-02129f16fb15 | 1.14.15-0.20260521020202-02129f16fb15 | 2026-06-01 |
| [GHSA-4g6j-g789-rghm](https://github.com/advisories/GHSA-4g6j-g789-rghm) (CVE-2026-48119) | HIGH | Nezha's authenticated agents can forge service-monitor results for other users' services | introduced 2.0.0, fixed 2.0.12 | 2.0.12 | 2026-06-01 |
| [GHSA-6x26-5727-rrm9](https://github.com/advisories/GHSA-6x26-5727-rrm9) (CVE-2026-47268) | MODERATE | Nezha's authenticated DDNS webhook configuration allows blind SSRF from the dashboard host | introduced 0.20.0, fixed 2.0.10 | 2.0.10 | 2026-05-29 |
| [GHSA-hvv7-hfrh-7gxj](https://github.com/advisories/GHSA-hvv7-hfrh-7gxj) (CVE-2026-47124) | MODERATE | Nezha Monitoring: Nezha WebSocket server stream discloses cross-tenant server telemetry to authenticated members | introduced 1.4.0, fixed 1.14.15-0.20260517034128-05e5da253519 | 1.14.15-0.20260517034128-05e5da253519 | 2026-05-23 |
| [GHSA-99gv-2m7h-3hh9](https://github.com/advisories/GHSA-99gv-2m7h-3hh9) (CVE-2026-46716) | CRITICAL | Nezha Monitoring: RoleMember can run shell on every server (cross-tenant RCE) via POST /api/v1/cron | introduced 1.4.0, fixed 1.14.15-0.20260517022419-d7526351cf97 | 1.14.15-0.20260517022419-d7526351cf97 | 2026-05-23 |
| [GHSA-rxf6-wjh4-jfj6](https://github.com/advisories/GHSA-rxf6-wjh4-jfj6) (CVE-2026-47120) | MODERATE | Nezha Monitoring: RoleMember can fire other users' cron tasks via AlertRule.FailTriggerTasks (no ownership check) | introduced 1.4.0, fixed 1.14.15-0.20260517022419-d7526351cf97 | 1.14.15-0.20260517022419-d7526351cf97 | 2026-05-23 |
| [GHSA-w4g9-mxgg-j532](https://github.com/advisories/GHSA-w4g9-mxgg-j532) (CVE-2026-46717) | HIGH | Nezha Monitoring: RoleMember-reachable SSRF with full response-body reflection via POST /api/v1/notification | introduced 1.4.0, fixed 1.14.15-0.20260517022419-d06d539d34c1 | 1.14.15-0.20260517022419-d06d539d34c1 | 2026-05-23 |
