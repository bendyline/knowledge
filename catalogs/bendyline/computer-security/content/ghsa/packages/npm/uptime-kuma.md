---
id: "ghsa-package-npm-uptime-kuma"
title: "uptime-kuma"
aliases:
  - "npm/uptime-kuma"
  - "uptime-kuma (npm)"
  - "pkg:npm/uptime-kuma"
ghsaPackage:
  ecosystem: "npm"
  name: "uptime-kuma"
  advisories: 14
  moderate: 11
  high: 2
  low: 1
  latest: "2026-03-12"
---

# uptime-kuma

Security advisories reviewed by GitHub for the npm package uptime-kuma: 14 advisories (2 high, 11 moderate, 1 low), most recently published 2026-03-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=uptime-kuma>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c7hf-c5p5-5g6h](https://github.com/advisories/GHSA-c7hf-c5p5-5g6h) (CVE-2026-32230) | MODERATE | Uptime Kuma is Missing Authorization Checks on Ping Badge Endpoint, Leaks Ping times of monitors without needing to be on a status page | introduced 2.0.0, fixed 2.2.0 | 2.2.0 | 2026-03-12 |
| [GHSA-vffh-c9pq-4crh](https://github.com/advisories/GHSA-vffh-c9pq-4crh) | MODERATE | Uptime Kuma Server-side Template Injection (SSTI) in Notification Templates Allows Arbitrary File Read | versions 2.0.0-dev.0 |  | 2025-10-20 |
| [GHSA-hx7h-9vf7-5xhg](https://github.com/advisories/GHSA-hx7h-9vf7-5xhg) (CVE-2025-26042) | MODERATE | Uptime Kuma's Regular Expression in pushdeeer and whapi file Leads to ReDoS Vulnerability Due to Catastrophic Backtracking | introduced 1.15.0, last_affected 1.23.16 |  | 2025-03-31 |
| [GHSA-hx7h-9vf7-5xhg](https://github.com/advisories/GHSA-hx7h-9vf7-5xhg) (CVE-2025-26042) | MODERATE | Uptime Kuma's Regular Expression in pushdeeer and whapi file Leads to ReDoS Vulnerability Due to Catastrophic Backtracking | introduced 2.0.0-beta.0, fixed 2.0.0-beta.2 | 2.0.0-beta.2 | 2025-03-31 |
| [GHSA-3rw8-4xrq-3f7p](https://github.com/advisories/GHSA-3rw8-4xrq-3f7p) (withdrawn) | MODERATE | Duplicate Advisory: Uptime Kuma ReDoS vulnerability | introduced 1.23.0, last_affected 2.0.0-dev.0 |  | 2025-03-17 |
| [GHSA-2qgm-m29m-cj2h](https://github.com/advisories/GHSA-2qgm-m29m-cj2h) (CVE-2024-56331) | MODERATE | uptime-kuma vulnerable to Local File Inclusion (LFI) via Improper URL Handling in \`Real-Browser\` monitor | introduced 1.23.0, fixed 1.23.16 | 1.23.16 | 2024-12-20 |
| [GHSA-2qgm-m29m-cj2h](https://github.com/advisories/GHSA-2qgm-m29m-cj2h) (CVE-2024-56331) | MODERATE | uptime-kuma vulnerable to Local File Inclusion (LFI) via Improper URL Handling in \`Real-Browser\` monitor | introduced 2.0.0-beta.0, fixed 2.0.0-beta.1; versions 2.0.0-beta.0 | 2.0.0-beta.1 | 2024-12-20 |
| [GHSA-7grx-f945-mj96](https://github.com/advisories/GHSA-7grx-f945-mj96) (CVE-2023-36821) | HIGH | Uptime Kuma vulnerable to authenticated remote code execution via malicious plugin installation | introduced 0, fixed 1.22.1 | 1.22.1 | 2024-05-01 |
| [GHSA-vr8x-74pm-6vj7](https://github.com/advisories/GHSA-vr8x-74pm-6vj7) (CVE-2023-36822) | MODERATE | Uptime Kuma's authenticated path traversal via plugin repository name may lead to unavailability or data loss | introduced 0, fixed 1.22.1 | 1.22.1 | 2024-05-01 |
| [GHSA-23q2-5gf8-gjpp](https://github.com/advisories/GHSA-23q2-5gf8-gjpp) | LOW | Enabling Authentication does not close all logged in socket connections immediately | introduced 0, fixed 1.23.12 | 1.23.12 | 2024-04-19 |
| [GHSA-88j4-pcx8-q4q3](https://github.com/advisories/GHSA-88j4-pcx8-q4q3) (CVE-2023-49804) | MODERATE | Password Change Vulnerability | introduced 0, fixed 1.23.9 | 1.23.9 | 2023-12-12 |
| [GHSA-hfxh-rjv7-2369](https://github.com/advisories/GHSA-hfxh-rjv7-2369) | MODERATE | Uptime Kuma Authenticated remote code execution via TailscalePing | introduced 1.23.0, fixed 1.23.7 | 1.23.7 | 2023-11-27 |
| [GHSA-v4v2-8h88-65qj](https://github.com/advisories/GHSA-v4v2-8h88-65qj) (CVE-2023-49276) | MODERATE | Attribute Injection leading to XSS(Cross-Site-Scripting) | introduced 1.20.0, fixed 1.23.7 | 1.23.7 | 2023-11-24 |
| [GHSA-g9v2-wqcj-j99g](https://github.com/advisories/GHSA-g9v2-wqcj-j99g) (CVE-2023-44400) | HIGH | Uptime Kuma has Persistentent User Sessions | introduced 0, fixed 1.23.3 | 1.23.3 | 2023-10-10 |
