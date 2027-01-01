---
id: "ghsa-package-pypi-urllib3"
title: "urllib3"
aliases:
  - "PyPI/urllib3"
  - "urllib3 (PyPI)"
  - "pkg:pypi/urllib3"
ghsaPackage:
  ecosystem: "PyPI"
  name: "urllib3"
  advisories: 25
  moderate: 12
  high: 12
  critical: 1
  latest: "2026-09-30"
---

# urllib3

Security advisories reviewed by GitHub for the PyPI package urllib3: 25 advisories (1 critical, 12 high, 12 moderate), most recently published 2026-09-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=urllib3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gh4c-6fx4-qh6g](https://github.com/advisories/GHSA-gh4c-6fx4-qh6g) (CVE-2026-97688) | MODERATE | urllib3: Chunked Deflate streaming can enter an infinite loop | introduced 2.6.2, fixed 2.8.0 | 2.8.0 | 2026-09-30 |
| [GHSA-vxq7-64xx-v4gw](https://github.com/advisories/GHSA-vxq7-64xx-v4gw) (CVE-2026-97689) | HIGH | urllib3: HTTPResponse.stream()/read_chunked() buffers an unbounded chunk-size line into memory | introduced 1.10.3, fixed 2.8.0 | 2.8.0 | 2026-09-30 |
| [GHSA-8988-9cw3-xx77](https://github.com/advisories/GHSA-8988-9cw3-xx77) (CVE-2026-97687) | HIGH | urllib3: HTTPS proxy TLS configuration may be ignored or overridden | introduced 1.26.0, fixed 2.8.0 | 2.8.0 | 2026-09-30 |
| [GHSA-mf9v-mfxr-j63j](https://github.com/advisories/GHSA-mf9v-mfxr-j63j) (CVE-2026-44432) | HIGH | urllib3: Decompression-bomb safeguards bypassed in parts of the streaming API | introduced 2.6.0, fixed 2.7.0 | 2.7.0 | 2026-05-11 |
| [GHSA-qccp-gfcp-xxvc](https://github.com/advisories/GHSA-qccp-gfcp-xxvc) (CVE-2026-44431) | HIGH | urllib3: Sensitive headers forwarded across origins in proxied low-level redirects | introduced 1.23, fixed 2.7.0 | 2.7.0 | 2026-05-11 |
| [GHSA-38jv-5279-wg99](https://github.com/advisories/GHSA-38jv-5279-wg99) (CVE-2026-21441) | HIGH | Decompression-bomb safeguards bypassed when following HTTP redirects (streaming API) | introduced 1.22, fixed 2.6.3 | 2.6.3 | 2026-01-07 |
| [GHSA-2xpw-w6gg-jr37](https://github.com/advisories/GHSA-2xpw-w6gg-jr37) (CVE-2025-66471) | HIGH | urllib3 streaming API improperly handles highly compressed data | introduced 1.0, fixed 2.6.0 | 2.6.0 | 2025-12-05 |
| [GHSA-gm62-xv2j-4w53](https://github.com/advisories/GHSA-gm62-xv2j-4w53) (CVE-2025-66418) | HIGH | urllib3 allows an unbounded number of links in the decompression chain | introduced 1.24, fixed 2.6.0 | 2.6.0 | 2025-12-05 |
| [GHSA-48p4-8xcf-vxj5](https://github.com/advisories/GHSA-48p4-8xcf-vxj5) (CVE-2025-50182) | MODERATE | urllib3 does not control redirects in browsers and Node.js | introduced 2.2.0, fixed 2.5.0 | 2.5.0 | 2025-06-18 |
| [GHSA-pq67-6m6q-mj2v](https://github.com/advisories/GHSA-pq67-6m6q-mj2v) (CVE-2025-50181) | MODERATE | urllib3 redirects are not disabled when retries are disabled on PoolManager instantiation | introduced 0, fixed 2.5.0 | 2.5.0 | 2025-06-18 |
| [GHSA-34jh-p97f-mpxf](https://github.com/advisories/GHSA-34jh-p97f-mpxf) (CVE-2024-37891) | MODERATE | urllib3's Proxy-Authorization request header isn't stripped during cross-origin redirects | introduced 0, fixed 1.26.19 | 1.26.19 | 2024-06-17 |
| [GHSA-34jh-p97f-mpxf](https://github.com/advisories/GHSA-34jh-p97f-mpxf) (CVE-2024-37891) | MODERATE | urllib3's Proxy-Authorization request header isn't stripped during cross-origin redirects | introduced 2.0.0, fixed 2.2.2 | 2.2.2 | 2024-06-17 |
| [GHSA-g4mx-q9vg-27p4](https://github.com/advisories/GHSA-g4mx-q9vg-27p4) (CVE-2023-45803) | MODERATE | urllib3's request body not stripped after redirect from 303 status changes request method to GET | introduced 2.0.0, fixed 2.0.7 | 2.0.7 | 2023-10-17 |
| [GHSA-g4mx-q9vg-27p4](https://github.com/advisories/GHSA-g4mx-q9vg-27p4) (CVE-2023-45803) | MODERATE | urllib3's request body not stripped after redirect from 303 status changes request method to GET | introduced 0, fixed 1.26.18 | 1.26.18 | 2023-10-17 |
| [GHSA-gwvm-45gx-3cf8](https://github.com/advisories/GHSA-gwvm-45gx-3cf8) (CVE-2018-25091) | MODERATE | Authorization Header forwarded on redirect | introduced 0, fixed 1.24.2 | 1.24.2 | 2023-10-15 |
| [GHSA-v845-jxx5-vc9f](https://github.com/advisories/GHSA-v845-jxx5-vc9f) (CVE-2023-43804) | HIGH | \`Cookie\` HTTP header isn't stripped on cross-origin redirects | introduced 2.0.0, fixed 2.0.6 | 2.0.6 | 2023-10-02 |
| [GHSA-v845-jxx5-vc9f](https://github.com/advisories/GHSA-v845-jxx5-vc9f) (CVE-2023-43804) | HIGH | \`Cookie\` HTTP header isn't stripped on cross-origin redirects | introduced 0, fixed 1.26.17 | 1.26.17 | 2023-10-02 |
| [GHSA-v4w5-p2hg-8fh6](https://github.com/advisories/GHSA-v4w5-p2hg-8fh6) (CVE-2016-9015) | MODERATE | Urllib3 Incorrect Certificate Validation | introduced 1.17, fixed 1.18.1 | 1.18.1 | 2022-05-17 |
| [GHSA-r64q-w8jr-g9qp](https://github.com/advisories/GHSA-r64q-w8jr-g9qp) (CVE-2019-11236) | MODERATE | Improper Neutralization of CRLF Sequences in urllib3 library for Python | introduced 0, fixed 1.24.3 | 1.24.3 | 2022-05-13 |
| [GHSA-wqvq-5m8c-6g24](https://github.com/advisories/GHSA-wqvq-5m8c-6g24) (CVE-2020-26137) | MODERATE | CRLF injection in urllib3 | introduced 0, fixed 1.25.9 | 1.25.9 | 2021-06-18 |
| [GHSA-q2q7-5pp4-w6pg](https://github.com/advisories/GHSA-q2q7-5pp4-w6pg) (CVE-2021-33503) | HIGH | Catastrophic backtracking in URL authority parser when passed URL containing many @ characters | introduced 1.25.4, fixed 1.26.5 | 1.26.5 | 2021-06-01 |
| [GHSA-hmv2-79q8-fv6g](https://github.com/advisories/GHSA-hmv2-79q8-fv6g) (CVE-2020-7212) | HIGH | Uncontrolled Resource Consumption in urllib3 | introduced 1.25.2, fixed 1.25.8 | 1.25.8 | 2021-04-30 |
| [GHSA-5phf-pp7p-vc2r](https://github.com/advisories/GHSA-5phf-pp7p-vc2r) (CVE-2021-28363) | MODERATE | Using default SSLContext for HTTPS requests in an HTTPS proxy doesn't verify certificate hostname for proxy connection | introduced 1.26.0, fixed 1.26.4 | 1.26.4 | 2021-03-19 |
| [GHSA-mh33-7rrq-662w](https://github.com/advisories/GHSA-mh33-7rrq-662w) (CVE-2019-11324) | HIGH | Improper Certificate Validation in urllib3 | introduced 0, fixed 1.24.2 | 1.24.2 | 2019-04-19 |
| [GHSA-www2-v7xj-xrc6](https://github.com/advisories/GHSA-www2-v7xj-xrc6) (CVE-2018-20060) | CRITICAL | Exposure of Sensitive Information to an Unauthorized Actor in urllib3 | introduced 0, fixed 1.23 | 1.23 | 2018-12-12 |
