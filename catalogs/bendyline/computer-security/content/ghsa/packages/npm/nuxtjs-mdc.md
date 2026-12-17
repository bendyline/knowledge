---
id: "ghsa-package-npm-nuxtjs-mdc"
title: "@nuxtjs/mdc"
aliases:
  - "npm/@nuxtjs/mdc"
  - "@nuxtjs/mdc (npm)"
  - "pkg:npm/@nuxtjs/mdc"
ghsaPackage:
  ecosystem: "npm"
  name: "@nuxtjs/mdc"
  advisories: 3
  high: 2
  critical: 1
  latest: "2026-09-16"
---

# @nuxtjs/mdc

Security advisories reviewed by GitHub for the npm package @nuxtjs/mdc: 3 advisories (1 critical, 2 high), most recently published 2026-09-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40nuxtjs%2Fmdc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mxm6-v9r6-r94c](https://github.com/advisories/GHSA-mxm6-v9r6-r94c) (CVE-2026-63671) | HIGH | @nuxtjs/mdc's URL sanitizer misses SVG xlink\:href and data\:text/html, allowing XSS from untrusted markdown at the default configuration | introduced 0, fixed 0.22.1 | 0.22.1 | 2026-09-16 |
| [GHSA-cj6r-rrr9-fg82](https://github.com/advisories/GHSA-cj6r-rrr9-fg82) (CVE-2025-54075) | HIGH | Nuxt MDC has an XSS vulnerability in markdown rendering that bypasses HTML filtering | introduced 0, fixed 0.17.2 | 0.17.2 | 2025-07-20 |
| [GHSA-j82m-pc2v-2484](https://github.com/advisories/GHSA-j82m-pc2v-2484) (CVE-2025-24981) | CRITICAL | Parsed HTML anchor links in Markdown provided to parseMarkdown can result in XSS in @nuxtjs/mdc | introduced 0, fixed 0.13.3 | 0.13.3 | 2025-02-06 |
