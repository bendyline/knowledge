---
id: "ghsa-package-npm-ep_etherpad-lite"
title: "ep_etherpad-lite"
aliases:
  - "npm/ep_etherpad-lite"
  - "ep_etherpad-lite (npm)"
  - "pkg:npm/ep_etherpad-lite"
ghsaPackage:
  ecosystem: "npm"
  name: "ep_etherpad-lite"
  advisories: 7
  critical: 2
  high: 1
  moderate: 4
  latest: "2026-11-20"
---

# ep_etherpad-lite

Security advisories reviewed by GitHub for the npm package ep_etherpad-lite: 7 advisories (2 critical, 1 high, 4 moderate), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=ep_etherpad-lite>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mc8w-wjhw-45x5](../../2026/11/GHSA-mc8w-wjhw-45x5.md) (CVE-2026-114516) | CRITICAL | Etherpad: Pre-auth arbitrary file read | introduced 1.8.14, fixed 3.3.3 | 3.3.3 | 2026-11-20 |
| [GHSA-2jp7-wwpg-3p9w](https://github.com/advisories/GHSA-2jp7-wwpg-3p9w) (CVE-2026-55090) | HIGH | Etherpad has stored XSS in HTML export via unescaped attribute-pool values | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-08-17 |
| [GHSA-92hr-gmr6-h8cp](https://github.com/advisories/GHSA-92hr-gmr6-h8cp) | MODERATE | Etherpad addressed weak token RNG, login timing, plugin path handling, API request handling | introduced 0, fixed 3.3.0 | 3.3.0 | 2026-08-17 |
| [GHSA-vqfp-p66c-xrp9](https://github.com/advisories/GHSA-vqfp-p66c-xrp9) (CVE-2026-55088) | MODERATE | ep_etherpad-lite: Device-to-device author-token transfer endpoint is replayable, never expires, and exposes the cleartext author token | introduced 2.6.0, fixed 3.1.0 | 3.1.0 | 2026-08-13 |
| [GHSA-2jwf-f4xq-f24h](https://github.com/advisories/GHSA-2jwf-f4xq-f24h) (CVE-2026-55086) | MODERATE | ep_etherpad-lite: Import/export uses Math.random() for temp file paths; predictable paths on shared /tmp enable symlink-based file overwrite | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-08-13 |
| [GHSA-fjgc-3mj7-8rg8](https://github.com/advisories/GHSA-fjgc-3mj7-8rg8) (CVE-2026-55087) | MODERATE | ep_etherpad-lite: Cache-poisoning Cross-site Scripting and Open Redirect via x-proxy-path Header | introduced 2.1.0, fixed 3.1.0 | 3.1.0 | 2026-08-13 |
| [GHSA-mvmv-rq2j-97p2](https://github.com/advisories/GHSA-mvmv-rq2j-97p2) (CVE-2018-6835) | CRITICAL | Etherpad Lite Access Restriction Bypass | introduced 0, fixed 1.6.3 | 1.6.3 | 2022-05-13 |
