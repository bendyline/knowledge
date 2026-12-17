---
id: "ghsa-package-crates-io-cargo"
title: "cargo"
aliases:
  - "crates.io/cargo"
  - "cargo (crates.io)"
  - "pkg:cargo/cargo"
ghsaPackage:
  ecosystem: "crates.io"
  name: "cargo"
  advisories: 10
  moderate: 4
  low: 4
  high: 2
  latest: "2026-06-26"
---

# cargo

Security advisories reviewed by GitHub for the crates.io package cargo: 10 advisories (2 high, 4 moderate, 4 low), most recently published 2026-06-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=cargo>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jq42-7mfv-hm57](https://github.com/advisories/GHSA-jq42-7mfv-hm57) (CVE-2026-5223) | MODERATE | Cargo crates in third party registries can override the cached source of other crates | introduced 0, fixed 0.97.0 | 0.97.0 | 2026-06-26 |
| [GHSA-p688-r7jv-fm6f](https://github.com/advisories/GHSA-p688-r7jv-fm6f) (CVE-2026-5222) | LOW | Cargo can be coerced to share credentials between registries | introduced 0, fixed 0.97.0 | 0.97.0 | 2026-06-26 |
| [GHSA-wrrj-h57r-vx9p](https://github.com/advisories/GHSA-wrrj-h57r-vx9p) (CVE-2023-40030) | LOW | Malicious dependencies can inject arbitrary JavaScript into cargo-generated timing reports | introduced 1.60.0, fixed 1.72 | 1.72 | 2023-08-24 |
| [GHSA-j3xp-wfr4-hx87](https://github.com/advisories/GHSA-j3xp-wfr4-hx87) (CVE-2023-38497) | HIGH | Cargo not respecting umask when extracting crate archives | introduced 0, fixed 0.72.2 | 0.72.2 | 2023-08-03 |
| [GHSA-r5w3-xm58-jv6j](https://github.com/advisories/GHSA-r5w3-xm58-jv6j) (CVE-2022-46176) | MODERATE | Cargo did not verify SSH host keys | introduced 0, fixed 0.67.1 | 0.67.1 | 2023-01-10 |
| [GHSA-rfj2-q3h3-hm5j](https://github.com/advisories/GHSA-rfj2-q3h3-hm5j) (CVE-2022-36113) | LOW | Cargo extracting malicious crates can corrupt arbitrary files | introduced 0, fixed 0.65.0 | 0.65.0 | 2022-09-16 |
| [GHSA-rfj2-q3h3-hm5j](https://github.com/advisories/GHSA-rfj2-q3h3-hm5j) (CVE-2022-36113) | LOW | Cargo extracting malicious crates can corrupt arbitrary files | introduced 0.66.0, fixed 0.67.0; versions 0.66.0 | 0.67.0 | 2022-09-16 |
| [GHSA-2hvr-h6gw-qrxp](https://github.com/advisories/GHSA-2hvr-h6gw-qrxp) (CVE-2022-36114) | MODERATE | Cargo extracting malicious crates can fill the file system | introduced 0, fixed 0.65.0 | 0.65.0 | 2022-09-16 |
| [GHSA-2hvr-h6gw-qrxp](https://github.com/advisories/GHSA-2hvr-h6gw-qrxp) (CVE-2022-36114) | MODERATE | Cargo extracting malicious crates can fill the file system | introduced 0.66.0, fixed 0.67.0; versions 0.66.0 | 0.67.0 | 2022-09-16 |
| [GHSA-9f3p-wvj7-q82x](https://github.com/advisories/GHSA-9f3p-wvj7-q82x) (CVE-2019-16760) | HIGH | Cargo prior to Rust 1.26.0 may download the wrong dependency | introduced 0, fixed 0.27.0 | 0.27.0 | 2022-05-24 |
