---
id: "ghsa-package-npm-systeminformation"
title: "systeminformation"
aliases:
  - "npm/systeminformation"
  - "systeminformation (npm)"
  - "pkg:npm/systeminformation"
ghsaPackage:
  ecosystem: "npm"
  name: "systeminformation"
  advisories: 17
  high: 11
  low: 1
  moderate: 4
  critical: 1
  latest: "2026-10-28"
---

# systeminformation

Security advisories reviewed by GitHub for the npm package systeminformation: 17 advisories (1 critical, 11 high, 4 moderate, 1 low), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=systeminformation>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3f7j-7jwc-fxfj](../../2026/10/GHSA-3f7j-7jwc-fxfj.md) (CVE-2026-116576) | HIGH | systeminformation vulnerable to Windows command injection in services() through Unicode quotation marks | introduced 0, fixed 5.33.16 | 5.33.16 | 2026-10-28 |
| [GHSA-4vjg-vx72-qq4g](https://github.com/advisories/GHSA-4vjg-vx72-qq4g) (CVE-2026-116673) | LOW | systeminformation has path traversal in Linux networkStats() that allows symlink-based file disclosure outside /sys/class/net | introduced 0, fixed 5.33.14 | 5.33.14 | 2026-10-28 |
| [GHSA-7648-jmwf-vw7j](https://github.com/advisories/GHSA-7648-jmwf-vw7j) (CVE-2026-116674) | MODERATE | systeminformation has prototype pollution in \`networkStats()\` via the interface name | introduced 0, fixed 5.33.13 | 5.33.13 | 2026-10-28 |
| [GHSA-5xpp-75jx-m839](https://github.com/advisories/GHSA-5xpp-75jx-m839) (CVE-2026-50289) | HIGH | systeminformation: OS command injection in networkInterfaces() via interfaces(5) source-directive path on Linux | introduced 0, fixed 5.31.7 | 5.31.7 | 2026-07-15 |
| [GHSA-hvx9-hwr7-wjj9](https://github.com/advisories/GHSA-hvx9-hwr7-wjj9) (CVE-2026-44724) | HIGH | Systeminformation vulnerable to Linux command injection in networkInterfaces() via unsanitized NetworkManager connection profile name | introduced 4.17.0, fixed 5.31.6 | 5.31.6 | 2026-05-13 |
| [GHSA-5vv4-hvf7-2h46](https://github.com/advisories/GHSA-5vv4-hvf7-2h46) (CVE-2026-26318) | HIGH | Command Injection via Unsanitized \`locate\` Output in \`versions()\` — systeminformation | introduced 0, fixed 5.31.0 | 5.31.0 | 2026-02-18 |
| [GHSA-9c88-49p5-5ggf](https://github.com/advisories/GHSA-9c88-49p5-5ggf) (CVE-2026-26280) | HIGH | Systeminformation has a Command Injection via unsanitized interface parameter in wifi.js retry path | introduced 0, fixed 5.30.8 | 5.30.8 | 2026-02-18 |
| [GHSA-wphj-fx3q-84ch](https://github.com/advisories/GHSA-wphj-fx3q-84ch) (CVE-2025-68154) | HIGH | systeminformation has a Command Injection vulnerability in fsSize() function on Windows | introduced 0, fixed 5.27.14 | 5.27.14 | 2025-12-16 |
| [GHSA-cvv5-9h9w-qp2m](https://github.com/advisories/GHSA-cvv5-9h9w-qp2m) (CVE-2024-56334) | HIGH | Systeminformation has command injection vulnerability in getWindowsIEEE8021x (SSID) | introduced 0, fixed 5.23.7 | 5.23.7 | 2024-12-20 |
| [GHSA-gx6r-qc2v-3p3v](https://github.com/advisories/GHSA-gx6r-qc2v-3p3v) (CVE-2023-42810) | CRITICAL | systeminformation SSID Command Injection Vulnerability | introduced 5.0.0, fixed 5.21.7 | 5.21.7 | 2023-09-21 |
| [GHSA-8j36-q8x7-pm6q](https://github.com/advisories/GHSA-8j36-q8x7-pm6q) (CVE-2020-7778) | HIGH | OS Command Injection in systeminformation | introduced 0, fixed 4.30.2 | 4.30.2 | 2022-02-09 |
| [GHSA-jff2-qjw8-5476](https://github.com/advisories/GHSA-jff2-qjw8-5476) (CVE-2021-21388) | HIGH | Command Injection Vulnerability in systeminformation | introduced 0, fixed 5.6.4 | 5.6.4 | 2021-04-06 |
| [GHSA-2m8v-572m-ff2v](https://github.com/advisories/GHSA-2m8v-572m-ff2v) (CVE-2021-21315) (known exploited: [CVE-2021-21315](../../../kev/2022/CVE-2021-21315.md)) | HIGH | Command Injection Vulnerability | introduced 0, fixed 5.3.1 | 5.3.1 | 2021-02-16 |
| [GHSA-m57p-p67h-mq74](https://github.com/advisories/GHSA-m57p-p67h-mq74) (CVE-2020-26274) | MODERATE | Command Injection Vulnerability in systeminformation | introduced 0, fixed 4.31.1 | 4.31.1 | 2020-12-16 |
| [GHSA-4v2w-h9jm-mqjg](https://github.com/advisories/GHSA-4v2w-h9jm-mqjg) (CVE-2020-26245) | MODERATE | Prototype Pollution in systeminformation | introduced 0, fixed 4.30.5 | 4.30.5 | 2020-11-27 |
| [GHSA-fj59-f6c3-3vw4](https://github.com/advisories/GHSA-fj59-f6c3-3vw4) (CVE-2020-26300) | MODERATE | Command Injection in systeminformation | introduced 0, fixed 4.26.2 | 4.26.2 | 2020-10-27 |
| [GHSA-94xh-2fmc-xf5j](https://github.com/advisories/GHSA-94xh-2fmc-xf5j) (CVE-2020-7752) | HIGH | systeminformation command injection vulnerability | introduced 0, fixed 4.27.11 | 4.27.11 | 2020-10-27 |
