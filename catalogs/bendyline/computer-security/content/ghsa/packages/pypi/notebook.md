---
id: "ghsa-package-pypi-notebook"
title: "notebook"
aliases:
  - "PyPI/notebook"
  - "notebook (PyPI)"
  - "pkg:pypi/notebook"
ghsaPackage:
  ecosystem: "PyPI"
  name: "notebook"
  advisories: 24
  moderate: 12
  high: 10
  critical: 1
  low: 1
  latest: "2026-10-15"
---

# notebook

Security advisories reviewed by GitHub for the PyPI package notebook: 24 advisories (1 critical, 10 high, 12 moderate, 1 low), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=notebook>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jwrc-gm9j-263p](https://github.com/advisories/GHSA-jwrc-gm9j-263p) (CVE-2026-102832) | MODERATE | JupyterLab: Command link trust prompt in JupyterLab can trust a document other than the one clicked | introduced 7.5.6, fixed 7.6.3 | 7.6.3 | 2026-10-15 |
| [GHSA-6966-vjj6-99xv](https://github.com/advisories/GHSA-6966-vjj6-99xv) (CVE-2026-102831) | HIGH | JupyterLab: Cross-site scripting (XSS) in JupyterLab via notebook cells pasted from the system clipboard | introduced 7.6.0, fixed 7.6.3 | 7.6.3 | 2026-10-01 |
| [GHSA-6966-vjj6-99xv](https://github.com/advisories/GHSA-6966-vjj6-99xv) (CVE-2026-102831) | HIGH | JupyterLab: Cross-site scripting (XSS) in JupyterLab via notebook cells pasted from the system clipboard | introduced 7.5.0, fixed 7.5.8 | 7.5.8 | 2026-10-01 |
| [GHSA-mqcg-5x36-vfcg](https://github.com/advisories/GHSA-mqcg-5x36-vfcg) (CVE-2026-42557) | HIGH | JupyterLab's command linker attributes in HTML enable one-click command execution from untrusted content | introduced 7.0.0, fixed 7.5.6 | 7.5.6 | 2026-05-06 |
| [GHSA-rch3-82jr-f9w9](https://github.com/advisories/GHSA-rch3-82jr-f9w9) (CVE-2026-40171) | HIGH | Jupyter Notebook Vulnerable to Authentication Token Theft via CommandLinker XSS | introduced 7.0.0, fixed 7.5.6 | 7.5.6 | 2026-04-30 |
| [GHSA-9q39-rmj3-p4r2](https://github.com/advisories/GHSA-9q39-rmj3-p4r2) (CVE-2024-43805) | HIGH | HTML injection in Jupyter Notebook and JupyterLab leading to DOM Clobbering | introduced 7.0.0, fixed 7.2.2 | 7.2.2 | 2024-08-29 |
| [GHSA-44cc-43rp-5947](https://github.com/advisories/GHSA-44cc-43rp-5947) (CVE-2024-22421) | HIGH | JupyterLab vulnerable to potential authentication and CSRF tokens leak | introduced 7.0.0, fixed 7.0.7 | 7.0.7 | 2024-01-19 |
| [GHSA-4m77-cmpx-vjc4](https://github.com/advisories/GHSA-4m77-cmpx-vjc4) (CVE-2024-22420) | MODERATE | JupyterLab vulnerable to SXSS in Markdown Preview | introduced 7.0.0, fixed 7.0.7 | 7.0.7 | 2024-01-19 |
| [GHSA-v7vq-3x77-87vg](https://github.com/advisories/GHSA-v7vq-3x77-87vg) (CVE-2022-29238) | MODERATE | Token bruteforcing. | introduced 0, fixed 6.4.12 | 6.4.12 | 2022-06-16 |
| [GHSA-92mr-v722-f48m](https://github.com/advisories/GHSA-92mr-v722-f48m) (CVE-2015-7337) | CRITICAL | Improper Input Validation in Jupyter Notebook | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2022-05-17 |
| [GHSA-4vwq-x64q-j4cj](https://github.com/advisories/GHSA-4vwq-x64q-j4cj) (CVE-2015-6938) | MODERATE | Improper Neutralization of Input During Web Page Generation in Jupyter Notebook | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2022-05-14 |
| [GHSA-hhx8-cr55-qcxx](https://github.com/advisories/GHSA-hhx8-cr55-qcxx) (CVE-2019-9644) | MODERATE | Improper Neutralization of Input During Web Page Generation in Jupyter Notebook | introduced 0, fixed 5.7.6 | 5.7.6 | 2022-05-14 |
| [GHSA-m87f-39q9-6f55](https://github.com/advisories/GHSA-m87f-39q9-6f55) (CVE-2022-24758) | HIGH | Sensitive Auth & Cookie data stored in Jupyter server logs | introduced 0, fixed 6.4.10 | 6.4.10 | 2022-04-05 |
| [GHSA-hwvq-6gjx-j797](https://github.com/advisories/GHSA-hwvq-6gjx-j797) (CVE-2021-32798) | HIGH | Special Element Injection in notebook | introduced 0, fixed 5.7.11 | 5.7.11 | 2021-08-23 |
| [GHSA-hwvq-6gjx-j797](https://github.com/advisories/GHSA-hwvq-6gjx-j797) (CVE-2021-32798) | HIGH | Special Element Injection in notebook | introduced 6.0.0, fixed 6.4.1 | 6.4.1 | 2021-08-23 |
| [GHSA-4952-p58q-6crx](https://github.com/advisories/GHSA-4952-p58q-6crx) (CVE-2021-32797) | MODERATE | JupyterLab: XSS due to lack of sanitization of the action attribute of an html \<form\> | introduced 0, fixed 5.7.11 | 5.7.11 | 2021-08-23 |
| [GHSA-4952-p58q-6crx](https://github.com/advisories/GHSA-4952-p58q-6crx) (CVE-2021-32797) | MODERATE | JupyterLab: XSS due to lack of sanitization of the action attribute of an html \<form\> | introduced 6.0.0, fixed 6.4.1 | 6.4.1 | 2021-08-23 |
| [GHSA-c7vm-f5p4-8fqh](https://github.com/advisories/GHSA-c7vm-f5p4-8fqh) (CVE-2020-26215) | LOW | Open redirect in Jupyter Notebook | introduced 0, fixed 6.1.5 | 6.1.5 | 2020-11-18 |
| [GHSA-jqwc-jm56-wcwj](https://github.com/advisories/GHSA-jqwc-jm56-wcwj) (CVE-2018-21030) | MODERATE | Cross-site scripting in Jupyter Notebook | introduced 0, fixed 5.5.0rc1 | 5.5.0rc1 | 2019-11-08 |
| [GHSA-rcx2-m7jp-p9wj](https://github.com/advisories/GHSA-rcx2-m7jp-p9wj) (CVE-2019-10856) | MODERATE | Jupyter Notebook open redirect vulnerability | introduced 0, fixed 5.7.8 | 5.7.8 | 2019-04-09 |
| [GHSA-rv62-4pmj-xw6h](https://github.com/advisories/GHSA-rv62-4pmj-xw6h) (CVE-2019-10255) | MODERATE | Open Redirect vulnerability in jupyterhub and notebook | introduced 0, fixed 5.7.8 | 5.7.8 | 2019-04-02 |
| [GHSA-3p4q-x8f3-p7vq](https://github.com/advisories/GHSA-3p4q-x8f3-p7vq) (CVE-2018-19352) | MODERATE | Jupyter Notebook XSS via directory name | introduced 0, fixed 5.7.2 | 5.7.2 | 2018-11-21 |
| [GHSA-49qr-xh3w-h436](https://github.com/advisories/GHSA-49qr-xh3w-h436) (CVE-2018-19351) | MODERATE | Jupyter Notebook XSS via untrusted notebooks | introduced 0, fixed 5.7.1 | 5.7.1 | 2018-11-21 |
| [GHSA-6cwv-x26c-w2q4](https://github.com/advisories/GHSA-6cwv-x26c-w2q4) (CVE-2018-8768) | HIGH | Jupyter Notebook file bypasses sanitization, executes JavaScript | introduced 0, fixed 5.4.1 | 5.4.1 | 2018-07-12 |
