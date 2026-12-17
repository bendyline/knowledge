---
id: "ghsa-package-npm-nuxt-nitro-server"
title: "@nuxt/nitro-server"
aliases:
  - "npm/@nuxt/nitro-server"
  - "@nuxt/nitro-server (npm)"
  - "pkg:npm/@nuxt/nitro-server"
ghsaPackage:
  ecosystem: "npm"
  name: "@nuxt/nitro-server"
  advisories: 12
  low: 4
  moderate: 8
  latest: "2026-11-16"
---

# @nuxt/nitro-server

Security advisories reviewed by GitHub for the npm package @nuxt/nitro-server: 12 advisories (8 moderate, 4 low), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40nuxt%2Fnitro-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hf59-9xwc-2g4p](https://github.com/advisories/GHSA-hf59-9xwc-2g4p) (CVE-2026-128076) | LOW | Nuxt: Colliding island props can share one \`/\_\_nuxt_island\` path (incomplete fix for CVE-2026-46342) | introduced 4.4.6, fixed 4.6.4 | 4.6.4 | 2026-11-16 |
| [GHSA-hf59-9xwc-2g4p](https://github.com/advisories/GHSA-hf59-9xwc-2g4p) (CVE-2026-128076) | LOW | Nuxt: Colliding island props can share one \`/\_\_nuxt_island\` path (incomplete fix for CVE-2026-46342) | introduced 3.21.6 |  | 2026-11-16 |
| [GHSA-f3x9-2chm-73c8](https://github.com/advisories/GHSA-f3x9-2chm-73c8) (CVE-2026-128071) | MODERATE | Nuxt: Incomplete fix for GHSA-6gq8-jgmh-3ffp: an encoded slash (\`%2F\`) in the request path bypasses route rules on catch-all page routes | introduced 4.2.0, fixed 4.6.4 | 4.6.4 | 2026-11-16 |
| [GHSA-f3x9-2chm-73c8](https://github.com/advisories/GHSA-f3x9-2chm-73c8) (CVE-2026-128071) | MODERATE | Nuxt: Incomplete fix for GHSA-6gq8-jgmh-3ffp: an encoded slash (\`%2F\`) in the request path bypasses route rules on catch-all page routes | introduced 3.20.0 |  | 2026-11-16 |
| [GHSA-r99w-jh2x-3mg9](https://github.com/advisories/GHSA-r99w-jh2x-3mg9) (CVE-2026-128077) | MODERATE | Nuxt: Incomplete fix for GHSA-9v7c-q64q-vv33: a leading \`//\` in the request path bypasses \`server/middleware\` path checks and server route rules on page routes | introduced 4.6.0, fixed 4.6.4 | 4.6.4 | 2026-11-13 |
| [GHSA-9v7c-q64q-vv33](https://github.com/advisories/GHSA-9v7c-q64q-vv33) (CVE-2026-119200) | MODERATE | Nuxt: Dot segments in the request path bypass \`server/middleware\` path checks and server route rules on page routes | introduced 4.6.0, fixed 4.6.3 | 4.6.3 | 2026-10-30 |
| [GHSA-vjh5-4x84-xrqp](https://github.com/advisories/GHSA-vjh5-4x84-xrqp) (CVE-2026-114132) | MODERATE | Nuxt: Server-side route rules (\`redirect\`, \`headers\`, \`proxy\`, \`ssr\`) are skipped for case-variant paths when routing is case-insensitive | introduced 4.2.0, fixed 4.6.2 | 4.6.2 | 2026-10-22 |
| [GHSA-vjh5-4x84-xrqp](https://github.com/advisories/GHSA-vjh5-4x84-xrqp) (CVE-2026-114132) | MODERATE | Nuxt: Server-side route rules (\`redirect\`, \`headers\`, \`proxy\`, \`ssr\`) are skipped for case-variant paths when routing is case-insensitive | introduced 3.20.0 |  | 2026-10-22 |
| [GHSA-hg3f-28rg-4jxj](https://github.com/advisories/GHSA-hg3f-28rg-4jxj) (CVE-2026-47200) | MODERATE | Nuxt's route middleware is not enforced when rendering \`.server.vue\` pages via \`/\_\_nuxt_island/page\_\*\` | introduced 3.20.0, fixed 3.21.6 | 3.21.6 | 2026-05-29 |
| [GHSA-hg3f-28rg-4jxj](https://github.com/advisories/GHSA-hg3f-28rg-4jxj) (CVE-2026-47200) | MODERATE | Nuxt's route middleware is not enforced when rendering \`.server.vue\` pages via \`/\_\_nuxt_island/page\_\*\` | introduced 4.2.0, fixed 4.4.6 | 4.4.6 | 2026-05-29 |
| [GHSA-g8wj-3cr3-6w7v](https://github.com/advisories/GHSA-g8wj-3cr3-6w7v) (CVE-2026-46342) | LOW | Nuxt: \`\_\_nuxt_island\` endpoint does not bind responses to request props, enabling shared-cache poisoning | introduced 3.20.0, fixed 3.21.6 | 3.21.6 | 2026-05-19 |
| [GHSA-g8wj-3cr3-6w7v](https://github.com/advisories/GHSA-g8wj-3cr3-6w7v) (CVE-2026-46342) | LOW | Nuxt: \`\_\_nuxt_island\` endpoint does not bind responses to request props, enabling shared-cache poisoning | introduced 4.2.0, fixed 4.4.6 | 4.4.6 | 2026-05-19 |
