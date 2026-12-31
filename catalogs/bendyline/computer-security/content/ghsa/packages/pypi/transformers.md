---
id: "ghsa-package-pypi-transformers"
title: "transformers"
aliases:
  - "PyPI/transformers"
  - "transformers (PyPI)"
  - "pkg:pypi/transformers"
ghsaPackage:
  ecosystem: "PyPI"
  name: "transformers"
  advisories: 25
  high: 9
  moderate: 13
  low: 2
  critical: 1
  latest: "2026-12-06"
---

# transformers

Security advisories reviewed by GitHub for the PyPI package transformers: 25 advisories (1 critical, 9 high, 13 moderate, 2 low), most recently published 2026-12-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=transformers>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p9cj-vqc4-6qf6](../../2026/12/GHSA-p9cj-vqc4-6qf6.md) (CVE-2026-145808) | HIGH | Transformers: serve model-pin bypass allows arbitrary model loading and conditional code execution | introduced 0, fixed 5.25.0 | 5.25.0 | 2026-12-06 |
| [GHSA-x9r9-c232-4q39](https://github.com/advisories/GHSA-x9r9-c232-4q39) (CVE-2026-80047) | HIGH | Hugging Face Transformers downloads custom generation code before trust consent | introduced 4.49.0, last_affected 5.8.1 |  | 2026-09-01 |
| [GHSA-xrqw-3rrv-vx5w](https://github.com/advisories/GHSA-xrqw-3rrv-vx5w) (CVE-2026-9856) | HIGH | Transformers save_pretrained path traversal allows arbitrary file writes through chat template names | introduced 0, fixed 5.10.0 | 5.10.0 | 2026-08-02 |
| [GHSA-fgcw-684q-jj6r](https://github.com/advisories/GHSA-fgcw-684q-jj6r) (CVE-2026-5241) | HIGH | huggingface/transformers: Arbitrary Code Execution During Model Initialization in the LightGlue Model Loading Path | introduced 0, fixed 5.5.0 | 5.5.0 | 2026-06-03 |
| [GHSA-29pf-2h5f-8g72](https://github.com/advisories/GHSA-29pf-2h5f-8g72) (CVE-2026-4372) | HIGH | HuggingFace transformers vulnerable to remote code execution | introduced 0, fixed 5.3.0 | 5.3.0 | 2026-05-26 |
| [GHSA-69w3-r845-3855](https://github.com/advisories/GHSA-69w3-r845-3855) (CVE-2026-1839) | MODERATE | HuggingFace Transformers allows for arbitrary code execution in the \`Trainer\` class | introduced 0, fixed 5.0.0rc3 | 5.0.0rc3 | 2026-04-07 |
| [GHSA-4w7r-h757-3r74](https://github.com/advisories/GHSA-4w7r-h757-3r74) (CVE-2025-6921) | MODERATE | Hugging Face Transformers vulnerable to Regular Expression Denial of Service (ReDoS) in the AdamWeightDecay optimizer | introduced 0, fixed 4.53.0 | 4.53.0 | 2025-09-23 |
| [GHSA-rcv9-qm8p-9p6j](https://github.com/advisories/GHSA-rcv9-qm8p-9p6j) (CVE-2025-6051) | MODERATE | Hugging Face Transformers library has Regular Expression Denial of Service | introduced 0, fixed 4.53.0 | 4.53.0 | 2025-09-14 |
| [GHSA-59p9-h35m-wg4g](https://github.com/advisories/GHSA-59p9-h35m-wg4g) (CVE-2025-6638) | MODERATE | Hugging Face Transformers is vulnerable to ReDoS through its MarianTokenizer | introduced 0, fixed 4.53.0 | 4.53.0 | 2025-09-12 |
| [GHSA-9356-575x-2w9m](https://github.com/advisories/GHSA-9356-575x-2w9m) (CVE-2025-5197) | MODERATE | Hugging Face Transformers Regular Expression Denial of Service (ReDoS) vulnerability | introduced 0, fixed 4.53.0 | 4.53.0 | 2025-08-06 |
| [GHSA-37mw-44qp-f5jm](https://github.com/advisories/GHSA-37mw-44qp-f5jm) (CVE-2025-3933) | MODERATE | Transformers is vulnerable to ReDoS attack through its DonutProcessor class | introduced 0, fixed 4.52.1 | 4.52.1 | 2025-07-11 |
| [GHSA-489j-g2vx-39wf](https://github.com/advisories/GHSA-489j-g2vx-39wf) (CVE-2025-3262) | MODERATE | Transformers vulnerable to ReDoS attack through its SETTING_RE variable | introduced 4.49.0, fixed 4.51.0 | 4.51.0 | 2025-07-07 |
| [GHSA-jjph-296x-mrcr](https://github.com/advisories/GHSA-jjph-296x-mrcr) (CVE-2025-3264) | MODERATE | Transformers vulnerable to ReDoS attack through its get_imports() function | introduced 0, fixed 4.51.0 | 4.51.0 | 2025-07-07 |
| [GHSA-phhr-52qp-3mj4](https://github.com/advisories/GHSA-phhr-52qp-3mj4) (CVE-2025-3777) | LOW | Transformers's Improper Input Validation vulnerability can be exploited through username injection | introduced 0, fixed 4.52.1 | 4.52.1 | 2025-07-07 |
| [GHSA-q2wp-rjmx-x6x9](https://github.com/advisories/GHSA-q2wp-rjmx-x6x9) (CVE-2025-3263) | MODERATE | Transformers's ReDoS vulnerability in get_configuration_file can lead to catastrophic backtracking | introduced 0, fixed 4.51.0 | 4.51.0 | 2025-07-07 |
| [GHSA-qq3j-4f4f-9583](https://github.com/advisories/GHSA-qq3j-4f4f-9583) (CVE-2025-2099) | MODERATE | Hugging Face Transformers Regular Expression Denial of Service | introduced 0, fixed 4.50.0 | 4.50.0 | 2025-05-19 |
| [GHSA-fpwr-67px-3qhx](https://github.com/advisories/GHSA-fpwr-67px-3qhx) (CVE-2025-1194) | MODERATE | Transformers Regular Expression Denial of Service (ReDoS) vulnerability | introduced 0, fixed 4.50.0 | 4.50.0 | 2025-04-29 |
| [GHSA-6rvg-6v2m-4j46](https://github.com/advisories/GHSA-6rvg-6v2m-4j46) (CVE-2024-12720) | MODERATE | Transformers Regular Expression Denial of Service (ReDoS) vulnerability | introduced 0, fixed 4.48.0 | 4.48.0 | 2025-03-20 |
| [GHSA-hxxf-235m-72v3](https://github.com/advisories/GHSA-hxxf-235m-72v3) (CVE-2024-11394) | HIGH | Deserialization of Untrusted Data in Hugging Face Transformers | introduced 0, fixed 4.48.0 | 4.48.0 | 2024-11-23 |
| [GHSA-qxrp-vhvm-j765](https://github.com/advisories/GHSA-qxrp-vhvm-j765) (CVE-2024-11392) | HIGH | Deserialization of Untrusted Data in Hugging Face Transformers | introduced 0, fixed 4.48.0 | 4.48.0 | 2024-11-23 |
| [GHSA-wrfc-pvp9-mr9g](https://github.com/advisories/GHSA-wrfc-pvp9-mr9g) (CVE-2024-11393) | HIGH | Deserialization of Untrusted Data in Hugging Face Transformers | introduced 0, fixed 4.48.0 | 4.48.0 | 2024-11-23 |
| [GHSA-37q5-v5qm-c9v8](https://github.com/advisories/GHSA-37q5-v5qm-c9v8) (CVE-2024-3568) | LOW | Transformers Deserialization of Untrusted Data vulnerability | introduced 0, fixed 4.38.0 | 4.38.0 | 2024-04-10 |
| [GHSA-v68g-wm8c-6x7j](https://github.com/advisories/GHSA-v68g-wm8c-6x7j) (CVE-2023-7018) | HIGH | transformers has a Deserialization of Untrusted Data vulnerability | introduced 0, fixed 4.36.0 | 4.36.0 | 2023-12-20 |
| [GHSA-3863-2447-669p](https://github.com/advisories/GHSA-3863-2447-669p) (CVE-2023-6730) | CRITICAL | transformers has a Deserialization of Untrusted Data vulnerability | introduced 0, fixed 4.36.0 | 4.36.0 | 2023-12-19 |
| [GHSA-282v-666c-3fvg](https://github.com/advisories/GHSA-282v-666c-3fvg) (CVE-2023-2800) | MODERATE | transformers has Insecure Temporary File | introduced 0, fixed 4.30.0 | 4.30.0 | 2023-05-18 |
