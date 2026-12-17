---
id: "ghsa-package-pypi-onnx"
title: "onnx"
aliases:
  - "PyPI/onnx"
  - "onnx (PyPI)"
  - "pkg:pypi/onnx"
ghsaPackage:
  ecosystem: "PyPI"
  name: "onnx"
  advisories: 18
  moderate: 9
  low: 1
  high: 8
  latest: "2026-10-28"
---

# onnx

Security advisories reviewed by GitHub for the PyPI package onnx: 18 advisories (8 high, 9 moderate, 1 low), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=onnx>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6pwm-x34p-fvj2](https://github.com/advisories/GHSA-6pwm-x34p-fvj2) (CVE-2026-115920) | MODERATE | ONNX: Out-of-bounds read in ConvTranspose shape inference via undersized weight rank | introduced 1.2.1, fixed 1.22.0 | 1.22.0 | 2026-10-28 |
| [GHSA-q69g-f4f5-v8m7](https://github.com/advisories/GHSA-q69g-f4f5-v8m7) (CVE-2026-115922) | MODERATE | ONNX: Denial of service via unchecked expansion of packed sub-byte tensors in ONNX Python APIs | introduced 0, fixed 1.22.0 | 1.22.0 | 2026-10-28 |
| [GHSA-m4pr-6v3c-6fgr](https://github.com/advisories/GHSA-m4pr-6v3c-6fgr) (CVE-2026-115921) | MODERATE | ONNX: Null Pointer Dereference in ScanInferenceFunction Due to Missing Required Attribute | introduced 1.4.0, fixed 1.22.0 | 1.22.0 | 2026-10-28 |
| [GHSA-48m4-24cq-37qf](https://github.com/advisories/GHSA-48m4-24cq-37qf) (CVE-2026-115919) | MODERATE | ONNX: Out-of-Bounds Read in RNN/GRU/LSTM Shape Inference (Old Opsets, Missing Rank Check) | introduced 0, fixed 1.22.0 | 1.22.0 | 2026-10-28 |
| [GHSA-486p-g8x4-77mg](https://github.com/advisories/GHSA-486p-g8x4-77mg) (withdrawn) | MODERATE | Duplicate Advisory: ONNX: TOCTOU arbitrary file read/write in save_external_dat | introduced 0, last_affected 1.20.1 |  | 2026-08-21 |
| [GHSA-p893-rvq9-2xf9](https://github.com/advisories/GHSA-p893-rvq9-2xf9) (CVE-2026-63632) | LOW | ONNX: Heap-Buffer-Overflow READ in Gemm Version Converter Adapter via Undersized Input Shape | introduced 1.3.0, fixed 1.22.0 | 1.22.0 | 2026-07-24 |
| [GHSA-hwpq-hmq9-wj77](https://github.com/advisories/GHSA-hwpq-hmq9-wj77) (CVE-2026-44512) | MODERATE | ONNX has Null Pointer Dereference in Upsample Version Converter Adapter (Zero Inputs) | introduced 1.9.0, fixed 1.22.0 | 1.22.0 | 2026-07-07 |
| [GHSA-q56x-g2fj-4rj6](https://github.com/advisories/GHSA-q56x-g2fj-4rj6) (CVE-2026-49114) | HIGH | ONNX: TOCTOU arbitrary file read/write in save_external_dat | introduced 0, fixed 1.21.0 | 1.21.0 | 2026-04-01 |
| [GHSA-p433-9wv8-28xj](https://github.com/advisories/GHSA-p433-9wv8-28xj) (CVE-2026-34447) | MODERATE | ONNX: External Data Symlink Traversal | introduced 0, fixed 1.21.0 | 1.21.0 | 2026-04-01 |
| [GHSA-cmw6-hcpp-c6jp](https://github.com/advisories/GHSA-cmw6-hcpp-c6jp) (CVE-2026-34446) | MODERATE | ONNX: Arbitrary File Read via ExternalData Hardlink Bypass in ONNX load | introduced 0, fixed 1.21.0 | 1.21.0 | 2026-04-01 |
| [GHSA-538c-55jv-c5g9](https://github.com/advisories/GHSA-538c-55jv-c5g9) (CVE-2026-34445) | HIGH | ONNX: Malicious ONNX models can crash servers by exploiting unprotected object settings. | introduced 0, fixed 1.21.0 | 1.21.0 | 2026-04-01 |
| [GHSA-3r9x-f23j-gc73](https://github.com/advisories/GHSA-3r9x-f23j-gc73) (CVE-2026-27489) | HIGH | onnx Vulnerable to Path Traversal via Symlink | introduced 0, fixed 1.21.0 | 1.21.0 | 2026-03-31 |
| [GHSA-hqmj-h5c6-369m](https://github.com/advisories/GHSA-hqmj-h5c6-369m) (CVE-2026-28500) | HIGH | ONNX Untrusted Model Repository Warnings Suppressed by silent=True in onnx.hub.load() — Silent Supply-Chain Attack | introduced 0, fixed 1.21.0rc1 | 1.21.0rc1 | 2026-03-16 |
| [GHSA-h36j-8vv3-cj52](https://github.com/advisories/GHSA-h36j-8vv3-cj52) (CVE-2024-7776) | HIGH | Open Neural Network Exchange (ONNX) Path Traversal Vulnerability | introduced 0, fixed 1.17.0 | 1.17.0 | 2025-03-20 |
| [GHSA-6rq9-53c3-f7vj](https://github.com/advisories/GHSA-6rq9-53c3-f7vj) (CVE-2024-5187) | HIGH | onnx allows Arbitrary File Overwrite in download_model_with_test_data | introduced 0, fixed 1.16.2 | 1.16.2 | 2024-06-06 |
| [GHSA-h8wv-9h96-m4hr](https://github.com/advisories/GHSA-h8wv-9h96-m4hr) (CVE-2024-27319) | MODERATE | Onnx Out-of-bounds Read vulnerability | introduced 0, fixed 1.16.0 | 1.16.0 | 2024-02-23 |
| [GHSA-whh8-fjgc-qp73](https://github.com/advisories/GHSA-whh8-fjgc-qp73) (CVE-2024-27318) | HIGH | Onnx Directory Traversal vulnerability | introduced 0, fixed 1.16.0 | 1.16.0 | 2024-02-23 |
| [GHSA-ffxj-547x-5j7c](https://github.com/advisories/GHSA-ffxj-547x-5j7c) (CVE-2022-25882) | HIGH | Directory Traversal in onnx | introduced 0, fixed 1.13.0 | 1.13.0 | 2023-01-26 |
