---
id: "ghsa-package-pypi-gradio"
title: "gradio"
aliases:
  - "PyPI/gradio"
  - "gradio (PyPI)"
  - "pkg:pypi/gradio"
ghsaPackage:
  ecosystem: "PyPI"
  name: "gradio"
  advisories: 54
  high: 23
  low: 5
  moderate: 22
  critical: 4
  latest: "2026-11-23"
---

# gradio

Security advisories reviewed by GitHub for the PyPI package gradio: 54 advisories (4 critical, 23 high, 22 moderate, 5 low), most recently published 2026-11-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=gradio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4cx6-qfwr-9vfq](../../2026/11/GHSA-4cx6-qfwr-9vfq.md) (CVE-2026-134825) | HIGH | Gradio run-history endpoints can use the operator's Hugging Face token through a forged Host header | introduced 6.27.0, fixed 6.32.0 | 6.32.0 | 2026-11-23 |
| [GHSA-j36p-7w88-g82j](https://github.com/advisories/GHSA-j36p-7w88-g82j) (CVE-2026-49119) | HIGH | Gradio FileExplorer preprocess path traversal allows files outside root_dir to reach callbacks | introduced 0, fixed 6.16.0 | 6.16.0 | 2026-07-01 |
| [GHSA-6655-8ph2-63j3](https://github.com/advisories/GHSA-6655-8ph2-63j3) (CVE-2026-10783) | LOW | Gradio: Audio cache key ignores metadata when saving numpy audio outputs | introduced 0, fixed 6.15.1 | 6.15.1 | 2026-06-04 |
| [GHSA-7hp7-4p35-3cx2](https://github.com/advisories/GHSA-7hp7-4p35-3cx2) (CVE-2026-48545) | HIGH | Gradio contains a cookie injection vulnerability | introduced 0, fixed 6.15.0 | 6.15.0 | 2026-05-27 |
| [GHSA-jmh7-g254-2cq9](https://github.com/advisories/GHSA-jmh7-g254-2cq9) (CVE-2026-28416) | HIGH | Gradio has SSRF via Malicious \`proxy_url\` Injection in \`gr.load()\` Config Processing | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-01 |
| [GHSA-pfjf-5gxr-995x](https://github.com/advisories/GHSA-pfjf-5gxr-995x) (CVE-2026-28415) | MODERATE | Gradio has an Open Redirect in its OAuth Flow | introduced 0, fixed 6.6.0 | 6.6.0 | 2026-03-01 |
| [GHSA-39mp-8hj3-5c49](https://github.com/advisories/GHSA-39mp-8hj3-5c49) (CVE-2026-28414) | HIGH | Gradio is Vulnerable to Absolute Path Traversal on Windows with Python 3.13+ | introduced 0, fixed 6.7.0 | 6.7.0 | 2026-03-01 |
| [GHSA-h3h8-3v2v-rg7m](https://github.com/advisories/GHSA-h3h8-3v2v-rg7m) (CVE-2026-27167) | LOW | Gradio: Mocked OAuth Login Exposes Server Credentials and Uses Hardcoded Session Secret | introduced 4.16.0, fixed 6.6.0 | 6.6.0 | 2026-03-01 |
| [GHSA-8jw3-6x8j-v96g](https://github.com/advisories/GHSA-8jw3-6x8j-v96g) (CVE-2025-48889) | MODERATE | Gradio Allows Unauthorized File Copy via Path Manipulation | introduced 0, fixed 5.31.0 | 5.31.0 | 2025-05-29 |
| [GHSA-wmjh-cpqj-4v6x](https://github.com/advisories/GHSA-wmjh-cpqj-4v6x) (CVE-2025-5320) | LOW | Gradio CORS Origin Validation Bypass Vulnerability | introduced 5.0.0, last_affected 5.29.1 |  | 2025-05-29 |
| [GHSA-5cpq-9538-jm2j](https://github.com/advisories/GHSA-5cpq-9538-jm2j) (CVE-2024-8966) | HIGH | Gradio DOS in multipart boundry while uploading the file | introduced 0, last_affected 5.22.0 |  | 2025-03-20 |
| [GHSA-7v2w-h4gh-w5cv](https://github.com/advisories/GHSA-7v2w-h4gh-w5cv) (CVE-2024-8021) | MODERATE | Gradio Vulnerable to Open Redirect | introduced 0, last_affected 4.37.2 |  | 2025-03-20 |
| [GHSA-prpg-p95c-32fv](https://github.com/advisories/GHSA-prpg-p95c-32fv) (CVE-2024-12217) | MODERATE | Gradio Path Traversal vulnerability | introduced 0, last_affected 5.0.1 |  | 2025-03-20 |
| [GHSA-7xmc-vhjp-qv5q](https://github.com/advisories/GHSA-7xmc-vhjp-qv5q) (CVE-2024-10569) | HIGH | Gradio Vulnerable to Denial of Service (DoS) via Crafted Zip Bomb | introduced 4.0.0, last_affected 5.0.0b2 |  | 2025-03-20 |
| [GHSA-pgfv-gvc5-prfg](https://github.com/advisories/GHSA-pgfv-gvc5-prfg) (CVE-2024-10648) | HIGH | Gradio Vulnerable to Arbitrary File Deletion | introduced 4.0.0, last_affected 5.0.0b2 |  | 2025-03-20 |
| [GHSA-rvgh-pr46-x7gg](https://github.com/advisories/GHSA-rvgh-pr46-x7gg) (CVE-2024-10624) | HIGH | Gradio Vulnerable to Denial of Service (DoS) via Crafted HTTP Request | introduced 4.38.0, last_affected 5.0.0-beta.2 |  | 2025-03-20 |
| [GHSA-j2jg-fq62-7c3h](https://github.com/advisories/GHSA-j2jg-fq62-7c3h) (CVE-2025-23042) | CRITICAL | Gradio Blocked Path ACL Bypass Vulnerability | introduced 0, fixed 5.11.0 | 5.11.0 | 2025-01-14 |
| [GHSA-rhm9-gp5p-5248](https://github.com/advisories/GHSA-rhm9-gp5p-5248) (CVE-2024-51751) | MODERATE | Gradio vulnerable to arbitrary file read with File and UploadButton components | introduced 5.0.0, fixed 5.5.0 | 5.5.0 | 2024-11-06 |
| [GHSA-3gf9-wv65-gwh9](https://github.com/advisories/GHSA-3gf9-wv65-gwh9) (CVE-2024-48052) | MODERATE | gradio Server Side Request Forgery vulnerability | introduced 0, last_affected 4.42.0 |  | 2024-11-05 |
| [GHSA-26jh-r8g2-6fpr](https://github.com/advisories/GHSA-26jh-r8g2-6fpr) | LOW | Gradio's dropdown component pre-process step does not limit the values to those in the dropdown list | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-gvv6-33j7-884g](https://github.com/advisories/GHSA-gvv6-33j7-884g) (CVE-2024-47872) | MODERATE | Gradio has an XSS on every Gradio server via upload of HTML files, JS files, or SVG files | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-279j-x4gx-hfrh](https://github.com/advisories/GHSA-279j-x4gx-hfrh) (CVE-2024-47871) | HIGH | Gradio uses insecure communication between the FRP client and server | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-xh2x-3mrm-fwqm](https://github.com/advisories/GHSA-xh2x-3mrm-fwqm) (CVE-2024-47870) | HIGH | Gradio has a race condition in update_root_in_config may redirect user traffic | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-j757-pf57-f8r4](https://github.com/advisories/GHSA-j757-pf57-f8r4) (CVE-2024-47869) | MODERATE | Gradio performs a non-constant-time comparison when comparing hashes | introduced 0, fixed 4.44.0 | 4.44.0 | 2024-10-10 |
| [GHSA-4q3c-cj7g-jcwf](https://github.com/advisories/GHSA-4q3c-cj7g-jcwf) (CVE-2024-47868) | MODERATE | Gradio has several components with post-process steps allow arbitrary file leaks | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-8c87-gvhj-xm8m](https://github.com/advisories/GHSA-8c87-gvhj-xm8m) (CVE-2024-47867) | HIGH | Gradio lacks integrity checking on the downloaded FRP client | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-hm3c-93pg-4cxw](https://github.com/advisories/GHSA-hm3c-93pg-4cxw) (CVE-2024-47168) | LOW | In Gradio, the \`enable_monitoring\` flag set to \`False\` does not disable monitoring | introduced 0, fixed 4.44.0 | 4.44.0 | 2024-10-10 |
| [GHSA-576c-3j53-r9jj](https://github.com/advisories/GHSA-576c-3j53-r9jj) (CVE-2024-47167) | MODERATE | Gradio vulnerable to SSRF in the path parameter of /queue/join | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-37qc-qgx6-9xjv](https://github.com/advisories/GHSA-37qc-qgx6-9xjv) (CVE-2024-47166) | MODERATE | Gradio has a one-level read path traversal in \`/custom_component\` | introduced 0, fixed 4.44.0 | 4.44.0 | 2024-10-10 |
| [GHSA-89v2-pqfv-c5r9](https://github.com/advisories/GHSA-89v2-pqfv-c5r9) (CVE-2024-47165) | MODERATE | Gradio's CORS origin validation accepts the null origin | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-77xq-6g77-h274](https://github.com/advisories/GHSA-77xq-6g77-h274) (CVE-2024-47164) | MODERATE | Gradio's \`is_in_or_equal\` function may be bypassed | introduced 0, fixed 5.0.0 | 5.0.0 | 2024-10-10 |
| [GHSA-3c67-5hwx-f6wx](https://github.com/advisories/GHSA-3c67-5hwx-f6wx) (CVE-2024-47084) | HIGH | Gradios's CORS origin validation is not performed when the request has a cookie | introduced 0, fixed 4.44.0 | 4.44.0 | 2024-10-10 |
| [GHSA-m842-4qm8-7gpq](https://github.com/advisories/GHSA-m842-4qm8-7gpq) (CVE-2024-1728) | CRITICAL | Gradio allows users to access arbitrary files | introduced 0, fixed 4.19.2 | 4.19.2 | 2024-09-25 |
| [GHSA-g6c9-f4xm-9j4x](https://github.com/advisories/GHSA-g6c9-f4xm-9j4x) (CVE-2024-4940) | MODERATE | Open redirect in gradio | introduced 0, last_affected 4.36.1 |  | 2024-06-22 |
| [GHSA-6v6g-j5fq-hpvw](https://github.com/advisories/GHSA-6v6g-j5fq-hpvw) (CVE-2024-4941) | HIGH | Local file inclusion in gradio | introduced 0, fixed 4.31.3 | 4.31.3 | 2024-06-06 |
| [GHSA-973g-55hp-3frw](https://github.com/advisories/GHSA-973g-55hp-3frw) (CVE-2024-4325) | HIGH | Server-Side Request Forgery in gradio | introduced 0, last_affected 4.36.0 |  | 2024-06-06 |
| [GHSA-48cq-79qq-6f7x](https://github.com/advisories/GHSA-48cq-79qq-6f7x) (CVE-2024-1727) | MODERATE | Gradio applications running locally vulnerable to 3rd party websites accessing routes and uploading files | introduced 0, fixed 4.19.2 | 4.19.2 | 2024-05-21 |
| [GHSA-34rf-p3r3-58x2](https://github.com/advisories/GHSA-34rf-p3r3-58x2) (CVE-2024-34511) | MODERATE | Gradio's Component Server does not properly consider\` \_is_server_fn\` for functions | introduced 0, fixed 4.13.0 | 4.13.0 | 2024-05-05 |
| [GHSA-rvfh-h6c7-fc3c](https://github.com/advisories/GHSA-rvfh-h6c7-fc3c) (CVE-2024-34510) | HIGH | Gradio allows credential leakage on Windows | introduced 0, fixed 4.20.0 | 4.20.0 | 2024-05-05 |
| [GHSA-g9cj-cfpp-4g2x](https://github.com/advisories/GHSA-g9cj-cfpp-4g2x) (CVE-2024-1561) | HIGH | gradio vulnerable to Path Traversal | introduced 0, fixed 4.13.0 | 4.13.0 | 2024-04-16 |
| [GHSA-qh6x-j82h-vpf9](https://github.com/advisories/GHSA-qh6x-j82h-vpf9) (CVE-2024-1183) | MODERATE | gradio Server-Side Request Forgery vulnerability | introduced 0, fixed 4.10.0 | 4.10.0 | 2024-04-16 |
| [GHSA-3f95-mxq2-2f63](https://github.com/advisories/GHSA-3f95-mxq2-2f63) (withdrawn) | HIGH | Duplicate Advisory: Gradio Local File Inclusion vulnerability | introduced 0, fixed 4.19.2 | 4.19.2 | 2024-04-10 |
| [GHSA-xcgp-r7r8-2hc9](https://github.com/advisories/GHSA-xcgp-r7r8-2hc9) (CVE-2024-1540) (withdrawn) | HIGH | Gradio's CI vulnerable to Command Injection | introduced 0, fixed 4.18.0 | 4.18.0 | 2024-03-27 |
| [GHSA-r364-m2j9-mf4h](https://github.com/advisories/GHSA-r364-m2j9-mf4h) (CVE-2024-2206) | HIGH | gradio Server-Side Request Forgery vulnerability | introduced 0, fixed 4.18.0 | 4.18.0 | 2024-03-27 |
| [GHSA-3x9g-xfj5-fq84](https://github.com/advisories/GHSA-3x9g-xfj5-fq84) (withdrawn) | MODERATE | Duplicate Advisory: Cross-Site Request Forgery in Gradio | introduced 0, fixed 4.19.2 | 4.19.2 | 2024-03-21 |
| [GHSA-hmx6-r76c-85g9](https://github.com/advisories/GHSA-hmx6-r76c-85g9) (CVE-2024-1729) | MODERATE | Gradio apps vulnerable to timing attacks to guess password | introduced 0, fixed 4.19.2 | 4.19.2 | 2024-02-22 |
| [GHSA-f3h9-8phc-6gvh](https://github.com/advisories/GHSA-f3h9-8phc-6gvh) (CVE-2024-0964) | HIGH | Gradio Path Traversal vulnerability | introduced 0, fixed 4.9.0 | 4.9.0 | 2024-02-06 |
| [GHSA-6qm2-wpxq-7qh2](https://github.com/advisories/GHSA-6qm2-wpxq-7qh2) (CVE-2023-51449) | HIGH | Gradio makes the \`/file\` secure against file traversal and server-side request forgery attacks | introduced 0, fixed 4.11.0 | 4.11.0 | 2023-12-21 |
| [GHSA-gqvf-3hgp-5hxv](https://github.com/advisories/GHSA-gqvf-3hgp-5hxv) (CVE-2023-6572) | CRITICAL | Gradio Exposure of Sensitive Information to an Unauthorized Actor vulnerability | introduced 0, fixed 4.14.0 | 4.14.0 | 2023-12-14 |
| [GHSA-v4q9-qgqf-7jwp](https://github.com/advisories/GHSA-v4q9-qgqf-7jwp) (CVE-2023-41626) | MODERATE | Gradio arbitrary file upload vulnerability | introduced 0, last_affected 3.27.0 |  | 2023-09-16 |
| [GHSA-3qqg-pgqq-3695](https://github.com/advisories/GHSA-3qqg-pgqq-3695) (CVE-2023-34239) | MODERATE | Gradio vulnerable to arbitrary file read and proxying of arbitrary URLs | introduced 0, fixed 3.34.0 | 3.34.0 | 2023-06-09 |
| [GHSA-3x5j-9vwr-8rr5](https://github.com/advisories/GHSA-3x5j-9vwr-8rr5) (CVE-2023-25823) | MODERATE | Update share links to use FRP instead of SSH tunneling | introduced 0, fixed 3.13.1 | 3.13.1 | 2023-02-23 |
| [GHSA-f8xq-q7px-wg8c](https://github.com/advisories/GHSA-f8xq-q7px-wg8c) (CVE-2022-24770) | HIGH | Improper Neutralization of Formula Elements in a CSV File in Gradio Flagging | introduced 0, fixed 2.8.11 | 2.8.11 | 2022-03-18 |
| [GHSA-rhq2-3vr9-6mcr](https://github.com/advisories/GHSA-rhq2-3vr9-6mcr) (CVE-2021-43831) | CRITICAL | Files on the host computer can be accessed from the Gradio interface | introduced 0, fixed 2.5.0 | 2.5.0 | 2022-01-21 |
