---
id: "ghsa-package-npm-sillytavern"
title: "sillytavern"
aliases:
  - "npm/sillytavern"
  - "sillytavern (npm)"
  - "pkg:npm/sillytavern"
ghsaPackage:
  ecosystem: "npm"
  name: "sillytavern"
  advisories: 11
  high: 4
  moderate: 4
  critical: 3
  latest: "2026-05-19"
---

# sillytavern

Security advisories reviewed by GitHub for the npm package sillytavern: 11 advisories (3 critical, 4 high, 4 moderate), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=sillytavern>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qg89-qwwh-5f3j](https://github.com/advisories/GHSA-qg89-qwwh-5f3j) (CVE-2026-46372) | HIGH | SillyTavern: SSRF in SearXNG Search Proxy via Unvalidated baseUrl | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-05-19 |
| [GHSA-ccfq-2454-f5xw](https://github.com/advisories/GHSA-ccfq-2454-f5xw) (CVE-2026-44652) | MODERATE | SillyTavern has a SSRF vulnerability in the CORS proxy middleware | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-05-12 |
| [GHSA-xc4x-2452-5gc9](https://github.com/advisories/GHSA-xc4x-2452-5gc9) (CVE-2026-44651) | MODERATE | SillyTavern has a reflected XSS vulnerability in the CORS proxy middleware | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-05-12 |
| [GHSA-886q-f44j-h6wh](https://github.com/advisories/GHSA-886q-f44j-h6wh) (CVE-2026-44650) | CRITICAL | SillyTavern has a Path Traversal issue | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-05-12 |
| [GHSA-gxx6-h3g6-vwjh](https://github.com/advisories/GHSA-gxx6-h3g6-vwjh) (CVE-2026-44649) | CRITICAL | SillyTavern has Authentication Bypass via SSO Header Injection | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-05-12 |
| [GHSA-wmm3-h9qj-p5v6](https://github.com/advisories/GHSA-wmm3-h9qj-p5v6) (CVE-2026-44648) | HIGH | SillyTavern: Existing sessions are not invalidated after password change, allowing session reuse and account takeover | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-05-12 |
| [GHSA-wm7j-m6jm-8797](https://github.com/advisories/GHSA-wm7j-m6jm-8797) (CVE-2026-34526) | MODERATE | SillyTavern: Incomplete IP validation in /api/search/visit allows SSRF via localhost and IPv6 | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-04-01 |
| [GHSA-vprr-q85p-79mf](https://github.com/advisories/GHSA-vprr-q85p-79mf) (CVE-2026-34524) | HIGH | SillyTavern: Path Traversal in \`/api/chats/export\` and \`/api/chats/delete\` allows arbitrary file read/delete within user data root | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-04-01 |
| [GHSA-525j-2hrj-m8fp](https://github.com/advisories/GHSA-525j-2hrj-m8fp) (CVE-2026-34523) | MODERATE | SillyTavern: Path Traversal allows file existence oracle | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-04-01 |
| [GHSA-xvww-xhx6-22pf](https://github.com/advisories/GHSA-xvww-xhx6-22pf) (CVE-2026-34522) | HIGH | SillyTavern has a path traversal in \`/api/chats/import\` allows arbitrary file write outside intended chat directory | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-04-01 |
| [GHSA-7cxj-w27x-x78q](https://github.com/advisories/GHSA-7cxj-w27x-x78q) (CVE-2025-59159) | CRITICAL | SillyTavern Web Interface Vulnerable DNS Rebinding | introduced 0, fixed 1.13.4 | 1.13.4 | 2025-10-06 |
