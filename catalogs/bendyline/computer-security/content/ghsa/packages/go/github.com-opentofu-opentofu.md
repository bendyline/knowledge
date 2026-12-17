---
id: "ghsa-package-go-github.com-opentofu-opentofu"
title: "github.com/opentofu/opentofu"
aliases:
  - "Go/github.com/opentofu/opentofu"
  - "github.com/opentofu/opentofu (Go)"
  - "pkg:golang/github.com/opentofu/opentofu"
  - "opentofu"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/opentofu/opentofu"
  advisories: 12
  low: 7
  moderate: 3
  high: 2
  latest: "2026-08-20"
---

# github.com/opentofu/opentofu

Security advisories reviewed by GitHub for the Go package github.com/opentofu/opentofu: 12 advisories (2 high, 3 moderate, 7 low), most recently published 2026-08-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fopentofu%2Fopentofu>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-22w5-2fxg-vrwx](https://github.com/advisories/GHSA-22w5-2fxg-vrwx) | LOW | OpenTofu has high CPU usage when using K8S remote state backend or when parsing specifically crafted TLS certificates from untrusted or compromised servers | introduced 1.12.0-beta1, fixed 1.12.2 | 1.12.2 | 2026-08-20 |
| [GHSA-22w5-2fxg-vrwx](https://github.com/advisories/GHSA-22w5-2fxg-vrwx) | LOW | OpenTofu has high CPU usage when using K8S remote state backend or when parsing specifically crafted TLS certificates from untrusted or compromised servers | introduced 0, fixed 1.11.9 | 1.11.9 | 2026-08-20 |
| [GHSA-wcmj-x466-56mm](https://github.com/advisories/GHSA-wcmj-x466-56mm) | MODERATE | OpenTofu: Provider cache installation follows root-module-controlled package directory symlink and writes outside the working tree | introduced 1.11.0, fixed 1.11.7 | 1.11.7 | 2026-06-23 |
| [GHSA-wcmj-x466-56mm](https://github.com/advisories/GHSA-wcmj-x466-56mm) | MODERATE | OpenTofu: Provider cache installation follows root-module-controlled package directory symlink and writes outside the working tree | introduced 0, fixed 1.10.10 | 1.10.10 | 2026-06-23 |
| [GHSA-q7j3-v8qv-22vq](https://github.com/advisories/GHSA-q7j3-v8qv-22vq) | HIGH | OpenTofu: Possible arbitrary file read during certain git operations via a maliciously crafted URL | introduced 0, fixed 1.11.10 | 1.11.10 | 2026-06-19 |
| [GHSA-q7j3-v8qv-22vq](https://github.com/advisories/GHSA-q7j3-v8qv-22vq) | HIGH | OpenTofu: Possible arbitrary file read during certain git operations via a maliciously crafted URL | introduced 1.12.0-beta1, fixed 1.12.3 | 1.12.3 | 2026-06-19 |
| [GHSA-pxh5-6rrc-8rjv](https://github.com/advisories/GHSA-pxh5-6rrc-8rjv) | LOW | OpenTofu: Excessive resource usage in "tofu init" when installing dependencies from attacker-controlled server | introduced 0, fixed 1.11.8 | 1.11.8 | 2026-05-20 |
| [GHSA-hw5x-4r37-72w7](https://github.com/advisories/GHSA-hw5x-4r37-72w7) | LOW | OpenTofu has unbounded memory usage, high CPU usage, or deadlock in "tofu init" with maliciously-crafted dependency responses | introduced 0, fixed 1.11.6 | 1.11.6 | 2026-04-14 |
| [GHSA-r92c-9c7f-3pj8](https://github.com/advisories/GHSA-r92c-9c7f-3pj8) | LOW | OpenTofu has High CPU usage in "tofu init" with maliciously-crafted module packages in .zip format | introduced 0, fixed 1.11.4 | 1.11.4 | 2026-01-21 |
| [GHSA-mjcp-gpgx-ggcg](https://github.com/advisories/GHSA-mjcp-gpgx-ggcg) | MODERATE | OpenTofu incorrectly validates excluded subdomain constraint in conjunction with TLS certificates containing wildcard SANs | introduced 0, fixed 1.10.8 | 1.10.8 | 2025-12-09 |
| [GHSA-w2jf-268q-mrvh](https://github.com/advisories/GHSA-w2jf-268q-mrvh) | LOW | OpenTofu affected denials of service in "tofu init" with maliciously-crafted module package responses | introduced 0, fixed 1.10.7 | 1.10.7 | 2025-11-06 |
| [GHSA-wpr2-j6gr-pjw9](https://github.com/advisories/GHSA-wpr2-j6gr-pjw9) | LOW | OpenTofu potential leaking of secret variable values when using static evaluation in v1.8 | introduced 1.8.0, fixed 1.8.3 | 1.8.3 | 2024-10-03 |
