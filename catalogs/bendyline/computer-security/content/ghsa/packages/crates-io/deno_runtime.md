---
id: "ghsa-package-crates-io-deno_runtime"
title: "deno_runtime"
aliases:
  - "crates.io/deno_runtime"
  - "deno_runtime (crates.io)"
  - "pkg:cargo/deno_runtime"
ghsaPackage:
  ecosystem: "crates.io"
  name: "deno_runtime"
  advisories: 6
  moderate: 2
  high: 3
  critical: 1
  latest: "2025-06-04"
---

# deno_runtime

Security advisories reviewed by GitHub for the crates.io package deno_runtime: 6 advisories (1 critical, 3 high, 2 moderate), most recently published 2025-06-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=deno_runtime>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7w8p-chxq-2789](https://github.com/advisories/GHSA-7w8p-chxq-2789) (CVE-2025-48934) | MODERATE | Deno.env.toObject() ignores the variables listed in --deny-env and returns all environment variables | introduced 0, fixed 0.212.0 | 0.212.0 | 2025-06-04 |
| [GHSA-xqxc-x6p3-w683](https://github.com/advisories/GHSA-xqxc-x6p3-w683) (CVE-2025-48888) | MODERATE | Deno run with --allow-read and --deny-read flags results in allowed | introduced 0.150.0, fixed 0.212.0 | 0.212.0 | 2025-06-04 |
| [GHSA-m4pq-fv2w-6hrw](https://github.com/advisories/GHSA-m4pq-fv2w-6hrw) (CVE-2024-27936) | HIGH | Deno's deno_runtime vulnerable to interactive permission prompt spoofing via improper ANSI stripping | introduced 0.103.0, fixed 0.147.0 | 0.147.0 | 2024-03-05 |
| [GHSA-vc52-gwm3-8v2f](https://github.com/advisories/GHSA-vc52-gwm3-8v2f) (CVE-2023-33966) | HIGH | Missing "--allow-net" permission check for built-in Node modules | introduced 0.114.0, fixed 0.115.0; versions 0.114.0 | 0.115.0 | 2023-05-31 |
| [GHSA-vq67-rp93-65qf](https://github.com/advisories/GHSA-vq67-rp93-65qf) (CVE-2023-28446) | HIGH | Interactive \`run\` permission prompt spoofing via improper ANSI neutralization | introduced 1.8.0, fixed 1.31.2 | 1.31.2 | 2023-03-24 |
| [GHSA-c25x-cm9x-qqgx](https://github.com/advisories/GHSA-c25x-cm9x-qqgx) (CVE-2023-28445) | CRITICAL | Deno improperly handles resizable ArrayBuffer | introduced 0.102.0, fixed 0.103.0; versions 0.102.0 | 0.103.0 | 2023-03-23 |
