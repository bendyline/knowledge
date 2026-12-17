---
id: "ghsa-package-go-github.com-labstack-echo-v4"
title: "github.com/labstack/echo/v4"
aliases:
  - "Go/github.com/labstack/echo/v4"
  - "github.com/labstack/echo/v4 (Go)"
  - "pkg:golang/github.com/labstack/echo/v4"
  - "echo"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/labstack/echo/v4"
  advisories: 17
  moderate: 10
  high: 5
  critical: 2
  latest: "2026-10-28"
---

# github.com/labstack/echo/v4

Security advisories reviewed by GitHub for the Go package github.com/labstack/echo/v4: 17 advisories (2 critical, 5 high, 10 moderate), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Flabstack%2Fecho%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2ffq-g2xg-c22p](https://github.com/advisories/GHSA-2ffq-g2xg-c22p) (CVE-2026-118657) | MODERATE | Echo: HTTPS Redirect and HSTS Bypass via Unconditional Trust of Forwarded Scheme Headers | introduced 0, fixed 4.16.0 | 4.16.0 | 2026-10-28 |
| [GHSA-3pmx-cf9f-34xr](https://github.com/advisories/GHSA-3pmx-cf9f-34xr) (CVE-2026-118654) | MODERATE | Echo static file middleware route protection bypass via encoded dot-dot traversal | introduced 0, fixed 4.16.0 | 4.16.0 | 2026-10-28 |
| [GHSA-xwq5-6cqp-vx96](https://github.com/advisories/GHSA-xwq5-6cqp-vx96) (CVE-2026-118655) | MODERATE | Echo has a Static Middleware Double-Unescape Path Traversal | introduced 0, fixed 4.15.3 | 4.15.3 | 2026-10-28 |
| [GHSA-v753-g4cw-jm48](https://github.com/advisories/GHSA-v753-g4cw-jm48) (CVE-2026-118656) | MODERATE | Echo has Open Redirect via Control-Character Prefix Defeating sanitizeURI | introduced 0, fixed 4.16.0 | 4.16.0 | 2026-10-28 |
| [GHSA-23wf-92cp-8pcj](https://github.com/advisories/GHSA-23wf-92cp-8pcj) (CVE-2026-118658) | MODERATE | Echo has Arbitrary Scheme Injection in WWWRedirect/NonWWWRedirect Middlewares via X-Forwarded-Proto | introduced 0, fixed 4.15.2 | 4.15.2 | 2026-10-28 |
| [GHSA-375p-5qhx-8wq4](../../2026/10/GHSA-375p-5qhx-8wq4.md) (CVE-2026-118650) | HIGH | Echo's middleware.Static: \`%2F\`-encoded path bypasses route/group middleware guarding a statically-served path | introduced 0, fixed 4.16.0 | 4.16.0 | 2026-10-28 |
| [GHSA-h9g5-28mm-hx3g](https://github.com/advisories/GHSA-h9g5-28mm-hx3g) (CVE-2026-118652) | MODERATE | Echo vulnerable to Reflected Cross-Site Scripting (XSS) via unsanitized JSONP callback in Context.JSONP / Context.JSONPBlob | introduced 0, fixed 4.16.0 | 4.16.0 | 2026-10-28 |
| [GHSA-246p-cpwv-v3jq](https://github.com/advisories/GHSA-246p-cpwv-v3jq) (CVE-2026-118653) | MODERATE | Echo has Rate Limiter Bypass via Spoofed X-Forwarded-For Header in Default Configuration | introduced 4.0.0, fixed 4.16.3 | 4.16.3 | 2026-10-28 |
| [GHSA-r7w9-592q-9vg4](https://github.com/advisories/GHSA-r7w9-592q-9vg4) (CVE-2026-118266) | MODERATE | Echo has CSRF Protection Bypass via MethodOverride Rewriting POST to Safe Method | introduced 0, fixed 4.16.0 | 4.16.0 | 2026-10-28 |
| [GHSA-99jh-6h7p-pp36](https://github.com/advisories/GHSA-99jh-6h7p-pp36) (CVE-2026-118651) | MODERATE | Echo: Reverse Proxy Forwards Attacker-Supplied X-Real-IP to Upstream by Default | introduced 4.0.0, last_affected 4.16.2 |  | 2026-10-28 |
| [GHSA-9969-6676-49h5](../../2026/10/GHSA-9969-6676-49h5.md) (CVE-2026-118262) | HIGH | Echo: WebSocket proxy can retain connections and handlers after client disconnect | introduced 4.15.0, fixed 4.16.1 | 4.16.1 | 2026-10-23 |
| [GHSA-h7wr-284f-5qvc](../../2026/10/GHSA-h7wr-284f-5qvc.md) (CVE-2026-118261) | HIGH | Echo: Decompress permits unbounded gzip expansion in v4 | introduced 4.0.0, fixed 4.16.1 | 4.16.1 | 2026-10-23 |
| [GHSA-cxf3-9h37-7rr8](../../2026/10/GHSA-cxf3-9h37-7rr8.md) (CVE-2026-118264) | CRITICAL | Echo: Rejected WebSocket upgrades can bypass Echo route-level access controls | introduced 4.0.0, fixed 4.16.1 | 4.16.1 | 2026-10-23 |
| [GHSA-f48p-c9v4-h7xv](../../2026/10/GHSA-f48p-c9v4-h7xv.md) (CVE-2026-118260) | HIGH | Echo: BodyDump captures request and response bodies without size limits in v4 | introduced 4.0.0, fixed 4.16.1 | 4.16.1 | 2026-10-23 |
| [GHSA-vfp3-v2gw-7wfq](https://github.com/advisories/GHSA-vfp3-v2gw-7wfq) (CVE-2026-55677) | HIGH | Echo: Encoded slash (%2F) bypasses route-level protection and exposes static files | introduced 0, fixed 4.15.3 | 4.15.3 | 2026-08-25 |
| [GHSA-j453-hm5x-c46w](https://github.com/advisories/GHSA-j453-hm5x-c46w) (CVE-2020-36565) | MODERATE | Echo vulnerable to directory traversal | introduced 0, fixed 4.2.0 | 4.2.0 | 2022-12-07 |
| [GHSA-crxj-hrmp-4rwf](https://github.com/advisories/GHSA-crxj-hrmp-4rwf) (CVE-2022-40083) | CRITICAL | Labstack Echo Open Redirect vulnerability | introduced 0, fixed 4.9.0 | 4.9.0 | 2022-09-29 |
