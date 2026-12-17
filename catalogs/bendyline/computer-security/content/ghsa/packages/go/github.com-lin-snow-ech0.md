---
id: "ghsa-package-go-github.com-lin-snow-ech0"
title: "github.com/lin-snow/ech0"
aliases:
  - "Go/github.com/lin-snow/ech0"
  - "github.com/lin-snow/ech0 (Go)"
  - "pkg:golang/github.com/lin-snow/ech0"
  - "ech0"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/lin-snow/ech0"
  advisories: 14
  high: 6
  moderate: 8
  latest: "2026-07-14"
---

# github.com/lin-snow/ech0

Security advisories reviewed by GitHub for the Go package github.com/lin-snow/ech0: 14 advisories (6 high, 8 moderate), most recently published 2026-07-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Flin-snow%2Fech0>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mqxv-9rm6-w8qc](https://github.com/advisories/GHSA-mqxv-9rm6-w8qc) | HIGH | Ech0: ParseAcceptLanguage \`\_\` separator bypass enables \~70x CPU amplification via Accept-Language header in i18n.Middleware | introduced 0 |  | 2026-07-14 |
| [GHSA-fpw6-hrg5-q5x5](https://github.com/advisories/GHSA-fpw6-hrg5-q5x5) | HIGH | ech0's acess tokens with expiry=never cannot be revoked: logout panics, delete does not blacklist JTI | introduced 0, fixed 1.4.8-0.20260503041146-eab62379c795 | 1.4.8-0.20260503041146-eab62379c795 | 2026-05-07 |
| [GHSA-8mc6-xjpr-h98x](https://github.com/advisories/GHSA-8mc6-xjpr-h98x) | HIGH | Ech0 has Server-Side Request Forgery (SSRF) via Connect Handler fetchPeerConnectInfo | introduced 0, fixed 1.4.8-0.20260503040602-091d26d2d942 | 1.4.8-0.20260503040602-091d26d2d942 | 2026-05-07 |
| [GHSA-rgj7-vg8v-j4wr](https://github.com/advisories/GHSA-rgj7-vg8v-j4wr) | MODERATE | Ech0's Unauthenticated Like Endpoint Enables Arbitrary Engagement Metric Inflation | introduced 0, fixed 1.4.8-0.20260503040728-a7e8b8e84bd1 | 1.4.8-0.20260503040728-a7e8b8e84bd1 | 2026-05-07 |
| [GHSA-69hx-63pv-f8f4](https://github.com/advisories/GHSA-69hx-63pv-f8f4) | MODERATE | Ech0 has Stored XSS via SVG Upload and Content-Type Validation Bypass in File Upload | introduced 0, fixed 4.4.3 | 4.4.3 | 2026-04-10 |
| [GHSA-r2x7-427f-rq69](https://github.com/advisories/GHSA-r2x7-427f-rq69) | MODERATE | Ech0 has SSRF via DNS Resolution Bypass in Webhook URL Validation | introduced 0, fixed 4.4.3 | 4.4.3 | 2026-04-10 |
| [GHSA-w8jj-cwmc-wgq2](https://github.com/advisories/GHSA-w8jj-cwmc-wgq2) | MODERATE | Ech0's Missing Authorization on System Logs Allows Non-Admin Information Disclosure | introduced 0, fixed 4.4.3 | 4.4.3 | 2026-04-10 |
| [GHSA-fwg7-53p4-g33c](https://github.com/advisories/GHSA-fwg7-53p4-g33c) | MODERATE | Ech0 Comment Panel Endpoints Missing RequireScopes Middleware — Scoped Access Token Bypass | introduced 0, fixed 4.4.3 | 4.4.3 | 2026-04-10 |
| [GHSA-hm2h-wwwh-g49x](https://github.com/advisories/GHSA-hm2h-wwwh-g49x) | MODERATE | Ech0 Scope Bypass: profile\:read Access Token Can Change Admin Password and Escalate to Unrestricted Session | introduced 0, fixed 4.4.3 | 4.4.3 | 2026-04-10 |
| [GHSA-cp79-9mwr-wr49](https://github.com/advisories/GHSA-cp79-9mwr-wr49) | MODERATE | Ech0: Missing authorization on dashboard log endpoints allows low-privilege users to access sensitive system logs | introduced 0, fixed 4.3.5 | 4.3.5 | 2026-04-10 |
| [GHSA-4h9q-p5j4-xvvh](https://github.com/advisories/GHSA-4h9q-p5j4-xvvh) | HIGH | Ech0: Scoped admin access tokens can bypass least-privilege controls on privileged endpoints, including backup export | introduced 0, fixed 4.3.5 | 4.3.5 | 2026-04-10 |
| [GHSA-cqgf-f4x7-g6wc](https://github.com/advisories/GHSA-cqgf-f4x7-g6wc) (CVE-2026-35037) | HIGH | Ech0: Unauthenticated SSRF in GetWebsiteTitle allows access to internal services and cloud metadata | introduced 0, fixed 1.4.8-0.20260401031029-4ca56fea5ba4 | 1.4.8-0.20260401031029-4ca56fea5ba4 | 2026-04-03 |
| [GHSA-wc4h-2348-jc3p](https://github.com/advisories/GHSA-wc4h-2348-jc3p) (CVE-2026-35036) | HIGH | Ech0 has Unauthenticated Server-Side Request Forgery in Website Preview Feature | introduced 0, fixed 1.4.8-0.20260401031029-4ca56fea5ba4 | 1.4.8-0.20260401031029-4ca56fea5ba4 | 2026-04-03 |
| [GHSA-m983-7426-5hrj](https://github.com/advisories/GHSA-m983-7426-5hrj) (CVE-2026-33638) | MODERATE | Ech0 authenticated user-list exposed data via public \`/api/allusers\` endpoint | introduced 0, fixed 1.4.8-0.20260322121226-acbf1fd71011 | 1.4.8-0.20260322121226-acbf1fd71011 | 2026-03-24 |
