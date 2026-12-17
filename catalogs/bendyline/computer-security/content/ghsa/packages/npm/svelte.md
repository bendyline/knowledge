---
id: "ghsa-package-npm-svelte"
title: "svelte"
aliases:
  - "npm/svelte"
  - "svelte (npm)"
  - "pkg:npm/svelte"
ghsaPackage:
  ecosystem: "npm"
  name: "svelte"
  advisories: 14
  moderate: 13
  high: 1
  latest: "2026-05-14"
---

# svelte

Security advisories reviewed by GitHub for the npm package svelte: 14 advisories (1 high, 13 moderate), most recently published 2026-05-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=svelte>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f3cj-j4f6-wq85](https://github.com/advisories/GHSA-f3cj-j4f6-wq85) | MODERATE | Svelte: SSR XSS via Insecure Promise Serialization in hydratable | introduced 5.46.0, fixed 5.55.7 | 5.55.7 | 2026-05-14 |
| [GHSA-rcqx-6q8c-2c42](https://github.com/advisories/GHSA-rcqx-6q8c-2c42) (CVE-2026-42573) | MODERATE | Svelte Vulnerable to XSS via DOM Clobbering of Internal Framework State | introduced 0, fixed 5.55.7 | 5.55.7 | 2026-05-14 |
| [GHSA-9rmh-mm8f-r9h6](https://github.com/advisories/GHSA-9rmh-mm8f-r9h6) (CVE-2026-42567) | MODERATE | Svelte: ReDoS in \`\<svelte\:element\>\` Tag Validation | introduced 5.51.5, fixed 5.55.7 | 5.55.7 | 2026-05-14 |
| [GHSA-pr6f-5x2q-rwfp](https://github.com/advisories/GHSA-pr6f-5x2q-rwfp) (CVE-2026-42599) | MODERATE | Svelte SSR vulnerable to cross-site scripting via spread attributes | introduced 0, fixed 5.55.7 | 5.55.7 | 2026-05-14 |
| [GHSA-qgvg-pr8v-6rr3](https://github.com/advisories/GHSA-qgvg-pr8v-6rr3) (CVE-2026-27902) | MODERATE | Svelte: XSS via HTML Comment Injection in SSR Error Boundary Hydration Markers | introduced 5.53.0, fixed 5.53.5 | 5.53.5 | 2026-02-26 |
| [GHSA-phwv-c562-gvmh](https://github.com/advisories/GHSA-phwv-c562-gvmh) (CVE-2026-27901) | MODERATE | Svelte vulnerable to XSS during SSR with contenteditable \`bind\:innerText\` and \`bind\:textContent\` | introduced 0, fixed 5.53.5 | 5.53.5 | 2026-02-26 |
| [GHSA-crpf-4hrx-3jrp](https://github.com/advisories/GHSA-crpf-4hrx-3jrp) (CVE-2026-27125) | MODERATE | Svelte SSR attribute spreading includes inherited properties from prototype chain | introduced 0, fixed 5.51.5 | 5.51.5 | 2026-02-19 |
| [GHSA-m56q-vw4c-c2cp](https://github.com/advisories/GHSA-m56q-vw4c-c2cp) (CVE-2026-27122) | MODERATE | Svelte SSR does not validate dynamic element tag names in \`\<svelte\:element\>\` | introduced 0, fixed 5.51.5 | 5.51.5 | 2026-02-19 |
| [GHSA-f7gr-6p89-r883](https://github.com/advisories/GHSA-f7gr-6p89-r883) (CVE-2026-27121) | MODERATE | Svelte affected by cross-site scripting via spread attributes in Svelte SSR | introduced 0, fixed 5.51.5 | 5.51.5 | 2026-02-19 |
| [GHSA-h7h7-mm68-gmrc](https://github.com/advisories/GHSA-h7h7-mm68-gmrc) (CVE-2026-27119) | MODERATE | Svelte affected by XSS in SSR \`\<option\>\` element | introduced 5.39.3, fixed 5.51.5 | 5.51.5 | 2026-02-19 |
| [GHSA-gw32-9rmw-qwww](https://github.com/advisories/GHSA-gw32-9rmw-qwww) | HIGH | svelte is vulnerable to XSS with textarea bind\:value | introduced 3.0.0, fixed 3.59.2 | 3.59.2 | 2026-01-16 |
| [GHSA-6738-r8g5-qwp3](https://github.com/advisories/GHSA-6738-r8g5-qwp3) (CVE-2025-15265) | MODERATE | svelte vulnerable to Cross-site Scripting | introduced 5.46.0, fixed 5.46.4 | 5.46.4 | 2026-01-15 |
| [GHSA-8266-84wp-wv5c](https://github.com/advisories/GHSA-8266-84wp-wv5c) (CVE-2024-45047) | MODERATE | Svelte has a potential mXSS vulnerability due to improper HTML escaping | introduced 0, fixed 4.2.19 | 4.2.19 | 2024-08-30 |
| [GHSA-wv8q-r932-8hc7](https://github.com/advisories/GHSA-wv8q-r932-8hc7) (CVE-2022-25875) | MODERATE | Svelte vulnerable to XSS when using objects during server-side rendering | introduced 0, fixed 3.49.0 | 3.49.0 | 2022-07-13 |
