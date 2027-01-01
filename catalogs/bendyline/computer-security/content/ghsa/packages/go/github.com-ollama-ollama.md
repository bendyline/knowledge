---
id: "ghsa-package-go-github.com-ollama-ollama"
title: "github.com/ollama/ollama"
aliases:
  - "Go/github.com/ollama/ollama"
  - "github.com/ollama/ollama (Go)"
  - "pkg:golang/github.com/ollama/ollama"
  - "ollama"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/ollama/ollama"
  advisories: 17
  high: 11
  low: 1
  moderate: 4
  critical: 1
  latest: "2026-05-04"
---

# github.com/ollama/ollama

Security advisories reviewed by GitHub for the Go package github.com/ollama/ollama: 17 advisories (1 critical, 11 high, 4 moderate, 1 low), most recently published 2026-05-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Follama%2Follama>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x8qc-fggm-mpqg](https://github.com/advisories/GHSA-x8qc-fggm-mpqg) (CVE-2026-7482) | HIGH | Ollama contains a heap out-of-bounds read vulnerability in the GGUF model loader | introduced 0, fixed 0.17.1 | 0.17.1 | 2026-05-04 |
| [GHSA-x99g-8v8j-25j2](https://github.com/advisories/GHSA-x99g-8v8j-25j2) (CVE-2026-7020) | LOW | Ollama is Vulnerable to Path Traversal | introduced 0, last_affected 0.20.2 |  | 2026-04-26 |
| [GHSA-r4wp-gg33-whwg](https://github.com/advisories/GHSA-r4wp-gg33-whwg) (CVE-2026-5530) | MODERATE | Ollama Model Pull API server-side request forgery | introduced 0.18.0, last_affected 0.18.1 |  | 2026-04-05 |
| [GHSA-f6mr-38g8-39rg](https://github.com/advisories/GHSA-f6mr-38g8-39rg) (CVE-2025-63389) | CRITICAL | Ollama Platform has missing authentication enabling attackers to perform model management operations | introduced 0, last_affected 0.13.5 |  | 2025-12-18 |
| [GHSA-93jv-pvg8-hf3v](https://github.com/advisories/GHSA-93jv-pvg8-hf3v) (CVE-2025-44779) | MODERATE | Ollama allows deletion of arbitrary files | introduced 0, fixed 0.1.34 | 0.1.34 | 2025-08-07 |
| [GHSA-x9hg-5q6g-q3jr](https://github.com/advisories/GHSA-x9hg-5q6g-q3jr) (CVE-2025-51471) | MODERATE | Ollama vulnerable to Cross-Domain Token Exposure | introduced 0, last_affected 0.9.6 |  | 2025-07-22 |
| [GHSA-wrh5-cmwx-q2qr](https://github.com/advisories/GHSA-wrh5-cmwx-q2qr) (CVE-2025-1975) | HIGH | Ollama Server Vulnerable to Denial of Service (DoS) Attack | introduced 0, last_affected 0.5.11 |  | 2025-05-16 |
| [GHSA-9gcr-28rp-cc24](https://github.com/advisories/GHSA-9gcr-28rp-cc24) (CVE-2025-0317) | HIGH | Ollama Divide By Zero vulnerability | introduced 0, last_affected 0.3.14 |  | 2025-03-20 |
| [GHSA-fccc-8m69-8r78](https://github.com/advisories/GHSA-fccc-8m69-8r78) (CVE-2025-0315) | HIGH | Ollama Allocation of Resources Without Limits or Throttling vulnerability | introduced 0, last_affected 0.3.14 |  | 2025-03-20 |
| [GHSA-p2wh-w96x-w232](https://github.com/advisories/GHSA-p2wh-w96x-w232) (CVE-2025-0312) | HIGH | Ollama Denial of Service (DoS) via Null Pointer Dereference | introduced 0, last_affected 0.3.14 |  | 2025-03-20 |
| [GHSA-2xf2-gjm6-g2c6](https://github.com/advisories/GHSA-2xf2-gjm6-g2c6) (CVE-2024-8063) | HIGH | Ollama Divide by Zero Vulnerability | introduced 0, last_affected 0.3.3 |  | 2025-03-20 |
| [GHSA-v464-r2r9-www7](https://github.com/advisories/GHSA-v464-r2r9-www7) (CVE-2024-12886) | HIGH | Ollama Vulnerable to Denial of Service (DoS) via Crafted GZIP | introduced 0, last_affected 0.3.14 |  | 2025-03-20 |
| [GHSA-89qx-m49c-8crf](https://github.com/advisories/GHSA-89qx-m49c-8crf) (CVE-2024-12055) | HIGH | Ollama Allows Out-of-Bounds Read | introduced 0, last_affected 0.3.14 |  | 2025-03-20 |
| [GHSA-95j2-w8x7-hm88](https://github.com/advisories/GHSA-95j2-w8x7-hm88) (CVE-2024-39720) | HIGH | Ollama Out-of-bounds Read | introduced 0, fixed 0.1.46 | 0.1.46 | 2024-10-31 |
| [GHSA-846m-99qv-67mg](https://github.com/advisories/GHSA-846m-99qv-67mg) (CVE-2024-45436) | HIGH | Ollama can extract members of a ZIP archive outside of the parent directory | introduced 0, fixed 0.1.47 | 0.1.47 | 2024-08-29 |
| [GHSA-8hqg-whrw-pv92](https://github.com/advisories/GHSA-8hqg-whrw-pv92) (CVE-2024-37032) | MODERATE | Ollama does not validate the format of the digest (sha256 with 64 hex digits) | introduced 0, fixed 0.1.34 | 0.1.34 | 2024-05-31 |
| [GHSA-5jx5-hqx5-2vrj](https://github.com/advisories/GHSA-5jx5-hqx5-2vrj) (CVE-2024-28224) | HIGH | Ollama DNS rebinding vulnerability | introduced 0, fixed 0.1.29 | 0.1.29 | 2024-04-08 |
