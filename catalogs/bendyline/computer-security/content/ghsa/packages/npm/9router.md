---
id: "ghsa-package-npm-9router"
title: "9router"
aliases:
  - "npm/9router"
  - "9router (npm)"
  - "pkg:npm/9router"
ghsaPackage:
  ecosystem: "npm"
  name: "9router"
  advisories: 17
  high: 9
  moderate: 3
  critical: 5
  latest: "2026-09-23"
---

# 9router

Security advisories reviewed by GitHub for the npm package 9router: 17 advisories (5 critical, 9 high, 3 moderate), most recently published 2026-09-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=9router>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vmjq-hvgq-2wv4](https://github.com/advisories/GHSA-vmjq-hvgq-2wv4) (CVE-2026-56679) | HIGH | 9router: Mass assignment in PATCH /api/settings allows authenticated authorization downgrade | introduced 0, fixed 0.5.4 | 0.5.4 | 2026-09-23 |
| [GHSA-6mwv-4mrm-5p3m](https://github.com/advisories/GHSA-6mwv-4mrm-5p3m) (CVE-2026-56678) | MODERATE | 9router: Kiro region injection allows authenticated SSRF with Authorization header forwarding | introduced 0, fixed 0.5.6 | 0.5.6 | 2026-09-23 |
| [GHSA-cmhj-wh2f-9cgx](https://github.com/advisories/GHSA-cmhj-wh2f-9cgx) (CVE-2026-56676) | HIGH | 9router: Image prefetch DNS rebinding allows SSRF to internal services | introduced 0, fixed 0.5.2 | 0.5.2 | 2026-09-23 |
| [GHSA-x5c9-v98j-722r](https://github.com/advisories/GHSA-x5c9-v98j-722r) (CVE-2026-56675) | HIGH | 9router /v1 APIs has unauthenticated access via reverse proxy locality collapse | introduced 0, fixed 0.5.2 | 0.5.2 | 2026-09-23 |
| [GHSA-32gc-64m7-hj7v](https://github.com/advisories/GHSA-32gc-64m7-hj7v) (CVE-2026-56682) | MODERATE | 9Router has a Login Brute-Force Lockout Bypass via Spoofable X-9r-Real-Ip Header | introduced 0, fixed 0.5.8 | 0.5.8 | 2026-09-22 |
| [GHSA-5mj8-gf6m-fhw8](https://github.com/advisories/GHSA-5mj8-gf6m-fhw8) (CVE-2026-56681) | HIGH | 9Router has an Authentication Bypass in Public LLM API via Spoofable X-9r-Real-Ip Header | introduced 0, fixed 0.5.8 | 0.5.8 | 2026-09-22 |
| [GHSA-86m2-fcxq-5q7c](https://github.com/advisories/GHSA-86m2-fcxq-5q7c) (CVE-2026-55641) | HIGH | 9router: Unauthenticated \`/v1\` proxy access via \`Host\`-header spoofing → open AI relay + SSRF | introduced 0, fixed 0.5.2 | 0.5.2 | 2026-08-28 |
| [GHSA-8gmq-j984-vp4r](https://github.com/advisories/GHSA-8gmq-j984-vp4r) (CVE-2026-55638) | HIGH | 9router: Unauthenticated LLM proxy access via /codex rewrite authorization bypass | introduced 0, fixed 0.5.2 | 0.5.2 | 2026-08-28 |
| [GHSA-8g4w-4ffg-8vgx](https://github.com/advisories/GHSA-8g4w-4ffg-8vgx) (CVE-2026-56677) | HIGH | 9Router: Authenticated Server-Side Request Forgery (SSRF) via OIDC Provider Test Endpoint | introduced 0, last_affected 0.5.4 |  | 2026-08-17 |
| [GHSA-7cfm-pqrj-xgq7](https://github.com/advisories/GHSA-7cfm-pqrj-xgq7) (CVE-2026-55501) | HIGH | 9router: Login brute-force protection bypass via spoofed X-Forwarded-For header | introduced 0, fixed 0.4.77 | 0.4.77 | 2026-07-06 |
| [GHSA-qvfm-67h2-2qfx](https://github.com/advisories/GHSA-qvfm-67h2-2qfx) (CVE-2026-55500) | CRITICAL | 9routers has Exposure of Sensitive Information and Unprotected Database Import/Export, Allowing Complete Credential Theft and Database Takeover | introduced 0, last_affected 0.4.71 |  | 2026-07-06 |
| [GHSA-vjc7-jrh9-9j86](https://github.com/advisories/GHSA-vjc7-jrh9-9j86) | CRITICAL | 9router has unauthenticated CRUD on /api/providers and Full API Key Leak via /api/usage/stats | introduced 0, last_affected 0.4.41 |  | 2026-07-06 |
| [GHSA-6g2f-w7g3-77vf](https://github.com/advisories/GHSA-6g2f-w7g3-77vf) (CVE-2026-49353) | HIGH | 9router has an Incomplete Fix: Local-Only Access Gate Bypass in 9router via Host Header SpoofING | introduced 0, last_affected 0.4.55 |  | 2026-07-02 |
| [GHSA-jphh-m39h-6gwx](https://github.com/advisories/GHSA-jphh-m39h-6gwx) (CVE-2026-49352) | CRITICAL | 9router's Hardcoded Default fallback JWT Secret Allows Authentication Bypass | introduced 0.2.21, fixed 0.4.45 | 0.4.45 | 2026-07-02 |
| [GHSA-g6g7-pvmx-m74p](https://github.com/advisories/GHSA-g6g7-pvmx-m74p) (CVE-2026-59800) | CRITICAL | 9router: Missing Authorization and OS Command Injection | introduced 0, fixed 0.4.44 | 0.4.44 | 2026-07-02 |
| [GHSA-fhh6-4qxv-rpqj](https://github.com/advisories/GHSA-fhh6-4qxv-rpqj) (CVE-2026-46339) | CRITICAL | 9router: Unauthenticated Remote Code Execution via unprotected MCP custom plugin routes | introduced 0.4.30, fixed 0.4.37 | 0.4.37 | 2026-05-19 |
| [GHSA-xrrh-p7f2-27vm](https://github.com/advisories/GHSA-xrrh-p7f2-27vm) (CVE-2026-5842) | MODERATE | decolua 9router vulnerable to authorization bypass | introduced 0, fixed 0.3.75 | 0.3.75 | 2026-04-09 |
