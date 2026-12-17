---
id: "ghsa-package-npm-nyariv-sandboxjs"
title: "@nyariv/sandboxjs"
aliases:
  - "npm/@nyariv/sandboxjs"
  - "@nyariv/sandboxjs (npm)"
  - "pkg:npm/@nyariv/sandboxjs"
ghsaPackage:
  ecosystem: "npm"
  name: "@nyariv/sandboxjs"
  advisories: 14
  critical: 10
  moderate: 3
  high: 1
  latest: "2026-05-11"
---

# @nyariv/sandboxjs

Security advisories reviewed by GitHub for the npm package @nyariv/sandboxjs: 14 advisories (10 critical, 1 high, 3 moderate), most recently published 2026-05-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40nyariv%2Fsandboxjs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-g8f2-4f4f-5jqw](https://github.com/advisories/GHSA-g8f2-4f4f-5jqw) (CVE-2026-43898) | CRITICAL | SandboxJS has a sandbox escape via Function.caller leakage of internal call op | introduced 0, fixed 0.9.6 | 0.9.6 | 2026-05-11 |
| [GHSA-hg73-4w7g-q96w](https://github.com/advisories/GHSA-hg73-4w7g-q96w) (CVE-2026-34217) | MODERATE | SandboxJS: Sandbox Escape via Prop Object Leak in New Handler | introduced 0, fixed 0.8.36 | 0.8.36 | 2026-04-03 |
| [GHSA-8pfc-jjgw-6g26](https://github.com/advisories/GHSA-8pfc-jjgw-6g26) (CVE-2026-34211) | MODERATE | SandboxJS: Stack overflow DoS via deeply nested expressions in recursive descent parser | introduced 0, fixed 0.8.36 | 0.8.36 | 2026-04-03 |
| [GHSA-2gg9-6p7w-6cpj](https://github.com/advisories/GHSA-2gg9-6p7w-6cpj) (CVE-2026-34208) | CRITICAL | SandboxJS: Sandbox integrity escape | introduced 0, fixed 0.8.36 | 0.8.36 | 2026-04-03 |
| [GHSA-7p5m-xrh7-769r](https://github.com/advisories/GHSA-7p5m-xrh7-769r) (CVE-2026-32723) | MODERATE | SandboxJS has an execution-quota bypass (cross-sandbox currentTicks race) in SandboxJS timers | introduced 0, fixed 0.8.35 | 0.8.35 | 2026-03-16 |
| [GHSA-6r9f-759j-hjgv](https://github.com/advisories/GHSA-6r9f-759j-hjgv) (CVE-2026-26954) | CRITICAL | SandboxJS affected by a Sandbox Escape | introduced 0, fixed 0.8.34 | 0.8.34 | 2026-03-13 |
| [GHSA-ww7g-4gwx-m7wj](https://github.com/advisories/GHSA-ww7g-4gwx-m7wj) (CVE-2026-25881) | CRITICAL | @nyariv/sandboxjs has host prototype pollution from sandbox via array intermediary (sandbox escape) | introduced 0, fixed 0.8.31 | 0.8.31 | 2026-02-10 |
| [GHSA-7x3h-rm86-3342](https://github.com/advisories/GHSA-7x3h-rm86-3342) (CVE-2026-25641) | CRITICAL | @nyariv/sandboxjs vulnerable to sandbox escape via TOCTOU bug on keys in property accesses | introduced 0, fixed 0.8.29 | 0.8.29 | 2026-02-05 |
| [GHSA-66h4-qj4x-38xp](https://github.com/advisories/GHSA-66h4-qj4x-38xp) (CVE-2026-25587) | CRITICAL | @nyariv/sandboxjs has a Sandbox Escape vulnerability | introduced 0, fixed 0.8.29 | 0.8.29 | 2026-02-05 |
| [GHSA-jjpw-65fv-8g48](https://github.com/advisories/GHSA-jjpw-65fv-8g48) (CVE-2026-25586) | CRITICAL | @nyariv/sandboxjs has Sandbox Escape via Prototype Whitelist Bypass and Host Prototype Pollution | introduced 0, fixed 0.8.29 | 0.8.29 | 2026-02-05 |
| [GHSA-58jh-xv4v-pcx4](https://github.com/advisories/GHSA-58jh-xv4v-pcx4) (CVE-2026-25520) | CRITICAL | @nyariv/sandboxjs has a Sandbox Escape issue | introduced 0, fixed 0.8.29 | 0.8.29 | 2026-02-05 |
| [GHSA-9p4w-fq8m-2hp7](https://github.com/advisories/GHSA-9p4w-fq8m-2hp7) (CVE-2026-25142) | CRITICAL | SandboxJS Vulnerable to Prototype Pollution -\> Sandbox Escape -\> RCE | introduced 0, fixed 0.8.27 | 0.8.27 | 2026-02-02 |
| [GHSA-wxhw-j4hc-fmq6](https://github.com/advisories/GHSA-wxhw-j4hc-fmq6) (CVE-2026-23830) | CRITICAL | SandboxJS has Sandbox Escape via Unprotected AsyncFunction Constructor | introduced 0, fixed 0.8.26 | 0.8.26 | 2026-01-27 |
| [GHSA-9qm3-6qrr-c76m](https://github.com/advisories/GHSA-9qm3-6qrr-c76m) (CVE-2025-34146) | HIGH | @nyariv/sandboxjs has Prototype Pollution vulnerability that may lead to RCE | introduced 0, fixed 0.8.24 | 0.8.24 | 2025-07-31 |
