---
id: "ghsa-package-pypi-jupyter-server"
title: "jupyter-server"
aliases:
  - "PyPI/jupyter-server"
  - "jupyter-server (PyPI)"
  - "pkg:pypi/jupyter-server"
ghsaPackage:
  ecosystem: "PyPI"
  name: "jupyter-server"
  advisories: 16
  high: 7
  critical: 1
  moderate: 8
  latest: "2026-10-22"
---

# jupyter-server

Security advisories reviewed by GitHub for the PyPI package jupyter-server: 16 advisories (1 critical, 7 high, 8 moderate), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=jupyter-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-354v-3q48-cv69](../../2026/10/GHSA-354v-3q48-cv69.md) (CVE-2026-114135) | HIGH | Jupyter Server: Gateway WebSocket handler bypasses kernel execute authorization | introduced 2.0.0, fixed 2.6.0 | 2.6.0 | 2026-10-22 |
| [GHSA-fcw5-x6j4-ccmp](https://github.com/advisories/GHSA-fcw5-x6j4-ccmp) (CVE-2026-44727) | CRITICAL | Jupyter Server: Stored XSS in \`NbconvertFileHandler\` / \`NbconvertPostHandler\` via missing \`sandbox\` CSP | introduced 0, fixed 2.20.0 | 2.20.0 | 2026-06-18 |
| [GHSA-v42x-x7jp-845h](https://github.com/advisories/GHSA-v42x-x7jp-845h) (CVE-2026-6657) (withdrawn) | MODERATE | Duplicate Advisory: jupyter-server is vulnerable to CORS origin validation bypass when the \`allow_origin_pat\` configuration is used | introduced 1.12.0, last_affected 2.17.0 |  | 2026-06-03 |
| [GHSA-gf7q-q4j7-hp7c](https://github.com/advisories/GHSA-gf7q-q4j7-hp7c) (CVE-2026-5422) (withdrawn) | MODERATE | Duplicate Advisory: Jupyter Server vulnerable to Path Traversal via incorrect root directory boundary check in \_get_os_path() | introduced 0, fixed 2.18.2 | 2.18.2 | 2026-06-02 |
| [GHSA-5mrq-x3x5-8v8f](https://github.com/advisories/GHSA-5mrq-x3x5-8v8f) (CVE-2026-40934) | HIGH | Jupyter Server's Authentication Cookies Remain Valid After Password Reset and Server Restart | introduced 0, fixed 2.18.0 | 2.18.0 | 2026-05-05 |
| [GHSA-24qx-w28j-9m6p](https://github.com/advisories/GHSA-24qx-w28j-9m6p) (CVE-2026-40110) | HIGH | Jupyter Server has a CORS Origin Validation Bypass via \`re.match()\` in \`allow_origin_pat\` | introduced 0, fixed 2.18.0 | 2.18.0 | 2026-05-05 |
| [GHSA-5789-5fc7-67v3](https://github.com/advisories/GHSA-5789-5fc7-67v3) (CVE-2026-35397) | HIGH | Jupyter Server: Path Traversal via incorrect startswith() root directory check allows access to sibling directories | introduced 0, fixed 2.18.0 | 2.18.0 | 2026-05-05 |
| [GHSA-qh7q-6qm3-653w](https://github.com/advisories/GHSA-qh7q-6qm3-653w) (CVE-2025-61669) | MODERATE | Jupyter Server has an open redirection vulnerability in \`next\` query parameter | introduced 0, fixed 2.18.0 | 2.18.0 | 2026-05-05 |
| [GHSA-h56g-gq9v-vc8r](https://github.com/advisories/GHSA-h56g-gq9v-vc8r) (CVE-2023-49080) | MODERATE | jupyter-server errors include tracebacks with path information | introduced 0, fixed 2.11.2 | 2.11.2 | 2023-12-05 |
| [GHSA-r726-vmfq-j9j3](https://github.com/advisories/GHSA-r726-vmfq-j9j3) (CVE-2023-39968) | MODERATE | Open Redirect Vulnerability in jupyter-server | introduced 0, fixed 2.7.2 | 2.7.2 | 2023-08-29 |
| [GHSA-64x5-55rw-9974](https://github.com/advisories/GHSA-64x5-55rw-9974) (CVE-2023-40170) | MODERATE | cross-site inclusion (XSSI) of files in jupyter-server | introduced 0, fixed 2.7.2 | 2.7.2 | 2023-08-29 |
| [GHSA-q874-g24w-4q9g](https://github.com/advisories/GHSA-q874-g24w-4q9g) (CVE-2022-29241) | HIGH | Jupyter server Token bruteforcing | introduced 0, fixed 1.17.1 | 1.17.1 | 2022-06-16 |
| [GHSA-q874-g24w-4q9g](https://github.com/advisories/GHSA-q874-g24w-4q9g) (CVE-2022-29241) | HIGH | Jupyter server Token bruteforcing | introduced 2.0.0a0, fixed 2.0.0a1; versions 2.0.0a0 | 2.0.0a1 | 2022-06-16 |
| [GHSA-p737-p57g-4cpr](https://github.com/advisories/GHSA-p737-p57g-4cpr) (CVE-2022-24757) | HIGH | Insertion of Sensitive Information into Log File in Jupyter notebook | introduced 0, fixed 1.15.4 | 1.15.4 | 2022-03-25 |
| [GHSA-9f66-54xg-pc2c](https://github.com/advisories/GHSA-9f66-54xg-pc2c) (CVE-2020-26275) | MODERATE | Jupyter Server open redirect vulnerability | introduced 0, fixed 1.1.1 | 1.1.1 | 2020-12-21 |
| [GHSA-grfj-wjv9-4f9v](https://github.com/advisories/GHSA-grfj-wjv9-4f9v) (CVE-2020-26232) | MODERATE | Open redirect in Jupyter Server | introduced 0, fixed 1.0.6 | 1.0.6 | 2020-11-24 |
