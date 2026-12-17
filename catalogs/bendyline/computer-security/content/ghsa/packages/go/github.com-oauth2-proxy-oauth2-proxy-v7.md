---
id: "ghsa-package-go-github.com-oauth2-proxy-oauth2-proxy-v7"
title: "github.com/oauth2-proxy/oauth2-proxy/v7"
aliases:
  - "Go/github.com/oauth2-proxy/oauth2-proxy/v7"
  - "github.com/oauth2-proxy/oauth2-proxy/v7 (Go)"
  - "pkg:golang/github.com/oauth2-proxy/oauth2-proxy/v7"
  - "oauth2-proxy"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/oauth2-proxy/oauth2-proxy/v7"
  advisories: 9
  high: 2
  moderate: 2
  critical: 3
  low: 2
  latest: "2026-04-15"
---

# github.com/oauth2-proxy/oauth2-proxy/v7

Security advisories reviewed by GitHub for the Go package github.com/oauth2-proxy/oauth2-proxy/v7: 9 advisories (3 critical, 2 high, 2 moderate, 2 low), most recently published 2026-04-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Foauth2-proxy%2Foauth2-proxy%2Fv7>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pxq7-h93f-9jrg](https://github.com/advisories/GHSA-pxq7-h93f-9jrg) (CVE-2026-41059) | HIGH | OAuth2 Proxy has an Authentication Bypass via Fragment Confusion in skip_auth_routes and skip_auth_regex | introduced 7.5.0, fixed 7.15.2 | 7.15.2 | 2026-04-15 |
| [GHSA-c5c4-8r6x-56w3](https://github.com/advisories/GHSA-c5c4-8r6x-56w3) (CVE-2026-40574) | MODERATE | OAuth2 Proxy has an Authorization Bypass in Email Domain Validation via Malformed Multi-@ Email Claims | introduced 0, fixed 7.15.2 | 7.15.2 | 2026-04-15 |
| [GHSA-7x63-xv5r-3p2x](https://github.com/advisories/GHSA-7x63-xv5r-3p2x) (CVE-2026-40575) | CRITICAL | OAuth2 Proxy has an Authentication Bypass via X-Forwarded-Uri Header Spoofing | introduced 7.5.0, fixed 7.15.2 | 7.15.2 | 2026-04-15 |
| [GHSA-5hvv-m4w4-gf6v](https://github.com/advisories/GHSA-5hvv-m4w4-gf6v) (CVE-2026-34457) | CRITICAL | OAuth2 Proxy's Health Check User-Agent Matching Bypasses Authentication in auth_request Mode | introduced 0, fixed 7.15.2 | 7.15.2 | 2026-04-14 |
| [GHSA-f24x-5g9q-753f](https://github.com/advisories/GHSA-f24x-5g9q-753f) (CVE-2026-34454) | LOW | OAuth2 Proxy's session cookies are not cleared when rendering sign-in page | introduced 7.11.0, fixed 7.15.2 | 7.15.2 | 2026-04-14 |
| [GHSA-vjrc-mh2v-45x6](https://github.com/advisories/GHSA-vjrc-mh2v-45x6) (CVE-2025-64484) | HIGH | OAuth2-Proxy is vulnerable to header smuggling via underscore leading to potential privilege escalation | introduced 0, fixed 7.13.0 | 7.13.0 | 2025-11-12 |
| [GHSA-7rh7-c77v-6434](https://github.com/advisories/GHSA-7rh7-c77v-6434) (CVE-2025-54576) | CRITICAL | OAuth2-Proxy has authentication bypass in oauth2-proxy skip_auth_routes due to Query Parameter inclusion | introduced 0, fixed 7.11.0 | 7.11.0 | 2025-07-30 |
| [GHSA-652x-m2gr-hppm](https://github.com/advisories/GHSA-652x-m2gr-hppm) (CVE-2021-21411) | MODERATE | OAuth2-Proxy's \`--gitlab-group\` GitLab Group Authorization config flag stopped working in v7.0.0 | introduced 0, fixed 7.1.0 | 7.1.0 | 2025-07-30 |
| [GHSA-4mf2-f3wh-gvf2](https://github.com/advisories/GHSA-4mf2-f3wh-gvf2) (CVE-2021-21291) | LOW | Subdomain checking of whitelisted domains could allow unintended redirects in oauth2-proxy | introduced 0, fixed 7.0.0 | 7.0.0 | 2021-05-25 |
