---
id: "ghsa-package-npm-nuxt-rspack-builder"
title: "@nuxt/rspack-builder"
aliases:
  - "npm/@nuxt/rspack-builder"
  - "@nuxt/rspack-builder (npm)"
  - "pkg:npm/@nuxt/rspack-builder"
ghsaPackage:
  ecosystem: "npm"
  name: "@nuxt/rspack-builder"
  advisories: 7
  low: 2
  moderate: 5
  latest: "2026-11-16"
---

# @nuxt/rspack-builder

Security advisories reviewed by GitHub for the npm package @nuxt/rspack-builder: 7 advisories (5 moderate, 2 low), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40nuxt%2Frspack-builder>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x2wv-5868-p7v2](https://github.com/advisories/GHSA-x2wv-5868-p7v2) (CVE-2026-128072) | LOW | @nuxt/webpack-builder and @nuxt/rspack-builder dev server serves built source to DNS rebinding pages | introduced 4.0.0, fixed 4.6.4 | 4.6.4 | 2026-11-16 |
| [GHSA-x2wv-5868-p7v2](https://github.com/advisories/GHSA-x2wv-5868-p7v2) (CVE-2026-128072) | LOW | @nuxt/webpack-builder and @nuxt/rspack-builder dev server serves built source to DNS rebinding pages | introduced 3.12.2 |  | 2026-11-16 |
| [GHSA-x6qj-4h56-5rj5](https://github.com/advisories/GHSA-x6qj-4h56-5rj5) (CVE-2026-49993) | MODERATE | @nuxt/webpack-builder and @nuxt/rspack-builder dev server same-origin check bypassed when Sec-Fetch-Site, Origin, and Referer are all absent (incomplete fix for GHSA-6m52-m754-pw2g) | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-16 |
| [GHSA-x6qj-4h56-5rj5](https://github.com/advisories/GHSA-x6qj-4h56-5rj5) (CVE-2026-49993) | MODERATE | @nuxt/webpack-builder and @nuxt/rspack-builder dev server same-origin check bypassed when Sec-Fetch-Site, Origin, and Referer are all absent (incomplete fix for GHSA-6m52-m754-pw2g) | introduced 3.15.4, fixed 3.21.7 | 3.21.7 | 2026-06-16 |
| [GHSA-6m52-m754-pw2g](https://github.com/advisories/GHSA-6m52-m754-pw2g) (CVE-2026-45670) | MODERATE | Nuxt: Dev server exposes built source over LAN to malicious sites (incomplete fix for GHSA-4gf7-ff8x-hq99) | introduced 3.15.4, fixed 3.21.6 | 3.21.6 | 2026-05-19 |
| [GHSA-6m52-m754-pw2g](https://github.com/advisories/GHSA-6m52-m754-pw2g) (CVE-2026-45670) | MODERATE | Nuxt: Dev server exposes built source over LAN to malicious sites (incomplete fix for GHSA-4gf7-ff8x-hq99) | introduced 4.0.0-alpha.1, fixed 4.4.6 | 4.4.6 | 2026-05-19 |
| [GHSA-4gf7-ff8x-hq99](https://github.com/advisories/GHSA-4gf7-ff8x-hq99) (CVE-2025-24361) | MODERATE | Opening a malicious website while running a Nuxt dev server could allow read-only access to code | introduced 3.12.2, fixed 3.15.3 | 3.15.3 | 2025-01-27 |
