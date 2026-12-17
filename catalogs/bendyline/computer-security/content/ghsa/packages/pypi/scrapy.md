---
id: "ghsa-package-pypi-scrapy"
title: "scrapy"
aliases:
  - "PyPI/scrapy"
  - "scrapy (PyPI)"
  - "pkg:pypi/scrapy"
ghsaPackage:
  ecosystem: "PyPI"
  name: "scrapy"
  advisories: 19
  high: 13
  moderate: 6
  latest: "2026-09-02"
---

# scrapy

Security advisories reviewed by GitHub for the PyPI package scrapy: 19 advisories (13 high, 6 moderate), most recently published 2026-09-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=scrapy>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-76g3-c3x4-crvx](https://github.com/advisories/GHSA-76g3-c3x4-crvx) (CVE-2026-84366) | HIGH | Scrapy: S3DownloadHandler sends signed S3 requests over plaintext HTTP by default | introduced 0, fixed 2.17 | 2.17 | 2026-09-02 |
| [GHSA-cg34-w3fm-82h3](https://github.com/advisories/GHSA-cg34-w3fm-82h3) (withdrawn) | HIGH | Duplicate Advisory: Scrapy leaks the authorization header on same-domain but cross-origin redirects | introduced 0, fixed 2.11.2 | 2.11.2 | 2024-05-20 |
| [GHSA-4q82-j5c2-g2c5](https://github.com/advisories/GHSA-4q82-j5c2-g2c5) (withdrawn) | HIGH | Duplicate Advisory: Scrapy authorization header leakage on cross-domain redirect | introduced 0, fixed 2.11.1 | 2.11.1 | 2024-04-16 |
| [GHSA-rmqv-7v3j-mr7p](https://github.com/advisories/GHSA-rmqv-7v3j-mr7p) (withdrawn) | HIGH | Duplicate Advisory: Scrapy decompression bomb vulnerability | introduced 0, fixed 2.11.1 | 2.11.1 | 2024-04-16 |
| [GHSA-7c9g-vj9m-8pm6](https://github.com/advisories/GHSA-7c9g-vj9m-8pm6) (withdrawn) | HIGH | Duplicate Advisory: ReDos vulnerability of XMLFeedSpider | introduced 2, fixed 2.11.1 | 2.11.1 | 2024-02-28 |
| [GHSA-7c9g-vj9m-8pm6](https://github.com/advisories/GHSA-7c9g-vj9m-8pm6) (withdrawn) | HIGH | Duplicate Advisory: ReDos vulnerability of XMLFeedSpider | introduced 0, fixed 1.8.4 | 1.8.4 | 2024-02-28 |
| [GHSA-7j7m-v7m3-jqm7](https://github.com/advisories/GHSA-7j7m-v7m3-jqm7) (CVE-2024-3572) | HIGH | Scrapy decompression bomb vulnerability | introduced 2.0.0, fixed 2.11.1 | 2.11.1 | 2024-02-16 |
| [GHSA-7j7m-v7m3-jqm7](https://github.com/advisories/GHSA-7j7m-v7m3-jqm7) (CVE-2024-3572) | HIGH | Scrapy decompression bomb vulnerability | introduced 0, fixed 1.8.4 | 1.8.4 | 2024-02-16 |
| [GHSA-cw9j-q3vf-hrrv](https://github.com/advisories/GHSA-cw9j-q3vf-hrrv) (CVE-2024-3574) | HIGH | Scrapy authorization header leakage on cross-domain redirect | introduced 2, fixed 2.11.1 | 2.11.1 | 2024-02-15 |
| [GHSA-cw9j-q3vf-hrrv](https://github.com/advisories/GHSA-cw9j-q3vf-hrrv) (CVE-2024-3574) | HIGH | Scrapy authorization header leakage on cross-domain redirect | introduced 0, fixed 1.8.4 | 1.8.4 | 2024-02-15 |
| [GHSA-cc65-xxvf-f7r9](https://github.com/advisories/GHSA-cc65-xxvf-f7r9) (CVE-2024-1892) | HIGH | Scrapy vulnerable to ReDoS via XMLFeedSpider | introduced 2, fixed 2.11.1 | 2.11.1 | 2024-02-15 |
| [GHSA-cc65-xxvf-f7r9](https://github.com/advisories/GHSA-cc65-xxvf-f7r9) (CVE-2024-1892) | HIGH | Scrapy vulnerable to ReDoS via XMLFeedSpider | introduced 0, fixed 1.8.4 | 1.8.4 | 2024-02-15 |
| [GHSA-9x8m-2xpf-crp3](https://github.com/advisories/GHSA-9x8m-2xpf-crp3) | MODERATE | Scrapy before 2.6.2 and 1.8.3 vulnerable to one proxy sending credentials to another | introduced 0, fixed 1.8.3 | 1.8.3 | 2022-07-29 |
| [GHSA-9x8m-2xpf-crp3](https://github.com/advisories/GHSA-9x8m-2xpf-crp3) | MODERATE | Scrapy before 2.6.2 and 1.8.3 vulnerable to one proxy sending credentials to another | introduced 2.0.0, fixed 2.6.2 | 2.6.2 | 2022-07-29 |
| [GHSA-h7wm-ph43-c39p](https://github.com/advisories/GHSA-h7wm-ph43-c39p) (CVE-2017-14158) | HIGH | Scrapy denial of service vulnerability | introduced 0.7, last_affected 2.15.2 |  | 2022-05-17 |
| [GHSA-mfjm-vh54-3f96](https://github.com/advisories/GHSA-mfjm-vh54-3f96) | MODERATE | Scrapy cookie-setting is not restricted based on the public suffix list | introduced 0, fixed 1.8.2 | 1.8.2 | 2022-03-01 |
| [GHSA-mfjm-vh54-3f96](https://github.com/advisories/GHSA-mfjm-vh54-3f96) | MODERATE | Scrapy cookie-setting is not restricted based on the public suffix list | introduced 2.0.0, fixed 2.6.0 | 2.6.0 | 2022-03-01 |
| [GHSA-cjvr-mfj7-j4j8](https://github.com/advisories/GHSA-cjvr-mfj7-j4j8) (CVE-2022-0577) | MODERATE | Incorrect Authorization and Exposure of Sensitive Information to an Unauthorized Actor in scrapy | introduced 0, fixed 1.8.2 | 1.8.2 | 2022-03-01 |
| [GHSA-cjvr-mfj7-j4j8](https://github.com/advisories/GHSA-cjvr-mfj7-j4j8) (CVE-2022-0577) | MODERATE | Incorrect Authorization and Exposure of Sensitive Information to an Unauthorized Actor in scrapy | introduced 2.0.0, fixed 2.6.0 | 2.6.0 | 2022-03-01 |
