---
id: "ghsa-package-crates-io-deno"
title: "deno"
aliases:
  - "crates.io/deno"
  - "deno (crates.io)"
  - "pkg:cargo/deno"
ghsaPackage:
  ecosystem: "crates.io"
  name: "deno"
  advisories: 42
  moderate: 16
  high: 21
  critical: 3
  low: 2
  latest: "2026-06-17"
---

# deno

Security advisories reviewed by GitHub for the crates.io package deno: 42 advisories (3 critical, 21 high, 16 moderate, 2 low), most recently published 2026-06-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=deno>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x2qc-cmh9-f4hf](https://github.com/advisories/GHSA-x2qc-cmh9-f4hf) (CVE-2026-55517) | MODERATE | Deno: Denial of service via non-ASCII bytes in WebSocket response headers | introduced 0, fixed 2.7.5 | 2.7.5 | 2026-06-17 |
| [GHSA-8xpq-cjcf-3wh9](https://github.com/advisories/GHSA-8xpq-cjcf-3wh9) (CVE-2026-49401) | HIGH | Deno: Permission Bypass via Unicode Normalization Mismatch on macOS (APFS) | introduced 0, fixed 2.7.14 | 2.7.14 | 2026-06-16 |
| [GHSA-968w-xfqw-vp9q](https://github.com/advisories/GHSA-968w-xfqw-vp9q) (CVE-2026-49406) | MODERATE | Deno: BYONM module resolution allows \`package.json\` main path traversal to bypass \`--allow-read\` restrictions | introduced 0, fixed 2.7.12 | 2.7.12 | 2026-06-16 |
| [GHSA-v8fw-85r8-5m23](https://github.com/advisories/GHSA-v8fw-85r8-5m23) (CVE-2026-49411) | MODERATE | Deno: Node TCPWrap numeric hostname aliases bypass --deny-net resolved-IP deny checks | introduced 0, fixed 2.8.0 | 2.8.0 | 2026-06-16 |
| [GHSA-9xg4-qhm4-g43w](https://github.com/advisories/GHSA-9xg4-qhm4-g43w) (CVE-2026-49440) | HIGH | Deno: Miller-Rabin Primality Test Allows Zero Rounds | introduced 0, fixed 2.8.1 | 2.8.1 | 2026-06-16 |
| [GHSA-7xh3-mhg9-jcw8](https://github.com/advisories/GHSA-7xh3-mhg9-jcw8) (CVE-2026-49402) | HIGH | Deno: Command Injection via spawnSync & spawn on Windows | introduced 0, fixed 2.7.10 | 2.7.10 | 2026-06-16 |
| [GHSA-4c8g-jvcx-v4hv](https://github.com/advisories/GHSA-4c8g-jvcx-v4hv) (CVE-2026-49983) | MODERATE | Deno: process.loadEnvFile() bypasses env permission checks and mutates process.env with only read access | introduced 0, fixed 2.8.1 | 2.8.1 | 2026-06-16 |
| [GHSA-83pc-3rw9-qpwj](https://github.com/advisories/GHSA-83pc-3rw9-qpwj) (CVE-2026-49860) | MODERATE | Deno: WebSocket API sandbox bypass via missing post-DNS check | introduced 0, fixed 2.8.1 | 2.8.1 | 2026-06-16 |
| [GHSA-cpgj-f7g3-2pp2](https://github.com/advisories/GHSA-cpgj-f7g3-2pp2) (CVE-2026-49859) | MODERATE | Deno: \`fetch()\` API sandbox bypass via missing DNS resolution check | introduced 0, fixed 2.8.1 | 2.8.1 | 2026-06-16 |
| [GHSA-chqv-56wv-7564](https://github.com/advisories/GHSA-chqv-56wv-7564) (CVE-2026-44726) | HIGH | Deno's TLS retry copies stale upgrade hook, risking plaintext traffic | introduced 2.0.0, fixed 2.7.8 | 2.7.8 | 2026-05-27 |
| [GHSA-4c96-w8v2-p28j](https://github.com/advisories/GHSA-4c96-w8v2-p28j) (CVE-2026-32260) | HIGH | Deno vulnerable to command Injection via incomplete shell metacharacter blocklist in node\:child_process | introduced 2.7.0, fixed 2.7.2 | 2.7.2 | 2026-03-13 |
| [GHSA-hmh4-3xvx-q5hr](https://github.com/advisories/GHSA-hmh4-3xvx-q5hr) (CVE-2026-27190) | HIGH | Deno has a Command Injection via Incomplete shell metacharacter blocklist in node\:child_process | introduced 0, fixed 2.6.8 | 2.6.8 | 2026-02-19 |
| [GHSA-m3c4-prhw-mrx6](https://github.com/advisories/GHSA-m3c4-prhw-mrx6) (CVE-2026-22864) | HIGH | Deno has an incomplete fix for command-injection prevention on Windows — case-insensitive extension bypass | introduced 0, fixed 2.5.6 | 2.5.6 | 2026-01-16 |
| [GHSA-5379-f5hf-w38v](https://github.com/advisories/GHSA-5379-f5hf-w38v) (CVE-2026-22863) | CRITICAL | Deno node\:crypto doesn't finalize cipher | introduced 0, fixed 2.6.0 | 2.6.0 | 2026-01-16 |
| [GHSA-m2gf-x3f6-8hq3](https://github.com/advisories/GHSA-m2gf-x3f6-8hq3) (CVE-2025-61787) | HIGH | Deno is Vulnerable to Command Injection on Windows During Batch File Execution | introduced 0, fixed 2.5.2 | 2.5.2 | 2025-10-08 |
| [GHSA-qq26-84mh-26j9](https://github.com/advisories/GHSA-qq26-84mh-26j9) (CVE-2025-61786) | LOW | Deno's --deny-read check does not prevent permission bypass | introduced 0, fixed 2.5.3 | 2.5.3 | 2025-10-08 |
| [GHSA-vg2r-rmgp-cgqj](https://github.com/advisories/GHSA-vg2r-rmgp-cgqj) (CVE-2025-61785) | LOW | Deno's --deny-write check does not prevent permission bypass | introduced 0, fixed 2.5.3 | 2.5.3 | 2025-10-07 |
| [GHSA-jv4x-jv3h-qff5](https://github.com/advisories/GHSA-jv4x-jv3h-qff5) (CVE-2024-21486) | MODERATE | Deno vulnerable to Exposure of Sensitive Information to an Unauthorized Actor | introduced 0, fixed 2.0.0 | 2.0.0 | 2025-06-05 |
| [GHSA-8vxj-4cph-c596](https://github.com/advisories/GHSA-8vxj-4cph-c596) (CVE-2025-48935) | MODERATE | Deno has --allow-read / --allow-write permission bypass in \`node\:sqlite\` | introduced 2.2.0, fixed 2.2.5 | 2.2.5 | 2025-06-04 |
| [GHSA-7w8p-chxq-2789](https://github.com/advisories/GHSA-7w8p-chxq-2789) (CVE-2025-48934) | MODERATE | Deno.env.toObject() ignores the variables listed in --deny-env and returns all environment variables | introduced 0, fixed 2.1.13 | 2.1.13 | 2025-06-04 |
| [GHSA-7w8p-chxq-2789](https://github.com/advisories/GHSA-7w8p-chxq-2789) (CVE-2025-48934) | MODERATE | Deno.env.toObject() ignores the variables listed in --deny-env and returns all environment variables | introduced 2.2.0, fixed 2.2.13 | 2.2.13 | 2025-06-04 |
| [GHSA-xqxc-x6p3-w683](https://github.com/advisories/GHSA-xqxc-x6p3-w683) (CVE-2025-48888) | MODERATE | Deno run with --allow-read and --deny-read flags results in allowed | introduced 1.41.3, fixed 2.1.13 | 2.1.13 | 2025-06-04 |
| [GHSA-xqxc-x6p3-w683](https://github.com/advisories/GHSA-xqxc-x6p3-w683) (CVE-2025-48888) | MODERATE | Deno run with --allow-read and --deny-read flags results in allowed | introduced 2.2.0, fixed 2.2.13 | 2.2.13 | 2025-06-04 |
| [GHSA-xqxc-x6p3-w683](https://github.com/advisories/GHSA-xqxc-x6p3-w683) (CVE-2025-48888) | MODERATE | Deno run with --allow-read and --deny-read flags results in allowed | introduced 2.3.0, fixed 2.3.2 | 2.3.2 | 2025-06-04 |
| [GHSA-2x3r-hwv5-p32x](https://github.com/advisories/GHSA-2x3r-hwv5-p32x) (CVE-2025-24015) | HIGH | Deno's AES GCM authentication tags are not verified | introduced 1.46.0, fixed 2.1.7 | 2.1.7 | 2025-06-04 |
| [GHSA-f27p-cmv8-xhm6](https://github.com/advisories/GHSA-f27p-cmv8-xhm6) (CVE-2025-21620) | HIGH | fetch: Authorization headers not dropped when redirecting cross-origin | introduced 0, last_affected 1.46.3 |  | 2025-01-06 |
| [GHSA-f27p-cmv8-xhm6](https://github.com/advisories/GHSA-f27p-cmv8-xhm6) (CVE-2025-21620) | HIGH | fetch: Authorization headers not dropped when redirecting cross-origin | introduced 2.0.0, fixed 2.1.2 | 2.1.2 | 2025-01-06 |
| [GHSA-23rx-c3g5-hv9w](https://github.com/advisories/GHSA-23rx-c3g5-hv9w) (CVE-2024-34346) | HIGH | Deno permission escalation vulnerability via open of privileged files with missing \`--deny\` flag | introduced 0, fixed 1.43.1 | 1.43.1 | 2024-05-08 |
| [GHSA-3j27-563v-28wf](https://github.com/advisories/GHSA-3j27-563v-28wf) (CVE-2024-27934) | HIGH | \*const c_void / ExternalPointer unsoundness leading to use-after-free | introduced 1.36.2, fixed 1.40.3 | 1.40.3 | 2024-03-06 |
| [GHSA-6q4w-9x56-rmwq](https://github.com/advisories/GHSA-6q4w-9x56-rmwq) (CVE-2024-27933) | HIGH | Deno arbitrary file descriptor close via \`op_node_ipc_pipe()\` leading to permission prompt bypass | introduced 1.39.0, fixed 1.39.1; versions 1.39.0 | 1.39.1 | 2024-03-06 |
| [GHSA-5frw-4rwq-xhcr](https://github.com/advisories/GHSA-5frw-4rwq-xhcr) (CVE-2024-27932) | MODERATE | Deno's improper suffix match testing for DENO_AUTH_TOKENS | introduced 1.8.0, fixed 1.40.4 | 1.40.4 | 2024-03-06 |
| [GHSA-m4pq-fv2w-6hrw](https://github.com/advisories/GHSA-m4pq-fv2w-6hrw) (CVE-2024-27936) | HIGH | Deno's deno_runtime vulnerable to interactive permission prompt spoofing via improper ANSI stripping | introduced 1.32.1, fixed 1.41.0 | 1.41.0 | 2024-03-05 |
| [GHSA-wrqv-pf6j-mqjp](https://github.com/advisories/GHSA-wrqv-pf6j-mqjp) (CVE-2024-27935) | HIGH | Deno's Node.js Compatibility Runtime has Cross-Session Data Contamination | introduced 1.35.1, fixed 1.36.3 | 1.36.3 | 2024-03-05 |
| [GHSA-hrqr-jv8w-v9jh](https://github.com/advisories/GHSA-hrqr-jv8w-v9jh) (CVE-2024-27931) | MODERATE | Insufficient permission checking in \`Deno.makeTemp\*\` APIs | introduced 0, fixed 1.41.1 | 1.41.1 | 2024-03-05 |
| [GHSA-vc52-gwm3-8v2f](https://github.com/advisories/GHSA-vc52-gwm3-8v2f) (CVE-2023-33966) | HIGH | Missing "--allow-net" permission check for built-in Node modules | introduced 1.34.0, fixed 1.34.1; versions 1.34.0 | 1.34.1 | 2023-05-31 |
| [GHSA-jc97-h3h9-7xh6](https://github.com/advisories/GHSA-jc97-h3h9-7xh6) (CVE-2023-26103) | MODERATE | Regular Expression Denial of Service in Deno.upgradeWebSocket API | introduced 1.12.0, fixed 1.31.0 | 1.31.0 | 2023-04-03 |
| [GHSA-vq67-rp93-65qf](https://github.com/advisories/GHSA-vq67-rp93-65qf) (CVE-2023-28446) | HIGH | Interactive \`run\` permission prompt spoofing via improper ANSI neutralization | introduced 1.8.0, fixed 1.31.2 | 1.31.2 | 2023-03-24 |
| [GHSA-xr9w-x6gw-c9mj](https://github.com/advisories/GHSA-xr9w-x6gw-c9mj) (withdrawn) | HIGH | Duplicate advisory: Deno vulnerable to Regular Expression Denial of Service | introduced 0, fixed 1.31.0 | 1.31.0 | 2023-02-25 |
| [GHSA-mc52-jpm2-cqh6](https://github.com/advisories/GHSA-mc52-jpm2-cqh6) (CVE-2023-22499) | HIGH | Deno is vulnerable to race condition via interactive permission prompt spoofing | introduced 1.9.0, fixed 1.29.3 | 1.29.3 | 2023-01-20 |
| [GHSA-67hm-27mx-9cg7](https://github.com/advisories/GHSA-67hm-27mx-9cg7) (CVE-2021-41641) | HIGH | Link Following in Deno | introduced 0, fixed 1.16.0 | 1.16.0 | 2022-06-13 |
| [GHSA-838h-jqp6-cf2f](https://github.com/advisories/GHSA-838h-jqp6-cf2f) (CVE-2022-24783) | CRITICAL | Sandbox bypass leading to arbitrary code execution in Deno | introduced 1.18.0, fixed 1.20.3 | 1.20.3 | 2022-03-29 |
| [GHSA-xpwj-7v8q-mcgj](https://github.com/advisories/GHSA-xpwj-7v8q-mcgj) (CVE-2021-32619) | CRITICAL | Deno's static imports inside dynamically imported modules do not adhere to permission checks | introduced 1.5.0, fixed 1.10.2 | 1.10.2 | 2021-09-23 |
