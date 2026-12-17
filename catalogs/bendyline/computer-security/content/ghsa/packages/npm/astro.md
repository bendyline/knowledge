---
id: "ghsa-package-npm-astro"
title: "astro"
aliases:
  - "npm/astro"
  - "astro (npm)"
  - "pkg:npm/astro"
ghsaPackage:
  ecosystem: "npm"
  name: "astro"
  advisories: 33
  low: 7
  moderate: 18
  critical: 1
  high: 7
  latest: "2026-11-13"
---

# astro

Security advisories reviewed by GitHub for the npm package astro: 33 advisories (1 critical, 7 high, 18 moderate, 7 low), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=astro>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mh32-jxcr-mh9f](https://github.com/advisories/GHSA-mh32-jxcr-mh9f) (CVE-2026-126361) | LOW | Astro: XSS via attribute injection in dynamic tag names | introduced 0, fixed 7.4.5 | 7.4.5 | 2026-11-13 |
| [GHSA-r3h5-4585-7x3w](https://github.com/advisories/GHSA-r3h5-4585-7x3w) (CVE-2026-126364) | MODERATE | Astro: Image endpoint in @astrojs/node can read files from a case-variant sibling of the output directory on case-sensitive filesystems | introduced 5.14.3, fixed 7.4.7 | 7.4.7 | 2026-11-13 |
| [GHSA-98hj-9722-w3j8](https://github.com/advisories/GHSA-98hj-9722-w3j8) (CVE-2026-114128) | MODERATE | Astro: Reflected/Stored XSS via unescaped \<script\>/\<style\> tag content in JSX/MDX rendering | introduced 0, fixed 7.3.2 | 7.3.2 | 2026-10-22 |
| [GHSA-mpr7-6m5w-76rw](https://github.com/advisories/GHSA-mpr7-6m5w-76rw) (CVE-2026-114127) | LOW | Astro: Arbitrary CSS injection in Astro View Transitions | introduced 7.1.0, fixed 7.3.3 | 7.3.3 | 2026-10-22 |
| [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) | CRITICAL | Astro: Remote code execution through AVIF image optimization | introduced 0, fixed 7.2.8 | 7.2.8 | 2026-09-08 |
| [GHSA-376h-93r7-7g6f](https://github.com/advisories/GHSA-376h-93r7-7g6f) (CVE-2026-84376) | MODERATE | Astro: Authorization bypass from missing path-segment boundary check when stripping the configured base | introduced 0, fixed 7.2.4 | 7.2.4 | 2026-09-08 |
| [GHSA-8mv7-9c27-98vc](https://github.com/advisories/GHSA-8mv7-9c27-98vc) (CVE-2026-73423) | MODERATE | Astro: composable \`astro/hono\` pipeline bypasses \`security.checkOrigin\` when \`middleware()\` is absent or misordered | introduced 7.0.0, fixed 7.0.6 | 7.0.6 | 2026-07-20 |
| [GHSA-f48w-9m4c-m7f5](https://github.com/advisories/GHSA-f48w-9m4c-m7f5) (CVE-2026-59729) | MODERATE | Astro: XSS via unescaped spread attribute names in renderHTMLElement (incomplete fix for CVE-2026-54298) | introduced 0, fixed 7.0.6 | 7.0.6 | 2026-07-20 |
| [GHSA-7pw4-f3q4-r2p2](https://github.com/advisories/GHSA-7pw4-f3q4-r2p2) (CVE-2026-59727) | LOW | Astro: Cross-site scripting via unescaped transition:\* directive values on hydrated islands | introduced 3.10.0, fixed 7.0.4 | 7.0.4 | 2026-07-20 |
| [GHSA-vj59-8hwv-xxmv](https://github.com/advisories/GHSA-vj59-8hwv-xxmv) (CVE-2026-59731) | HIGH | Astro: Authorization Bypass via Decode Iteration Limit and Rewrite Path Canonicalization Mismatch | introduced 6.4.7, fixed 6.4.8 | 6.4.8 | 2026-07-20 |
| [GHSA-4g3v-8h47-v7g6](https://github.com/advisories/GHSA-4g3v-8h47-v7g6) (CVE-2026-73422) | MODERATE | Astro: Reflected XSS via unescaped View Transition animation properties | introduced 2.9.0, fixed 7.1.0 | 7.1.0 | 2026-07-20 |
| [GHSA-jrpj-wcv7-9fh9](https://github.com/advisories/GHSA-jrpj-wcv7-9fh9) (CVE-2026-54298) | MODERATE | Astro: XSS via Unescaped Attribute Names in Spread Props | introduced 0, fixed 6.4.6 | 6.4.6 | 2026-06-16 |
| [GHSA-2pvr-wf23-7pc7](https://github.com/advisories/GHSA-2pvr-wf23-7pc7) (CVE-2026-54299) | HIGH | Astro: Host header SSRF in prerendered error page fetch | introduced 0, fixed 6.4.6 | 6.4.6 | 2026-06-16 |
| [GHSA-8hv8-536x-4wqp](https://github.com/advisories/GHSA-8hv8-536x-4wqp) (CVE-2026-50146) | HIGH | Astro: Reflected XSS via unescaped slot name | introduced 0, fixed 6.3.3 | 6.3.3 | 2026-06-16 |
| [GHSA-xr5h-phrj-8vxv](https://github.com/advisories/GHSA-xr5h-phrj-8vxv) (CVE-2026-45028) | LOW | Astro: Server island encrypted parameters vulnerable to cross-component replay | introduced 0, fixed 6.1.10 | 6.1.10 | 2026-05-13 |
| [GHSA-j687-52p2-xcff](https://github.com/advisories/GHSA-j687-52p2-xcff) (CVE-2026-41067) | MODERATE | Astro: XSS in define\:vars via incomplete \</script\> tag sanitization | introduced 0, fixed 6.1.6 | 6.1.6 | 2026-04-21 |
| [GHSA-g735-7g2w-hh3f](https://github.com/advisories/GHSA-g735-7g2w-hh3f) (CVE-2026-33769) | LOW | Astro: Remote allowlist bypass via unanchored matchPathname wildcard | introduced 2.10.10, fixed 5.18.1 | 5.18.1 | 2026-03-26 |
| [GHSA-whqg-ppgf-wp8c](https://github.com/advisories/GHSA-whqg-ppgf-wp8c) (CVE-2025-66202) | MODERATE | Astro has an Authentication Bypass via Double URL Encoding, a bypass for CVE-2025-64765 | introduced 0, fixed 5.15.8 | 5.15.8 | 2025-12-08 |
| [GHSA-fvmw-cj7j-j39q](https://github.com/advisories/GHSA-fvmw-cj7j-j39q) (CVE-2025-65019) | MODERATE | Astro Cloudflare adapter has Stored Cross-site Scripting vulnerability in /\_image endpoint | introduced 0, fixed 5.15.9 | 5.15.9 | 2025-11-19 |
| [GHSA-ggxq-hp9w-j794](https://github.com/advisories/GHSA-ggxq-hp9w-j794) (CVE-2025-64765) | MODERATE | Astro's middleware authentication checks based on url.pathname can be bypassed via url encoded values | introduced 0, fixed 5.15.8 | 5.15.8 | 2025-11-19 |
| [GHSA-wrwg-2hg8-v723](https://github.com/advisories/GHSA-wrwg-2hg8-v723) (CVE-2025-64764) | HIGH | Astro vulnerable to reflected XSS via the server islands feature | introduced 0, fixed 5.15.8 | 5.15.8 | 2025-11-19 |
| [GHSA-x3h8-62x9-952g](https://github.com/advisories/GHSA-x3h8-62x9-952g) (CVE-2025-64757) | LOW | Astro Development Server has Arbitrary Local File Read | introduced 0, fixed 5.14.3 | 5.14.3 | 2025-11-19 |
| [GHSA-hr2q-hp5q-x767](https://github.com/advisories/GHSA-hr2q-hp5q-x767) (CVE-2025-64525) | MODERATE | Astro vulnerable to URL manipulation via headers, leading to middleware and CVE-2025-61925 bypass | introduced 2.16.0, fixed 5.15.5 | 5.15.5 | 2025-11-13 |
| [GHSA-w2vj-39qv-7vh7](https://github.com/advisories/GHSA-w2vj-39qv-7vh7) (CVE-2025-64745) | LOW | Astro development server error page is vulnerable to reflected Cross-site Scripting | introduced 5.2.0, fixed 5.15.6 | 5.15.6 | 2025-11-13 |
| [GHSA-qcpr-679q-rhm2](https://github.com/advisories/GHSA-qcpr-679q-rhm2) (CVE-2025-59837) | HIGH | Astro's bypass of image proxy domain validation leads to SSRF and potential XSS | introduced 5.13.4, fixed 5.13.10 | 5.13.10 | 2025-10-28 |
| [GHSA-5ff5-9fcw-vg88](https://github.com/advisories/GHSA-5ff5-9fcw-vg88) (CVE-2025-61925) | MODERATE | Astro's \`X-Forwarded-Host\` is reflected without validation | introduced 0, fixed 5.14.3 | 5.14.3 | 2025-10-10 |
| [GHSA-xf8x-j4p2-f749](https://github.com/advisories/GHSA-xf8x-j4p2-f749) (CVE-2025-55303) | MODERATE | Astro allows unauthorized third-party images in \_image endpoint | introduced 5.0.0-alpha.0, fixed 5.13.2 | 5.13.2 | 2025-08-19 |
| [GHSA-xf8x-j4p2-f749](https://github.com/advisories/GHSA-xf8x-j4p2-f749) (CVE-2025-55303) | MODERATE | Astro allows unauthorized third-party images in \_image endpoint | introduced 0, fixed 4.16.19 | 4.16.19 | 2025-08-19 |
| [GHSA-cq8c-xv66-36gw](https://github.com/advisories/GHSA-cq8c-xv66-36gw) (CVE-2025-54793) | MODERATE | Astros's duplicate trailing slash feature leads to an open redirection security issue | introduced 5.2.0, fixed 5.12.8 | 5.12.8 | 2025-08-07 |
| [GHSA-49w6-73cw-chjr](https://github.com/advisories/GHSA-49w6-73cw-chjr) (CVE-2024-56159) | HIGH | Astro's server source code is exposed to the public if sourcemaps are enabled | introduced 5.0.0-alpha.0, fixed 5.0.8 | 5.0.8 | 2024-12-19 |
| [GHSA-49w6-73cw-chjr](https://github.com/advisories/GHSA-49w6-73cw-chjr) (CVE-2024-56159) | HIGH | Astro's server source code is exposed to the public if sourcemaps are enabled | introduced 0, fixed 4.16.18 | 4.16.18 | 2024-12-19 |
| [GHSA-c4pw-33h3-35xw](https://github.com/advisories/GHSA-c4pw-33h3-35xw) (CVE-2024-56140) | MODERATE | Atro CSRF Middleware Bypass (security.checkOrigin) | introduced 0, fixed 4.16.17 | 4.16.17 | 2024-12-18 |
| [GHSA-m85w-3h95-hcf9](https://github.com/advisories/GHSA-m85w-3h95-hcf9) (CVE-2024-47885) | MODERATE | DOM Clobbering Gadget found in astro's client-side router that leads to XSS | introduced 3.0.0, fixed 4.16.1 | 4.16.1 | 2024-10-14 |
