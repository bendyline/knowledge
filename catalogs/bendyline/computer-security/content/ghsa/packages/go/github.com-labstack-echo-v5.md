---
id: "ghsa-package-go-github.com-labstack-echo-v5"
title: "github.com/labstack/echo/v5"
aliases:
  - "Go/github.com/labstack/echo/v5"
  - "github.com/labstack/echo/v5 (Go)"
  - "pkg:golang/github.com/labstack/echo/v5"
  - "echo"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/labstack/echo/v5"
  advisories: 16
  moderate: 12
  high: 3
  critical: 1
  latest: "2026-10-28"
---

# github.com/labstack/echo/v5

Security advisories reviewed by GitHub for the Go package github.com/labstack/echo/v5: 16 advisories (1 critical, 3 high, 12 moderate), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Flabstack%2Fecho%2Fv5>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2ffq-g2xg-c22p](https://github.com/advisories/GHSA-2ffq-g2xg-c22p) (CVE-2026-118657) | MODERATE | Echo: HTTPS Redirect and HSTS Bypass via Unconditional Trust of Forwarded Scheme Headers | introduced 0, fixed 5.4.0 | 5.4.0 | 2026-10-28 |
| [GHSA-3pmx-cf9f-34xr](https://github.com/advisories/GHSA-3pmx-cf9f-34xr) (CVE-2026-118654) | MODERATE | Echo static file middleware route protection bypass via encoded dot-dot traversal | introduced 0, fixed 5.4.0 | 5.4.0 | 2026-10-28 |
| [GHSA-xwq5-6cqp-vx96](https://github.com/advisories/GHSA-xwq5-6cqp-vx96) (CVE-2026-118655) | MODERATE | Echo has a Static Middleware Double-Unescape Path Traversal | introduced 0, fixed 5.2.0 | 5.2.0 | 2026-10-28 |
| [GHSA-v753-g4cw-jm48](https://github.com/advisories/GHSA-v753-g4cw-jm48) (CVE-2026-118656) | MODERATE | Echo has Open Redirect via Control-Character Prefix Defeating sanitizeURI | introduced 0, fixed 5.4.0 | 5.4.0 | 2026-10-28 |
| [GHSA-23wf-92cp-8pcj](https://github.com/advisories/GHSA-23wf-92cp-8pcj) (CVE-2026-118658) | MODERATE | Echo has Arbitrary Scheme Injection in WWWRedirect/NonWWWRedirect Middlewares via X-Forwarded-Proto | introduced 0, fixed 5.1.1 | 5.1.1 | 2026-10-28 |
| [GHSA-375p-5qhx-8wq4](../../2026/10/GHSA-375p-5qhx-8wq4.md) (CVE-2026-118650) | HIGH | Echo's middleware.Static: \`%2F\`-encoded path bypasses route/group middleware guarding a statically-served path | introduced 0, fixed 5.4.0 | 5.4.0 | 2026-10-28 |
| [GHSA-h9g5-28mm-hx3g](https://github.com/advisories/GHSA-h9g5-28mm-hx3g) (CVE-2026-118652) | MODERATE | Echo vulnerable to Reflected Cross-Site Scripting (XSS) via unsanitized JSONP callback in Context.JSONP / Context.JSONPBlob | introduced 0, fixed 5.4.0 | 5.4.0 | 2026-10-28 |
| [GHSA-246p-cpwv-v3jq](https://github.com/advisories/GHSA-246p-cpwv-v3jq) (CVE-2026-118653) | MODERATE | Echo has Rate Limiter Bypass via Spoofed X-Forwarded-For Header in Default Configuration | introduced 0, fixed 5.1.0 | 5.1.0 | 2026-10-28 |
| [GHSA-r7w9-592q-9vg4](https://github.com/advisories/GHSA-r7w9-592q-9vg4) (CVE-2026-118266) | MODERATE | Echo has CSRF Protection Bypass via MethodOverride Rewriting POST to Safe Method | introduced 5.0.0, fixed 5.4.0 | 5.4.0 | 2026-10-28 |
| [GHSA-99jh-6h7p-pp36](https://github.com/advisories/GHSA-99jh-6h7p-pp36) (CVE-2026-118651) | MODERATE | Echo: Reverse Proxy Forwards Attacker-Supplied X-Real-IP to Upstream by Default | introduced 0, fixed 5.4.0 | 5.4.0 | 2026-10-28 |
| [GHSA-h53f-rm2w-w7rg](https://github.com/advisories/GHSA-h53f-rm2w-w7rg) (CVE-2026-118265) | MODERATE | Echo: X-Real-IP extractor trusts the header value instead of the sending peer | introduced 5.0.0, fixed 5.4.1 | 5.4.1 | 2026-10-23 |
| [GHSA-9969-6676-49h5](../../2026/10/GHSA-9969-6676-49h5.md) (CVE-2026-118262) | HIGH | Echo: WebSocket proxy can retain connections and handlers after client disconnect | introduced 5.0.0, fixed 5.4.1 | 5.4.1 | 2026-10-23 |
| [GHSA-cxf3-9h37-7rr8](../../2026/10/GHSA-cxf3-9h37-7rr8.md) (CVE-2026-118264) | CRITICAL | Echo: Rejected WebSocket upgrades can bypass Echo route-level access controls | introduced 5.0.0, fixed 5.4.1 | 5.4.1 | 2026-10-23 |
| [GHSA-x9ff-22gv-65f4](https://github.com/advisories/GHSA-x9ff-22gv-65f4) (CVE-2026-118263) | MODERATE | Echo: BodyDump can discard BodyLimit overflow errors for unknown-length requests | introduced 5.0.0, fixed 5.4.1 | 5.4.1 | 2026-10-23 |
| [GHSA-vfp3-v2gw-7wfq](https://github.com/advisories/GHSA-vfp3-v2gw-7wfq) (CVE-2026-55677) | HIGH | Echo: Encoded slash (%2F) bypasses route-level protection and exposes static files | introduced 0, fixed 5.2.0 | 5.2.0 | 2026-08-25 |
| [GHSA-pgvm-wxw2-hrv9](https://github.com/advisories/GHSA-pgvm-wxw2-hrv9) (CVE-2026-25766) | MODERATE | Echo has a Windows path traversal via backslash in middleware.Static default filesystem | introduced 5.0.0, fixed 5.0.3 | 5.0.3 | 2026-02-17 |
