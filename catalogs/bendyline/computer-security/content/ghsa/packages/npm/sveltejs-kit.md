---
id: "ghsa-package-npm-sveltejs-kit"
title: "@sveltejs/kit"
aliases:
  - "npm/@sveltejs/kit"
  - "@sveltejs/kit (npm)"
  - "pkg:npm/@sveltejs/kit"
ghsaPackage:
  ecosystem: "npm"
  name: "@sveltejs/kit"
  advisories: 28
  high: 8
  moderate: 13
  low: 7
  latest: "2026-11-16"
---

# @sveltejs/kit

Security advisories reviewed by GitHub for the npm package @sveltejs/kit: 28 advisories (8 high, 13 moderate, 7 low), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40sveltejs%2Fkit>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m9j8-jcmv-hp69](../../2026/11/GHSA-m9j8-jcmv-hp69.md) (CVE-2026-128118) | HIGH | SvelteKit: Build-time server-only module import guard could fail, resulting in server secrets being statically replaced in client bundle | introduced 3.0.0, fixed 3.1.1 | 3.1.1 | 2026-11-16 |
| [GHSA-3r8g-jcqq-3p5j](../../2026/11/GHSA-3r8g-jcqq-3p5j.md) (CVE-2026-128120) | HIGH | SvelteKit: DoS while parsing form data from a remote functions \`form\` | introduced 2.42.0, fixed 3.1.1 | 3.1.1 | 2026-11-16 |
| [GHSA-6cf5-gc4q-fm3x](https://github.com/advisories/GHSA-6cf5-gc4q-fm3x) (CVE-2026-128119) | MODERATE | SvelteKit: Private \`query.batch\` functions could collide, producing unexpected parameter / function combinations | introduced 2.60.1, fixed 3.1.1 | 3.1.1 | 2026-11-16 |
| [GHSA-rqp5-r3wg-vg35](https://github.com/advisories/GHSA-rqp5-r3wg-vg35) (CVE-2026-128116) | MODERATE | SvelteKit: Protocol-relative module import during server-side route resolution allows cross-origin script execution | introduced 3.0.0, fixed 3.1.1 | 3.1.1 | 2026-11-16 |
| [GHSA-rqp5-r3wg-vg35](https://github.com/advisories/GHSA-rqp5-r3wg-vg35) (CVE-2026-128116) | MODERATE | SvelteKit: Protocol-relative module import during server-side route resolution allows cross-origin script execution | introduced 0, fixed 2.70.4 | 2.70.4 | 2026-11-16 |
| [GHSA-mw6w-2fmv-pvw3](https://github.com/advisories/GHSA-mw6w-2fmv-pvw3) (CVE-2026-128117) | MODERATE | SvelteKit: adapter-node crashes with an unhandled URIError when \`reroute\` rewrites malformed pathnames | introduced 3.0.0, fixed 3.1.1 | 3.1.1 | 2026-11-13 |
| [GHSA-mw6w-2fmv-pvw3](https://github.com/advisories/GHSA-mw6w-2fmv-pvw3) (CVE-2026-128117) | MODERATE | SvelteKit: adapter-node crashes with an unhandled URIError when \`reroute\` rewrites malformed pathnames | introduced 0, fixed 2.70.4 | 2.70.4 | 2026-11-13 |
| [GHSA-pfhg-q3qv-9q6r](https://github.com/advisories/GHSA-pfhg-q3qv-9q6r) (CVE-2026-114060) | LOW | SvelteKit: URL redirection to untrusted site via enhanced form submission | introduced 0, fixed 3.0.0 | 3.0.0 | 2026-10-23 |
| [GHSA-27mw-82g8-phjj](https://github.com/advisories/GHSA-27mw-82g8-phjj) (CVE-2026-114061) | LOW | SvelteKit : XSS via untrusted cache-control header in prerendered page | introduced 0, fixed 3.0.0 | 3.0.0 | 2026-10-23 |
| [GHSA-85pr-xr59-r75h](https://github.com/advisories/GHSA-85pr-xr59-r75h) (withdrawn) | LOW | Duplicate Advisory: SvelteKit before 3.0.0 XSS via Cache-Control Header in Prerendered Pages | introduced 0 |  | 2026-10-21 |
| [GHSA-pvhg-7v4p-f5q9](https://github.com/advisories/GHSA-pvhg-7v4p-f5q9) (withdrawn) | LOW | Duplicate Advisory: SvelteKit before 3.0.0 Open Redirect via Enhanced Form Actions | introduced 0 |  | 2026-10-21 |
| [GHSA-29g2-3rmr-qm68](https://github.com/advisories/GHSA-29g2-3rmr-qm68) (CVE-2026-66062) | MODERATE | SvelteKit: ReDoS (O(n^2)) in content negotiation — unauthenticated DoS via the Accept header | introduced 0, fixed 2.70.2 | 2.70.2 | 2026-08-07 |
| [GHSA-866w-xmhq-wj7x](https://github.com/advisories/GHSA-866w-xmhq-wj7x) | MODERATE | SvelteKit: Prototype pollution in file input deletion path in remote-function forms | introduced 0, fixed 2.69.1 | 2.69.1 | 2026-07-24 |
| [GHSA-wqjv-9729-c5q2](https://github.com/advisories/GHSA-wqjv-9729-c5q2) | MODERATE | SvelteKit: Big remote form function payloads can cause Node process to crash | introduced 0, fixed 2.69.1 | 2.69.1 | 2026-07-24 |
| [GHSA-hgv7-v322-mmgr](https://github.com/advisories/GHSA-hgv7-v322-mmgr) | MODERATE | @sveltejs/kit: \`query.batch\` cross-talk | introduced 2.38.0, fixed 2.60.1 | 2.60.1 | 2026-05-21 |
| [GHSA-3f6h-2hrp-w5wx](https://github.com/advisories/GHSA-3f6h-2hrp-w5wx) (CVE-2026-40074) | MODERATE | @sveltejs/kit: Unvalidated redirect in handle hook causes Denial-of-Service | introduced 0, fixed 2.57.1 | 2.57.1 | 2026-04-10 |
| [GHSA-2crg-3p73-43xp](https://github.com/advisories/GHSA-2crg-3p73-43xp) (CVE-2026-40073) | HIGH | @sveltejs/adapter-node has a BODY_SIZE_LIMIT bypass | introduced 0, fixed 2.57.1 | 2.57.1 | 2026-04-10 |
| [GHSA-fpg4-jhqr-589c](https://github.com/advisories/GHSA-fpg4-jhqr-589c) | LOW | SvelteKit has deserialization expansion in unvalidated \`form\` remote function leading to Denial of Service (experimental only) | introduced 2.49.0, fixed 2.53.3 | 2.53.3 | 2026-02-28 |
| [GHSA-88qp-p4qg-rqm6](https://github.com/advisories/GHSA-88qp-p4qg-rqm6) | MODERATE | CPU exhaustion in SvelteKit remote form deserialization (experimental only) | introduced 2.49.0, fixed 2.52.2 | 2.52.2 | 2026-02-19 |
| [GHSA-vrhm-gvg7-fpcf](https://github.com/advisories/GHSA-vrhm-gvg7-fpcf) | MODERATE | Memory exhaustion in SvelteKit remote form deserialization (experimental only) | introduced 2.49.0, fixed 2.52.2 | 2.52.2 | 2026-02-19 |
| [GHSA-j2f3-wq62-6q46](https://github.com/advisories/GHSA-j2f3-wq62-6q46) (CVE-2026-22803) | HIGH | @sveltejs/kit has memory amplification DoS vulnerability in Remote Functions binary form deserializer (application/x-sveltekit-formdata) | introduced 2.49.0, fixed 2.49.5 | 2.49.5 | 2026-01-15 |
| [GHSA-j62c-4x62-9r35](https://github.com/advisories/GHSA-j62c-4x62-9r35) (CVE-2025-67647) | HIGH | SvelteKit is vulnerable to denial of service and possible SSRF when using prerendering | introduced 2.19.0, fixed 2.49.5 | 2.49.5 | 2026-01-15 |
| [GHSA-6q87-84jw-cjhp](https://github.com/advisories/GHSA-6q87-84jw-cjhp) (CVE-2025-32388) | MODERATE | @sveltejs/kit vulnerable to Cross-site Scripting via tracked search_params | introduced 2.0.0, fixed 2.20.6 | 2.20.6 | 2025-04-14 |
| [GHSA-rjjv-87mx-6x3h](https://github.com/advisories/GHSA-rjjv-87mx-6x3h) (CVE-2024-53261) | LOW | @sveltejs/kit vulnerable to XSS on dev mode 404 page | introduced 0, fixed 2.8.3 | 2.8.3 | 2024-11-25 |
| [GHSA-mh2x-fcqh-fmqv](https://github.com/advisories/GHSA-mh2x-fcqh-fmqv) (CVE-2024-53262) | LOW | @sveltejs/kit has unescaped error message included on error page | introduced 0, fixed 2.8.3 | 2.8.3 | 2024-11-25 |
| [GHSA-g5m6-hxpp-fc49](https://github.com/advisories/GHSA-g5m6-hxpp-fc49) (CVE-2024-23641) | HIGH | Sending a GET or HEAD request with a body crashes SvelteKit | introduced 2.0.0, fixed 2.4.3 | 2.4.3 | 2024-01-24 |
| [GHSA-gv7g-x59x-wf8f](https://github.com/advisories/GHSA-gv7g-x59x-wf8f) (CVE-2023-29008) | HIGH | SvelteKit framework has Insufficient CSRF protection for CORS requests | introduced 0, fixed 1.15.2 | 1.15.2 | 2023-04-07 |
| [GHSA-5p75-vc5g-8rv2](https://github.com/advisories/GHSA-5p75-vc5g-8rv2) (CVE-2023-29003) | HIGH | SvelteKit vulnerable to Cross-Site Request Forgery | introduced 0, fixed 1.15.1 | 1.15.1 | 2023-04-04 |
