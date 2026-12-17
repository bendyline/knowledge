---
id: "ghsa-package-npm-simple-git"
title: "simple-git"
aliases:
  - "npm/simple-git"
  - "simple-git (npm)"
  - "pkg:npm/simple-git"
ghsaPackage:
  ecosystem: "npm"
  name: "simple-git"
  advisories: 10
  critical: 3
  high: 7
  latest: "2026-10-05"
---

# simple-git

Security advisories reviewed by GitHub for the npm package simple-git: 10 advisories (3 critical, 7 high), most recently published 2026-10-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=simple-git>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x6jw-m9v5-85vh](../../2026/10/GHSA-x6jw-m9v5-85vh.md) (CVE-2026-102828) | CRITICAL | simple-git unsafe-operation guard does not block trailer command configuration | introduced 3.15.0, fixed 4.0.1 | 4.0.1 | 2026-10-05 |
| [GHSA-g4wm-2vf7-vfgr](../../2026/10/GHSA-g4wm-2vf7-vfgr.md) (CVE-2026-102826) | HIGH | simple-git allows command execution through unblocked Git configuration includes | introduced 0, fixed 4.0.0 | 4.0.0 | 2026-10-05 |
| [GHSA-858h-whjf-mvg5](../../2026/10/GHSA-858h-whjf-mvg5.md) (CVE-2026-102827) | HIGH | simple-git: unsafe-operations plugin bypass via git long-option abbreviation (--receive-p/--exe) -\> command execution (residual of CVE-2026-28291) | introduced 0, fixed 4.0.0 | 4.0.0 | 2026-10-05 |
| [GHSA-hffm-xvc3-vprc](https://github.com/advisories/GHSA-hffm-xvc3-vprc) (CVE-2026-6951) | HIGH | simple-git is vulnerable to Remote Code Execution | introduced 0, fixed 3.36.0 | 3.36.0 | 2026-04-25 |
| [GHSA-jcxm-m3jx-f287](https://github.com/advisories/GHSA-jcxm-m3jx-f287) (CVE-2026-28291) | HIGH | simple-git Affected by Command Execution via Option-Parsing Bypass | introduced 0, fixed 3.32.0 | 3.32.0 | 2026-04-13 |
| [GHSA-r275-fr43-pm7q](https://github.com/advisories/GHSA-r275-fr43-pm7q) (CVE-2026-28292) | CRITICAL | simple-git has blockUnsafeOperationsPlugin bypass via case-insensitive protocol.allow config key enables RCE | introduced 3.15.0, fixed 3.32.3 | 3.32.3 | 2026-03-10 |
| [GHSA-9w5j-4mwv-2wj8](https://github.com/advisories/GHSA-9w5j-4mwv-2wj8) (CVE-2022-25860) | CRITICAL | Remote code execution in simple-git | introduced 0, fixed 3.16.0 | 3.16.0 | 2023-01-26 |
| [GHSA-9p95-fxvg-qgq2](https://github.com/advisories/GHSA-9p95-fxvg-qgq2) (CVE-2022-25912) | HIGH | simple-git vulnerable to Remote Code Execution when enabling the ext transport protocol | introduced 0, fixed 3.15.0 | 3.15.0 | 2022-12-06 |
| [GHSA-28xr-mwxg-3qc8](https://github.com/advisories/GHSA-28xr-mwxg-3qc8) (CVE-2022-24066) | HIGH | Command injection in simple-git | introduced 0, fixed 3.5.0 | 3.5.0 | 2022-04-02 |
| [GHSA-3f95-r44v-8mrg](https://github.com/advisories/GHSA-3f95-r44v-8mrg) (CVE-2022-24433) | HIGH | Command injection in simple-git | introduced 0, fixed 3.3.0 | 3.3.0 | 2022-03-12 |
