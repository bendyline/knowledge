---
id: "ghsa-package-go-github.com-gotenberg-gotenberg-v8"
title: "github.com/gotenberg/gotenberg/v8"
aliases:
  - "Go/github.com/gotenberg/gotenberg/v8"
  - "github.com/gotenberg/gotenberg/v8 (Go)"
  - "pkg:golang/github.com/gotenberg/gotenberg/v8"
  - "gotenberg"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/gotenberg/gotenberg/v8"
  advisories: 20
  high: 13
  moderate: 4
  critical: 3
  latest: "2026-06-18"
---

# github.com/gotenberg/gotenberg/v8

Security advisories reviewed by GitHub for the Go package github.com/gotenberg/gotenberg/v8: 20 advisories (3 critical, 13 high, 4 moderate), most recently published 2026-06-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgotenberg%2Fgotenberg%2Fv8>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2mrg-35hw-x3x9](https://github.com/advisories/GHSA-2mrg-35hw-x3x9) (CVE-2026-55229) | HIGH | Gotenberg: SSRF via LibreOffice document processing | introduced 0, fixed 8.34.0 | 8.34.0 | 2026-06-18 |
| [GHSA-vp73-vjw8-8f32](https://github.com/advisories/GHSA-vp73-vjw8-8f32) (CVE-2026-45742) | HIGH | Gotenberg has a Race Condition via Multipart \`downloadFrom\` Handling | introduced 8.10.0, fixed 8.33.0 | 8.33.0 | 2026-05-29 |
| [GHSA-86m8-88fq-xfxp](https://github.com/advisories/GHSA-86m8-88fq-xfxp) (CVE-2026-45741) | HIGH | Gotenberg has an SSRF deny-list bypass in IsPublicIP via IPv6 6to4 / NAT64 / site-local prefixes | introduced 0, last_affected 8.32.0 |  | 2026-05-29 |
| [GHSA-hwc4-gmrw-5222](https://github.com/advisories/GHSA-hwc4-gmrw-5222) (CVE-2026-44829) | HIGH | Gotenberg has path traversal in zip entry name via Windows-style separators in upload filename | introduced 0, fixed 8.33.0 | 8.33.0 | 2026-05-29 |
| [GHSA-chwh-f6gm-r836](https://github.com/advisories/GHSA-chwh-f6gm-r836) (CVE-2026-42595) | HIGH | Gotenberg: Server-Side Request Forgery via Chromium URL Endpoint with Redirect-Based Deny-List Bypass | introduced 0, fixed 8.32.0 | 8.32.0 | 2026-05-11 |
| [GHSA-g924-cjx7-2rjw](https://github.com/advisories/GHSA-g924-cjx7-2rjw) (CVE-2026-42597) | MODERATE | Gotenberg allows Chromium URL conversion routes to read arbitrary files under /tmp via file:// scheme | introduced 0, fixed 8.32.0 | 8.32.0 | 2026-05-07 |
| [GHSA-4vmc-gm8v-m35h](https://github.com/advisories/GHSA-4vmc-gm8v-m35h) (CVE-2026-42596) | CRITICAL | Gotenberg vulnerable to unauthenticated SSRF via default deny-list bypass in downloadFrom and webhook | introduced 0, fixed 8.32.0 | 8.32.0 | 2026-05-07 |
| [GHSA-r33j-c622-r6qp](https://github.com/advisories/GHSA-r33j-c622-r6qp) (CVE-2026-42594) | HIGH | Gotenberg has an unauthenticated denial of service via echo.Context pool reuse in webhook async goroutine | introduced 0, fixed 8.32.0 | 8.32.0 | 2026-05-07 |
| [GHSA-3cv5-q585-h563](https://github.com/advisories/GHSA-3cv5-q585-h563) (CVE-2026-42593) | MODERATE | Gotenberg has arbitrary PDF read via stampExpression and watermarkExpression in merge, split, and convert routes | introduced 0, last_affected 8.31.0 |  | 2026-05-07 |
| [GHSA-2pmr-289p-44r3](https://github.com/advisories/GHSA-2pmr-289p-44r3) (CVE-2026-42592) | MODERATE | Gotenberg's DNS rebinding bypasses SSRF validation on Chromium URL conversion routes | introduced 0, last_affected 8.31.0 |  | 2026-05-07 |
| [GHSA-rm4c-xj6x-49mw](https://github.com/advisories/GHSA-rm4c-xj6x-49mw) (CVE-2026-42591) | HIGH | Gotenberg has a Server-Side Request Forgery (SSRF) Issue | introduced 0, last_affected 8.31.0 |  | 2026-05-07 |
| [GHSA-7v3r-m9c8-r855](https://github.com/advisories/GHSA-7v3r-m9c8-r855) (CVE-2026-42590) | HIGH | Gotenberg's ExifTool group-prefix syntax bypasses dangerous-tag blocklist | introduced 0, last_affected 8.29.1 |  | 2026-05-07 |
| [GHSA-rqgh-gxv4-6657](https://github.com/advisories/GHSA-rqgh-gxv4-6657) (CVE-2026-42589) | CRITICAL | Gotenberg has Unauthenticated RCE via ExifTool Metadata Key Injection | versions 8.29.1 |  | 2026-05-07 |
| [GHSA-62p3-hvxx-fxg4](https://github.com/advisories/GHSA-62p3-hvxx-fxg4) (CVE-2026-40893) | HIGH | Gotenberg has an ExifTool Dangerous Tag Blocklist Bypass via Group-Prefixed Tag Names that Allows Arbitrary File Rename and Move | introduced 0, last_affected 8.30.1 |  | 2026-05-04 |
| [GHSA-q7r4-hc83-hf2q](https://github.com/advisories/GHSA-q7r4-hc83-hf2q) (CVE-2026-40281) | CRITICAL | Gotenberg has ExifTool stdin argument injection via metadata value newlines (bypass of key sanitization fix) | introduced 0, fixed 8.31.0 | 8.31.0 | 2026-04-30 |
| [GHSA-5vh4-rgv7-p9g4](https://github.com/advisories/GHSA-5vh4-rgv7-p9g4) (CVE-2026-39383) | MODERATE | Gotenberg Vulnerable to Unauthenticated SSRF via Unfiltered Webhook URL | introduced 8.29.1, fixed 8.31.0 | 8.31.0 | 2026-04-30 |
| [GHSA-5q7p-7jgv-ww56](https://github.com/advisories/GHSA-5q7p-7jgv-ww56) (CVE-2026-40280) | HIGH | Gotenberg has case-insensitive URL scheme that bypasses webhook and downloadFrom deny-list SSRF protection | introduced 0, fixed 8.31.0 | 8.31.0 | 2026-04-30 |
| [GHSA-qmwh-9m9c-h36m](https://github.com/advisories/GHSA-qmwh-9m9c-h36m) | HIGH | Gotenberg has incomplete fix for ExifTool arbitrary file write: case-insensitive bypass and missing HardLink/SymLink tags | introduced 0, fixed 8.30.0 | 8.30.0 | 2026-04-07 |
| [GHSA-fmwg-qcqh-m992](https://github.com/advisories/GHSA-fmwg-qcqh-m992) (CVE-2026-35458) | HIGH | Gotenberg Vulnerable to ReDoS via extraHttpHeaders scope feature | introduced 0, fixed 8.30.0 | 8.30.0 | 2026-04-07 |
| [GHSA-jjwv-57xh-xr6r](https://github.com/advisories/GHSA-jjwv-57xh-xr6r) (CVE-2026-27018) | HIGH | Gotenberg has Chromium deny-list bypass via case-insensitive URL scheme (bypass of GHSA-rh2x-ccvw-q7r3) | introduced 0, fixed 8.29.0 | 8.29.0 | 2026-03-30 |
