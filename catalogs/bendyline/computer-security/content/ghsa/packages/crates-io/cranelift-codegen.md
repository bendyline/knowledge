---
id: "ghsa-package-crates-io-cranelift-codegen"
title: "cranelift-codegen"
aliases:
  - "crates.io/cranelift-codegen"
  - "cranelift-codegen (crates.io)"
  - "pkg:cargo/cranelift-codegen"
ghsaPackage:
  ecosystem: "crates.io"
  name: "cranelift-codegen"
  advisories: 10
  critical: 3
  low: 3
  moderate: 3
  high: 1
  latest: "2023-03-09"
---

# cranelift-codegen

Security advisories reviewed by GitHub for the crates.io package cranelift-codegen: 10 advisories (3 critical, 1 high, 3 moderate, 3 low), most recently published 2023-03-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=cranelift-codegen>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-ff4p-7xrq-q5r8](https://github.com/advisories/GHSA-ff4p-7xrq-q5r8) (CVE-2023-26489) | CRITICAL | wasmtime vulnerable to guest-controlled out-of-bounds read/write on x86_64 | introduced 0.84.0, fixed 0.91.1 | 0.91.1 | 2023-03-09 |
| [GHSA-ff4p-7xrq-q5r8](https://github.com/advisories/GHSA-ff4p-7xrq-q5r8) (CVE-2023-26489) | CRITICAL | wasmtime vulnerable to guest-controlled out-of-bounds read/write on x86_64 | introduced 0.92.0, fixed 0.92.1 | 0.92.1 | 2023-03-09 |
| [GHSA-ff4p-7xrq-q5r8](https://github.com/advisories/GHSA-ff4p-7xrq-q5r8) (CVE-2023-26489) | CRITICAL | wasmtime vulnerable to guest-controlled out-of-bounds read/write on x86_64 | introduced 0.93.0, fixed 0.93.1 | 0.93.1 | 2023-03-09 |
| [GHSA-xm67-587q-r2vw](https://github.com/advisories/GHSA-xm67-587q-r2vw) (CVE-2023-27477) | LOW | wasmtime vulnerable to miscompilation of \`i8x16.select\` with the same inputs on x86_64 | introduced 0.88.0, fixed 0.91.1 | 0.91.1 | 2023-03-09 |
| [GHSA-xm67-587q-r2vw](https://github.com/advisories/GHSA-xm67-587q-r2vw) (CVE-2023-27477) | LOW | wasmtime vulnerable to miscompilation of \`i8x16.select\` with the same inputs on x86_64 | introduced 0.92.0, fixed 0.92.1 | 0.92.1 | 2023-03-09 |
| [GHSA-xm67-587q-r2vw](https://github.com/advisories/GHSA-xm67-587q-r2vw) (CVE-2023-27477) | LOW | wasmtime vulnerable to miscompilation of \`i8x16.select\` with the same inputs on x86_64 | introduced 0.93.0, fixed 0.93.1 | 0.93.1 | 2023-03-09 |
| [GHSA-7f6x-jwh5-m9r4](https://github.com/advisories/GHSA-7f6x-jwh5-m9r4) (CVE-2022-31169) | MODERATE | Cranelift vulnerable to miscompilation of constant values in division on AArch64 | introduced 0, fixed 0.85.2 | 0.85.2 | 2022-07-21 |
| [GHSA-5fhj-g3p3-pq9g](https://github.com/advisories/GHSA-5fhj-g3p3-pq9g) (CVE-2022-31146) | MODERATE | Wasmtime vulnerable to Use After Free with \`externref\`s | introduced 0.84.0, fixed 0.85.2 | 0.85.2 | 2022-07-20 |
| [GHSA-jqwc-c49r-4w2x](https://github.com/advisories/GHSA-jqwc-c49r-4w2x) (CVE-2022-31104) | MODERATE | Miscompilation of \`i8x16.swizzle\` and \`select\` with v128 inputs | introduced 0, fixed 0.85.1 | 0.85.1 | 2022-06-29 |
| [GHSA-hpqh-2wqx-7qp5](https://github.com/advisories/GHSA-hpqh-2wqx-7qp5) (CVE-2021-32629) | HIGH | Memory access due to code generation flaw in Cranelift module | introduced 0, fixed 0.73.1 | 0.73.1 | 2021-08-25 |
