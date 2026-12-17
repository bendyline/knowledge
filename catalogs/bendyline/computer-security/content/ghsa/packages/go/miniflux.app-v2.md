---
id: "ghsa-package-go-miniflux.app-v2"
title: "miniflux.app/v2"
aliases:
  - "Go/miniflux.app/v2"
  - "miniflux.app/v2 (Go)"
  - "pkg:golang/miniflux.app/v2"
ghsaPackage:
  ecosystem: "Go"
  name: "miniflux.app/v2"
  advisories: 6
  moderate: 5
  high: 1
  latest: "2026-06-19"
---

# miniflux.app/v2

Security advisories reviewed by GitHub for the Go package miniflux.app/v2: 6 advisories (1 high, 5 moderate), most recently published 2026-06-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=miniflux.app%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m999-j542-5w3r](https://github.com/advisories/GHSA-m999-j542-5w3r) (CVE-2026-55185) | MODERATE | Open Redirect Bypass in miniflux-v2 | introduced 0, fixed 2.3.1 | 2.3.1 | 2026-06-19 |
| [GHSA-xwh2-742g-w3wp](https://github.com/advisories/GHSA-xwh2-742g-w3wp) (CVE-2026-21885) | MODERATE | Miniflux Media Proxy SSRF via /proxy endpoint allows access to internal network resources | introduced 0, fixed 2.2.16 | 2.2.16 | 2026-01-07 |
| [GHSA-wqv2-4wpg-8hc9](https://github.com/advisories/GHSA-wqv2-4wpg-8hc9) (CVE-2025-67713) | MODERATE | Miniflux has an Open Redirect via protocol-relative redirect_url | introduced 0, fixed 2.2.15 | 2.2.15 | 2025-12-10 |
| [GHSA-cq88-842x-2jhp](https://github.com/advisories/GHSA-cq88-842x-2jhp) (CVE-2025-31483) | MODERATE | Miniflux Media Proxy vulnerable to Stored Cross-site Scripting due to improper Content-Security-Policy configuration | introduced 0, fixed 2.2.7 | 2.2.7 | 2025-04-04 |
| [GHSA-mqqg-xjhj-wfgw](https://github.com/advisories/GHSA-mqqg-xjhj-wfgw) (CVE-2023-27592) | MODERATE | Stored XSS in Miniflux when opening a broken image due to unescaped ServerError in proxy handler | introduced 2.0.25, fixed 2.0.43 | 2.0.43 | 2025-04-02 |
| [GHSA-3qjf-qh38-x73v](https://github.com/advisories/GHSA-3qjf-qh38-x73v) (CVE-2023-27591) | HIGH | Unauthenticated Miniflux user can bypass allowed networks check to obtain Prometheus metrics | introduced 0, fixed 2.0.43 | 2.0.43 | 2025-04-02 |
