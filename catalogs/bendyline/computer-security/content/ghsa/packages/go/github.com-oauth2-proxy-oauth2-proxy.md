---
id: "ghsa-package-go-github.com-oauth2-proxy-oauth2-proxy"
title: "github.com/oauth2-proxy/oauth2-proxy"
aliases:
  - "Go/github.com/oauth2-proxy/oauth2-proxy"
  - "github.com/oauth2-proxy/oauth2-proxy (Go)"
  - "pkg:golang/github.com/oauth2-proxy/oauth2-proxy"
  - "oauth2-proxy"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/oauth2-proxy/oauth2-proxy"
  advisories: 5
  critical: 1
  moderate: 2
  high: 1
  low: 1
  latest: "2026-04-14"
---

# github.com/oauth2-proxy/oauth2-proxy

Security advisories reviewed by GitHub for the Go package github.com/oauth2-proxy/oauth2-proxy: 5 advisories (1 critical, 1 high, 2 moderate, 1 low), most recently published 2026-04-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Foauth2-proxy%2Foauth2-proxy>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5hvv-m4w4-gf6v](https://github.com/advisories/GHSA-5hvv-m4w4-gf6v) (CVE-2026-34457) | CRITICAL | OAuth2 Proxy's Health Check User-Agent Matching Bypasses Authentication in auth_request Mode | introduced 0, last_affected 3.2.0 |  | 2026-04-14 |
| [GHSA-qqxw-m5fj-f7gv](https://github.com/advisories/GHSA-qqxw-m5fj-f7gv) (CVE-2020-5233) | MODERATE | The pattern '/\\domain.com' is not disallowed when redirecting, allowing for open redirect | introduced 0, fixed 5.0.0 | 5.0.0 | 2021-12-20 |
| [GHSA-j7px-6hwj-hpjg](https://github.com/advisories/GHSA-j7px-6hwj-hpjg) (CVE-2020-11053) | HIGH | Open Redirect in OAuth2 Proxy | introduced 0, fixed 5.1.1 | 5.1.1 | 2021-12-20 |
| [GHSA-5m6c-jp6f-2vcv](https://github.com/advisories/GHSA-5m6c-jp6f-2vcv) (CVE-2020-4037) | MODERATE | Open Redirect in OAuth2 Proxy | introduced 5.1.1, fixed 6.0.0 | 6.0.0 | 2021-12-20 |
| [GHSA-4mf2-f3wh-gvf2](https://github.com/advisories/GHSA-4mf2-f3wh-gvf2) (CVE-2021-21291) | LOW | Subdomain checking of whitelisted domains could allow unintended redirects in oauth2-proxy | introduced 0, last_affected 3.2.0 |  | 2021-05-25 |
