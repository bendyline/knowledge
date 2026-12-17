---
id: "ghsa-package-npm-webpack"
title: "webpack"
aliases:
  - "npm/webpack"
  - "webpack (npm)"
  - "pkg:npm/webpack"
ghsaPackage:
  ecosystem: "npm"
  name: "webpack"
  advisories: 4
  low: 2
  moderate: 1
  critical: 1
  latest: "2026-02-05"
---

# webpack

Security advisories reviewed by GitHub for the npm package webpack: 4 advisories (1 critical, 1 moderate, 2 low), most recently published 2026-02-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=webpack>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8fgc-7cc6-rx7x](https://github.com/advisories/GHSA-8fgc-7cc6-rx7x) (CVE-2025-68458) | LOW | webpack buildHttp: allowedUris allow-list bypass via URL userinfo (@) leading to build-time SSRF behavior | introduced 5.49.0, fixed 5.104.1 | 5.104.1 | 2026-02-05 |
| [GHSA-38r7-794h-5758](https://github.com/advisories/GHSA-38r7-794h-5758) (CVE-2025-68157) | LOW | webpack buildHttp HttpUriPlugin allowedUris bypass via HTTP redirects → SSRF + cache persistence | introduced 5.49.0, fixed 5.104.0 | 5.104.0 | 2026-02-05 |
| [GHSA-4vvj-4cpr-p986](https://github.com/advisories/GHSA-4vvj-4cpr-p986) (CVE-2024-43788) | MODERATE | Webpack's AutoPublicPathRuntimeModule has a DOM Clobbering Gadget that leads to XSS | introduced 5.0.0-alpha.0, fixed 5.94.0 | 5.94.0 | 2024-08-27 |
| [GHSA-hc6q-2mpp-qw7j](https://github.com/advisories/GHSA-hc6q-2mpp-qw7j) (CVE-2023-28154) | CRITICAL | Cross-realm object access in Webpack 5 | introduced 5.0.0, fixed 5.76.0 | 5.76.0 | 2023-03-13 |
