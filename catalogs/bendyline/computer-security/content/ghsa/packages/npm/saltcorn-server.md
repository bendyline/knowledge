---
id: "ghsa-package-npm-saltcorn-server"
title: "@saltcorn/server"
aliases:
  - "npm/@saltcorn/server"
  - "@saltcorn/server (npm)"
  - "pkg:npm/@saltcorn/server"
ghsaPackage:
  ecosystem: "npm"
  name: "@saltcorn/server"
  advisories: 15
  moderate: 6
  critical: 4
  high: 5
  latest: "2026-04-16"
---

# @saltcorn/server

Security advisories reviewed by GitHub for the npm package @saltcorn/server: 15 advisories (4 critical, 5 high, 6 moderate), most recently published 2026-04-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40saltcorn%2Fserver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f3g8-9xv5-77gv](https://github.com/advisories/GHSA-f3g8-9xv5-77gv) (CVE-2026-42259) | MODERATE | Saltcorn: Open Redirect in \`POST /auth/login\` due to incomplete \`is_relative_url\` validation (backslash bypass) | introduced 0, fixed 1.4.6 | 1.4.6 | 2026-04-16 |
| [GHSA-f3g8-9xv5-77gv](https://github.com/advisories/GHSA-f3g8-9xv5-77gv) (CVE-2026-42259) | MODERATE | Saltcorn: Open Redirect in \`POST /auth/login\` due to incomplete \`is_relative_url\` validation (backslash bypass) | introduced 1.5.0-beta.0, fixed 1.5.6 | 1.5.6 | 2026-04-16 |
| [GHSA-f3g8-9xv5-77gv](https://github.com/advisories/GHSA-f3g8-9xv5-77gv) (CVE-2026-42259) | MODERATE | Saltcorn: Open Redirect in \`POST /auth/login\` due to incomplete \`is_relative_url\` validation (backslash bypass) | introduced 1.6.0-alpha.0, fixed 1.6.0-beta.5 | 1.6.0-beta.5 | 2026-04-16 |
| [GHSA-jp74-mfrx-3qvh](https://github.com/advisories/GHSA-jp74-mfrx-3qvh) (CVE-2026-41478) | CRITICAL | Saltcorn: SQL Injection via Unparameterized Sync Endpoints (maxLoadedId) | introduced 0, fixed 1.4.6 | 1.4.6 | 2026-04-16 |
| [GHSA-jp74-mfrx-3qvh](https://github.com/advisories/GHSA-jp74-mfrx-3qvh) (CVE-2026-41478) | CRITICAL | Saltcorn: SQL Injection via Unparameterized Sync Endpoints (maxLoadedId) | introduced 1.5.0-beta.0, fixed 1.5.6 | 1.5.6 | 2026-04-16 |
| [GHSA-jp74-mfrx-3qvh](https://github.com/advisories/GHSA-jp74-mfrx-3qvh) (CVE-2026-41478) | CRITICAL | Saltcorn: SQL Injection via Unparameterized Sync Endpoints (maxLoadedId) | introduced 1.6.0-alpha.0, fixed 1.6.0-beta.5 | 1.6.0-beta.5 | 2026-04-16 |
| [GHSA-32pv-mpqg-h292](https://github.com/advisories/GHSA-32pv-mpqg-h292) (CVE-2026-40163) | HIGH | Saltcorn has an Unauthenticated Path Traversal in sync endpoints, allowing arbitrary file write and directory read | introduced 0, fixed 1.4.5 | 1.4.5 | 2026-04-10 |
| [GHSA-32pv-mpqg-h292](https://github.com/advisories/GHSA-32pv-mpqg-h292) (CVE-2026-40163) | HIGH | Saltcorn has an Unauthenticated Path Traversal in sync endpoints, allowing arbitrary file write and directory read | introduced 1.5.0-beta.0, fixed 1.5.5 | 1.5.5 | 2026-04-10 |
| [GHSA-32pv-mpqg-h292](https://github.com/advisories/GHSA-32pv-mpqg-h292) (CVE-2026-40163) | HIGH | Saltcorn has an Unauthenticated Path Traversal in sync endpoints, allowing arbitrary file write and directory read | introduced 1.6.0-alpha.0, fixed 1.6.0-beta.4 | 1.6.0-beta.4 | 2026-04-10 |
| [GHSA-cr3w-cw5w-h3fj](https://github.com/advisories/GHSA-cr3w-cw5w-h3fj) | CRITICAL | Saltcorn's Reflected XSS and Command Injection vulnerabilities can be chained for 1-click-RCE | introduced 1.1.1, fixed 1.5.0-beta.19 | 1.5.0-beta.19 | 2026-01-26 |
| [GHSA-pf56-h9qf-rxq4](https://github.com/advisories/GHSA-pf56-h9qf-rxq4) | MODERATE | Saltcorn Server Stored Cross-Site Scripting (XSS) in event logs page | introduced 0, fixed 1.0.0-beta.16 | 1.0.0-beta.16 | 2024-10-07 |
| [GHSA-43f3-h63w-p6f6](https://github.com/advisories/GHSA-43f3-h63w-p6f6) (CVE-2024-47818) | HIGH | Saltcorn Server allows logged-in users to delete arbitrary files because of a path traversal vulnerability | introduced 0, fixed 1.0.0-beta.16 | 1.0.0-beta.16 | 2024-10-07 |
| [GHSA-78p3-fwcq-62c2](https://github.com/advisories/GHSA-78p3-fwcq-62c2) | HIGH | @saltcorn/server Remote Code Execution (RCE) / SQL injection via prototype pollution by manipulating \`lang\` and \`defstring\` parameters when setting localizer strings | introduced 0, fixed 1.0.0-beta.14 | 1.0.0-beta.14 | 2024-10-03 |
| [GHSA-cfqx-f43m-vfh7](https://github.com/advisories/GHSA-cfqx-f43m-vfh7) | MODERATE | @saltcorn/server arbitrary file and directory listing when accessing build mobile app results | introduced 0, fixed 1.0.0-beta.14 | 1.0.0-beta.14 | 2024-10-03 |
| [GHSA-277h-px4m-62q8](https://github.com/advisories/GHSA-277h-px4m-62q8) | MODERATE | @saltcorn/server arbitrary file zip read and download when downloading auto backups | introduced 0, fixed 1.0.0-beta.14 | 1.0.0-beta.14 | 2024-10-03 |
