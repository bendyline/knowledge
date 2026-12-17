---
id: "ghsa-package-npm-nuxt"
title: "nuxt"
aliases:
  - "npm/nuxt"
  - "nuxt (npm)"
  - "pkg:npm/nuxt"
ghsaPackage:
  ecosystem: "npm"
  name: "nuxt"
  advisories: 54
  low: 12
  moderate: 28
  high: 12
  critical: 2
  latest: "2026-11-16"
---

# nuxt

Security advisories reviewed by GitHub for the npm package nuxt: 54 advisories (2 critical, 12 high, 28 moderate, 12 low), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=nuxt>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hf59-9xwc-2g4p](https://github.com/advisories/GHSA-hf59-9xwc-2g4p) (CVE-2026-128076) | LOW | Nuxt: Colliding island props can share one \`/\_\_nuxt_island\` path (incomplete fix for CVE-2026-46342) | introduced 4.4.6, fixed 4.6.4 | 4.6.4 | 2026-11-16 |
| [GHSA-hf59-9xwc-2g4p](https://github.com/advisories/GHSA-hf59-9xwc-2g4p) (CVE-2026-128076) | LOW | Nuxt: Colliding island props can share one \`/\_\_nuxt_island\` path (incomplete fix for CVE-2026-46342) | introduced 3.21.6 |  | 2026-11-16 |
| [GHSA-96x6-fvhx-49hg](https://github.com/advisories/GHSA-96x6-fvhx-49hg) (CVE-2026-128075) | MODERATE | Nuxt exposes the message and data of unhandled errors thrown during server rendering | introduced 4.0.0, fixed 4.6.4 | 4.6.4 | 2026-11-16 |
| [GHSA-96x6-fvhx-49hg](https://github.com/advisories/GHSA-96x6-fvhx-49hg) (CVE-2026-128075) | MODERATE | Nuxt exposes the message and data of unhandled errors thrown during server rendering | introduced 3.0.0 |  | 2026-11-16 |
| [GHSA-r9jc-w898-3fv6](https://github.com/advisories/GHSA-r9jc-w898-3fv6) (CVE-2026-128074) | MODERATE | Nuxt payload URL generation has quadratic cost for repeated slashes in the request path | introduced 4.6.0, fixed 4.6.4 | 4.6.4 | 2026-11-16 |
| [GHSA-f3x9-2chm-73c8](https://github.com/advisories/GHSA-f3x9-2chm-73c8) (CVE-2026-128071) | MODERATE | Nuxt: Incomplete fix for GHSA-6gq8-jgmh-3ffp: an encoded slash (\`%2F\`) in the request path bypasses route rules on catch-all page routes | introduced 4.0.0, fixed 4.6.4 | 4.6.4 | 2026-11-16 |
| [GHSA-f3x9-2chm-73c8](https://github.com/advisories/GHSA-f3x9-2chm-73c8) (CVE-2026-128071) | MODERATE | Nuxt: Incomplete fix for GHSA-6gq8-jgmh-3ffp: an encoded slash (\`%2F\`) in the request path bypasses route rules on catch-all page routes | introduced 3.0.0 |  | 2026-11-16 |
| [GHSA-9v7c-q64q-vv33](https://github.com/advisories/GHSA-9v7c-q64q-vv33) (CVE-2026-119200) | MODERATE | Nuxt: Dot segments in the request path bypass \`server/middleware\` path checks and server route rules on page routes | introduced 4.6.0, fixed 4.6.3 | 4.6.3 | 2026-10-30 |
| [GHSA-vjh5-4x84-xrqp](https://github.com/advisories/GHSA-vjh5-4x84-xrqp) (CVE-2026-114132) | MODERATE | Nuxt: Server-side route rules (\`redirect\`, \`headers\`, \`proxy\`, \`ssr\`) are skipped for case-variant paths when routing is case-insensitive | introduced 4.0.0, fixed 4.6.2 | 4.6.2 | 2026-10-22 |
| [GHSA-vjh5-4x84-xrqp](https://github.com/advisories/GHSA-vjh5-4x84-xrqp) (CVE-2026-114132) | MODERATE | Nuxt: Server-side route rules (\`redirect\`, \`headers\`, \`proxy\`, \`ssr\`) are skipped for case-variant paths when routing is case-insensitive | introduced 3.0.0 |  | 2026-10-22 |
| [GHSA-xfq5-w38q-pc2x](https://github.com/advisories/GHSA-xfq5-w38q-pc2x) (CVE-2026-114133) | MODERATE | Nuxt server islands render \`useHeadSafe\` input without sanitisation | introduced 3.13.0, fixed 4.6.2 | 4.6.2 | 2026-10-22 |
| [GHSA-jjm6-p2m9-9w4x](https://github.com/advisories/GHSA-jjm6-p2m9-9w4x) (CVE-2026-114130) | LOW | Nuxt: Incomplete fix for GHSA-934w-87qh-qr26: a \`javascript:\` URL prefixed with an ASCII control character executes from \`\<NuxtLink\>\` when \`pages\` is disabled | introduced 0, fixed 4.6.0 | 4.6.0 | 2026-10-22 |
| [GHSA-6gq8-jgmh-3ffp](https://github.com/advisories/GHSA-6gq8-jgmh-3ffp) (CVE-2026-114131) | MODERATE | Nuxt: Route rules are matched against the raw request path, so a percent-encoded segment can bypass \`appMiddleware\` on dynamic and catch-all routes | introduced 4.0.0, fixed 4.4.4 | 4.4.4 | 2026-10-22 |
| [GHSA-6gq8-jgmh-3ffp](https://github.com/advisories/GHSA-6gq8-jgmh-3ffp) (CVE-2026-114131) | MODERATE | Nuxt: Route rules are matched against the raw request path, so a percent-encoded segment can bypass \`appMiddleware\` on dynamic and catch-all routes | introduced 3.11.0, fixed 3.21.4 | 3.21.4 | 2026-10-22 |
| [GHSA-4jjw-pwvw-q6w3](https://github.com/advisories/GHSA-4jjw-pwvw-q6w3) (withdrawn) | MODERATE | Duplicate Advisory: Nuxt dev server discloses project root and workspace UUID via the Chrome DevTools workspace endpoint | introduced 4.4.7 |  | 2026-08-11 |
| [GHSA-7c4v-fwgw-9rf7](https://github.com/advisories/GHSA-7c4v-fwgw-9rf7) (CVE-2026-72744) | MODERATE | Nuxt dev server discloses project root and workspace UUID via the Chrome DevTools workspace endpoint | introduced 4.4.7, fixed 4.5.1 | 4.5.1 | 2026-08-07 |
| [GHSA-7c4v-fwgw-9rf7](https://github.com/advisories/GHSA-7c4v-fwgw-9rf7) (CVE-2026-72744) | MODERATE | Nuxt dev server discloses project root and workspace UUID via the Chrome DevTools workspace endpoint | introduced 3.21.7, fixed 3.21.10 | 3.21.10 | 2026-08-07 |
| [GHSA-9pgf-384g-p7mv](https://github.com/advisories/GHSA-9pgf-384g-p7mv) (CVE-2026-71321) | HIGH | Nuxt: Unauthenticated CPU exhaustion parsing and hashing the Nuxt island endpoint body before hash validation | introduced 4.0.0, fixed 4.5.1 | 4.5.1 | 2026-08-05 |
| [GHSA-9pgf-384g-p7mv](https://github.com/advisories/GHSA-9pgf-384g-p7mv) (CVE-2026-71321) | HIGH | Nuxt: Unauthenticated CPU exhaustion parsing and hashing the Nuxt island endpoint body before hash validation | introduced 3.1.0, fixed 3.21.10 | 3.21.10 | 2026-08-05 |
| [GHSA-9473-5f9j-94wq](https://github.com/advisories/GHSA-9473-5f9j-94wq) (CVE-2026-71320) | HIGH | Nuxt: Server-Side Remote Code Execution via Runtime Template Injection in Nuxt Server Island Props | introduced 4.0.0, fixed 4.5.1 | 4.5.1 | 2026-08-05 |
| [GHSA-9473-5f9j-94wq](https://github.com/advisories/GHSA-9473-5f9j-94wq) (CVE-2026-71320) | HIGH | Nuxt: Server-Side Remote Code Execution via Runtime Template Injection in Nuxt Server Island Props | introduced 3.4.0, fixed 3.21.10 | 3.21.10 | 2026-08-05 |
| [GHSA-48hr-524c-v5w3](https://github.com/advisories/GHSA-48hr-524c-v5w3) (CVE-2026-71318) | MODERATE | Nuxt: Unauthorized Component Instantiation via Server Island Props | introduced 4.0.0, fixed 4.5.1 | 4.5.1 | 2026-08-05 |
| [GHSA-48hr-524c-v5w3](https://github.com/advisories/GHSA-48hr-524c-v5w3) (CVE-2026-71318) | MODERATE | Nuxt: Unauthorized Component Instantiation via Server Island Props | introduced 3.1.0, fixed 3.21.10 | 3.21.10 | 2026-08-05 |
| [GHSA-wm8w-6qjm-cv43](https://github.com/advisories/GHSA-wm8w-6qjm-cv43) (CVE-2026-71316) | HIGH | Nuxt runtime payload cache discloses another user's SSR data across users and to unauthenticated clients | introduced 4.4.0, fixed 4.5.1 | 4.5.1 | 2026-08-05 |
| [GHSA-hxvh-4h3w-prp9](https://github.com/advisories/GHSA-hxvh-4h3w-prp9) (CVE-2026-71315) | HIGH | Nuxt route rules silently dropped for mixed-case paths, bypassing appMiddleware auth gates (incomplete fix for CVE-2026-53721) | introduced 4.4.7, fixed 4.5.1 | 4.5.1 | 2026-08-05 |
| [GHSA-hxvh-4h3w-prp9](https://github.com/advisories/GHSA-hxvh-4h3w-prp9) (CVE-2026-71315) | HIGH | Nuxt route rules silently dropped for mixed-case paths, bypassing appMiddleware auth gates (incomplete fix for CVE-2026-53721) | introduced 3.21.7, fixed 3.21.10 | 3.21.10 | 2026-08-05 |
| [GHSA-hxcr-hm88-mpq6](https://github.com/advisories/GHSA-hxcr-hm88-mpq6) (CVE-2026-71314) | HIGH | Nuxt: Unauthenticated out-of-memory crash via unbounded v-for expansion in island rendering | introduced 4.0.0, fixed 4.5.1 | 4.5.1 | 2026-08-05 |
| [GHSA-hxcr-hm88-mpq6](https://github.com/advisories/GHSA-hxcr-hm88-mpq6) (CVE-2026-71314) | HIGH | Nuxt: Unauthenticated out-of-memory crash via unbounded v-for expansion in island rendering | introduced 3.1.0, fixed 3.21.10 | 3.21.10 | 2026-08-05 |
| [GHSA-2x6f-57hp-86fx](https://github.com/advisories/GHSA-2x6f-57hp-86fx) (withdrawn) | MODERATE | Duplicate Advisory: Nuxt dev server vite-node IPC socket is world-connectable on Linux | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-23 |
| [GHSA-xppm-jmw6-fhmf](https://github.com/advisories/GHSA-xppm-jmw6-fhmf) (withdrawn) | LOW | Duplicate Advisory: Cross-site scripting via \<NoScript\> slot content in Nuxt's head components | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-20 |
| [GHSA-xppm-jmw6-fhmf](https://github.com/advisories/GHSA-xppm-jmw6-fhmf) (withdrawn) | LOW | Duplicate Advisory: Cross-site scripting via \<NoScript\> slot content in Nuxt's head components | introduced 0, fixed 3.21.7 | 3.21.7 | 2026-06-20 |
| [GHSA-m3q2-p4fw-w38m](https://github.com/advisories/GHSA-m3q2-p4fw-w38m) (CVE-2026-56317) | LOW | Cross-site scripting via \<NoScript\> slot content in Nuxt's head components | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-16 |
| [GHSA-m3q2-p4fw-w38m](https://github.com/advisories/GHSA-m3q2-p4fw-w38m) (CVE-2026-56317) | LOW | Cross-site scripting via \<NoScript\> slot content in Nuxt's head components | introduced 0, fixed 3.21.7 | 3.21.7 | 2026-06-16 |
| [GHSA-934w-87qh-qr26](https://github.com/advisories/GHSA-934w-87qh-qr26) (CVE-2026-53722) | MODERATE | Nuxt: Reflected XSS in \`\<NuxtLink\>\` via unsanitised \`javascript:\` or \`data:\` URL | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-16 |
| [GHSA-934w-87qh-qr26](https://github.com/advisories/GHSA-934w-87qh-qr26) (CVE-2026-53722) | MODERATE | Nuxt: Reflected XSS in \`\<NuxtLink\>\` via unsanitised \`javascript:\` or \`data:\` URL | introduced 3.0.0, fixed 3.21.7 | 3.21.7 | 2026-06-16 |
| [GHSA-534h-c3cw-v3h9](https://github.com/advisories/GHSA-534h-c3cw-v3h9) (CVE-2026-56301) | MODERATE | Nuxt dev server vite-node IPC socket is world-connectable on Linux | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-16 |
| [GHSA-534h-c3cw-v3h9](https://github.com/advisories/GHSA-534h-c3cw-v3h9) (CVE-2026-56301) | MODERATE | Nuxt dev server vite-node IPC socket is world-connectable on Linux | introduced 3.18.0, fixed 3.21.7 | 3.21.7 | 2026-06-16 |
| [GHSA-mm7m-92g8-7m47](https://github.com/advisories/GHSA-mm7m-92g8-7m47) (CVE-2026-53721) | HIGH | Nuxt: Route-rule middleware bypass via case-sensitivity mismatch between vue-router and the routeRules matcher | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-16 |
| [GHSA-mm7m-92g8-7m47](https://github.com/advisories/GHSA-mm7m-92g8-7m47) (CVE-2026-53721) | HIGH | Nuxt: Route-rule middleware bypass via case-sensitivity mismatch between vue-router and the routeRules matcher | introduced 3.11.0, fixed 3.21.7 | 3.21.7 | 2026-06-16 |
| [GHSA-c9cv-mq2m-ppp3](https://github.com/advisories/GHSA-c9cv-mq2m-ppp3) (CVE-2026-56326) | MODERATE | Nuxt: URL-handling weaknesses in \`navigateTo\` and \`reloadNuxtApp\`: SSR open redirect, client-side script execution via the \`open\` option, and protocol-relative bypass in \`reloadNuxtApp\` | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2026-06-16 |
| [GHSA-c9cv-mq2m-ppp3](https://github.com/advisories/GHSA-c9cv-mq2m-ppp3) (CVE-2026-56326) | MODERATE | Nuxt: URL-handling weaknesses in \`navigateTo\` and \`reloadNuxtApp\`: SSR open redirect, client-side script execution via the \`open\` option, and protocol-relative bypass in \`reloadNuxtApp\` | introduced 3.5.0, fixed 3.21.7 | 3.21.7 | 2026-06-16 |
| [GHSA-rq7w-g337-39qq](https://github.com/advisories/GHSA-rq7w-g337-39qq) | LOW | Nuxt: Dev server discloses project absolute path and persistent workspace UUID via \`/.well-known/appspecific/com.chrome.devtools.json\` | introduced 4.0.0-alpha.1, fixed 4.4.7 | 4.4.7 | 2026-06-15 |
| [GHSA-hg3f-28rg-4jxj](https://github.com/advisories/GHSA-hg3f-28rg-4jxj) (CVE-2026-47200) | MODERATE | Nuxt's route middleware is not enforced when rendering \`.server.vue\` pages via \`/\_\_nuxt_island/page\_\*\` | introduced 3.11.0, fixed 3.21.6 | 3.21.6 | 2026-05-29 |
| [GHSA-hg3f-28rg-4jxj](https://github.com/advisories/GHSA-hg3f-28rg-4jxj) (CVE-2026-47200) | MODERATE | Nuxt's route middleware is not enforced when rendering \`.server.vue\` pages via \`/\_\_nuxt_island/page\_\*\` | introduced 4.0.0-alpha.1, fixed 4.4.6 | 4.4.6 | 2026-05-29 |
| [GHSA-g8wj-3cr3-6w7v](https://github.com/advisories/GHSA-g8wj-3cr3-6w7v) (CVE-2026-46342) | LOW | Nuxt: \`\_\_nuxt_island\` endpoint does not bind responses to request props, enabling shared-cache poisoning | introduced 3.1.0, fixed 3.21.6 | 3.21.6 | 2026-05-19 |
| [GHSA-g8wj-3cr3-6w7v](https://github.com/advisories/GHSA-g8wj-3cr3-6w7v) (CVE-2026-46342) | LOW | Nuxt: \`\_\_nuxt_island\` endpoint does not bind responses to request props, enabling shared-cache poisoning | introduced 4.0.0-alpha.1, fixed 4.4.6 | 4.4.6 | 2026-05-19 |
| [GHSA-fx6j-w5w5-h468](https://github.com/advisories/GHSA-fx6j-w5w5-h468) (CVE-2026-45669) | MODERATE | Nuxt: Reflected XSS in \`navigateTo()\` external redirect | introduced 3.4.3, fixed 3.21.6 | 3.21.6 | 2026-05-19 |
| [GHSA-fx6j-w5w5-h468](https://github.com/advisories/GHSA-fx6j-w5w5-h468) (CVE-2026-45669) | MODERATE | Nuxt: Reflected XSS in \`navigateTo()\` external redirect | introduced 4.0.0-alpha.1, fixed 4.4.6 | 4.4.6 | 2026-05-19 |
| [GHSA-p6jq-8vc4-79f6](https://github.com/advisories/GHSA-p6jq-8vc4-79f6) (CVE-2025-59414) | LOW | Nuxt has Client-Side Path Traversal in Nuxt Island Payload Revival | introduced 3.6.0, fixed 3.19.0 | 3.19.0 | 2025-09-17 |
| [GHSA-p6jq-8vc4-79f6](https://github.com/advisories/GHSA-p6jq-8vc4-79f6) (CVE-2025-59414) | LOW | Nuxt has Client-Side Path Traversal in Nuxt Island Payload Revival | introduced 4.0.0, fixed 4.1.0 | 4.1.0 | 2025-09-17 |
| [GHSA-jvhm-gjrh-3h93](https://github.com/advisories/GHSA-jvhm-gjrh-3h93) (CVE-2025-27415) | HIGH | Nuxt allows DOS via cache poisoning with payload rendering response | introduced 3.0.0, fixed 3.16.0 | 3.16.0 | 2025-03-19 |
| [GHSA-v784-fjjh-f8r4](https://github.com/advisories/GHSA-v784-fjjh-f8r4) (CVE-2024-34344) | CRITICAL | Nuxt vulnerable to remote code execution via the browser when running the test locally | introduced 3.4.0, fixed 3.12.4 | 3.12.4 | 2024-08-05 |
| [GHSA-vf6r-87q4-2vjf](https://github.com/advisories/GHSA-vf6r-87q4-2vjf) (CVE-2024-34343) | MODERATE | nuxt vulnerable to Cross-site Scripting in navigateTo if used after SSR | introduced 0, fixed 3.12.4 | 3.12.4 | 2024-08-05 |
| [GHSA-gc34-5v43-h7v8](https://github.com/advisories/GHSA-gc34-5v43-h7v8) (CVE-2023-3224) | CRITICAL | nuxt Code Injection vulnerability | introduced 3.4.0, fixed 3.4.3 | 3.4.3 | 2023-06-13 |
