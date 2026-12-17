---
id: "ghsa-package-pypi-monai"
title: "monai"
aliases:
  - "PyPI/monai"
  - "monai (PyPI)"
  - "pkg:pypi/monai"
ghsaPackage:
  ecosystem: "PyPI"
  name: "monai"
  advisories: 8
  critical: 1
  high: 6
  moderate: 1
  latest: "2026-10-27"
---

# monai

Security advisories reviewed by GitHub for the PyPI package monai: 8 advisories (1 critical, 6 high, 1 moderate), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=monai>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6hp3-vr39-rqw8](../../2026/10/GHSA-6hp3-vr39-rqw8.md) (CVE-2026-48705) | CRITICAL | MONAILabel Server Crash and Silent Inference Corruption via Crafted DICOM (pydicom DS/IS Validation Bypass) | introduced 0, fixed 1.6.1 | 1.6.1 | 2026-10-27 |
| [GHSA-wg9g-w2j2-8pgr](https://github.com/advisories/GHSA-wg9g-w2j2-8pgr) | HIGH | MONAI: Unsafe deserialization in NumpyReader allows arbitrary code execution via malicious .npy files | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-08-18 |
| [GHSA-qxq5-qhx6-94qw](https://github.com/advisories/GHSA-qxq5-qhx6-94qw) | HIGH | Incomplete Fix in MONAI: algo_from_pickle() pickle.loads() RCE still present in v1.5.2 despite GHSA-89gg-p5r5-q6r4 claiming patch | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-08-18 |
| [GHSA-89gg-p5r5-q6r4](https://github.com/advisories/GHSA-89gg-p5r5-q6r4) | HIGH | MONAI: Unsafe functions lead to pickle deserialization rce | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-04-07 |
| [GHSA-9rg3-9pvr-6p27](https://github.com/advisories/GHSA-9rg3-9pvr-6p27) (CVE-2026-21851) | MODERATE | MONAI has Path Traversal (Zip Slip) in NGC Private Bundle Download | introduced 0, fixed 1.5.2 | 1.5.2 | 2026-01-06 |
| [GHSA-p8cm-mm2v-gwjm](https://github.com/advisories/GHSA-p8cm-mm2v-gwjm) (CVE-2025-58757) | HIGH | Monai: Unsafe use of Pickle deserialization may lead to RCE | introduced 0, fixed 1.5.1 | 1.5.1 | 2025-09-09 |
| [GHSA-6vm5-6jv9-rjpj](https://github.com/advisories/GHSA-6vm5-6jv9-rjpj) (CVE-2025-58756) | HIGH | MONAI: Unsafe torch usage may lead to arbitrary code execution | introduced 0, fixed 1.5.1 | 1.5.1 | 2025-09-09 |
| [GHSA-x6ww-pf9m-m73m](https://github.com/advisories/GHSA-x6ww-pf9m-m73m) (CVE-2025-58755) | HIGH | MONAI does not prevent path traversal, potentially leading to arbitrary file writes | introduced 0, fixed 1.5.1 | 1.5.1 | 2025-09-09 |
