---
id: "ghsa-package-pypi-pyspark"
title: "pyspark"
aliases:
  - "PyPI/pyspark"
  - "pyspark (PyPI)"
  - "pkg:pypi/pyspark"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pyspark"
  advisories: 17
  moderate: 7
  low: 2
  high: 6
  critical: 2
  latest: "2026-09-02"
---

# pyspark

Security advisories reviewed by GitHub for the PyPI package pyspark: 17 advisories (2 critical, 6 high, 7 moderate, 2 low), most recently published 2026-09-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pyspark>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9437-39hj-3c93](https://github.com/advisories/GHSA-9437-39hj-3c93) (CVE-2026-32773) | MODERATE | Apache Spark History Server allows stored cross-site scripting through unescaped application names | introduced 3.0.0, fixed 3.5.8 | 3.5.8 | 2026-09-02 |
| [GHSA-6p6v-m64v-jx8q](https://github.com/advisories/GHSA-6p6v-m64v-jx8q) (CVE-2025-55039) | LOW | Apache Spark has Inadequate Encryption Strength | introduced 0, fixed 3.4.4 | 3.4.4 | 2025-10-15 |
| [GHSA-6p6v-m64v-jx8q](https://github.com/advisories/GHSA-6p6v-m64v-jx8q) (CVE-2025-55039) | LOW | Apache Spark has Inadequate Encryption Strength | introduced 3.5.0, fixed 3.5.2 | 3.5.2 | 2025-10-15 |
| [GHSA-59hw-j9g6-mfg3](https://github.com/advisories/GHSA-59hw-j9g6-mfg3) (CVE-2023-32007) | HIGH | Apache Spark UI vulnerable to Command Injection | introduced 3.1.1, fixed 3.2.2 | 3.2.2 | 2023-05-02 |
| [GHSA-329j-jfvr-rhr6](https://github.com/advisories/GHSA-329j-jfvr-rhr6) (CVE-2023-22946) | CRITICAL | Apache Spark vulnerable to Improper Privilege Management | introduced 0, fixed 3.3.2 | 3.3.2 | 2023-04-17 |
| [GHSA-43xg-8wmj-cw8h](https://github.com/advisories/GHSA-43xg-8wmj-cw8h) (CVE-2022-31777) | MODERATE | Apache Spark vulnerable to Log Injection | introduced 0, fixed 3.2.2 | 3.2.2 | 2022-11-01 |
| [GHSA-43xg-8wmj-cw8h](https://github.com/advisories/GHSA-43xg-8wmj-cw8h) (CVE-2022-31777) | MODERATE | Apache Spark vulnerable to Log Injection | introduced 3.3.0, fixed 3.3.1; versions 3.3.0 | 3.3.1 | 2022-11-01 |
| [GHSA-4x9r-j582-cgr8](https://github.com/advisories/GHSA-4x9r-j582-cgr8) (CVE-2022-33891) (known exploited: [CVE-2022-33891](../../../kev/2023/CVE-2022-33891.md)) | HIGH | Apache Spark UI can allow impersonation if ACLs enabled | introduced 0, fixed 3.1.3 | 3.1.3 | 2022-07-19 |
| [GHSA-4x9r-j582-cgr8](https://github.com/advisories/GHSA-4x9r-j582-cgr8) (CVE-2022-33891) (known exploited: [CVE-2022-33891](../../../kev/2023/CVE-2022-33891.md)) | HIGH | Apache Spark UI can allow impersonation if ACLs enabled | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2022-07-19 |
| [GHSA-9rr6-jpg7-9jg6](https://github.com/advisories/GHSA-9rr6-jpg7-9jg6) (CVE-2021-38296) | HIGH | Authentication Bypass by Capture-replay in Apache Spark | introduced 0, fixed 3.1.3 | 3.1.3 | 2022-03-11 |
| [GHSA-wgx7-jwwm-cgjv](https://github.com/advisories/GHSA-wgx7-jwwm-cgjv) (CVE-2020-9480) | CRITICAL | Improper Authentication in Apache Spark | introduced 0, fixed 2.4.6 | 2.4.6 | 2022-02-10 |
| [GHSA-fp5j-3fpf-mhj5](https://github.com/advisories/GHSA-fp5j-3fpf-mhj5) (CVE-2019-10099) | HIGH | Sensitive data written to disk unencrypted in Spark | introduced 0, fixed 2.3.3 | 2.3.3 | 2019-08-08 |
| [GHSA-6mqq-8r44-vmjc](https://github.com/advisories/GHSA-6mqq-8r44-vmjc) (CVE-2018-1334) | MODERATE | Exposure of Sensitive Information to an Unauthorized Actor in Apache Spark | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2019-03-14 |
| [GHSA-6mqq-8r44-vmjc](https://github.com/advisories/GHSA-6mqq-8r44-vmjc) (CVE-2018-1334) | MODERATE | Exposure of Sensitive Information to an Unauthorized Actor in Apache Spark | introduced 0, fixed 2.1.3 | 2.1.3 | 2019-03-14 |
| [GHSA-fvxv-9xxr-h7wj](https://github.com/advisories/GHSA-fvxv-9xxr-h7wj) (CVE-2018-11760) | MODERATE | Pyspark User Impersonation Vulnerability | introduced 2.3.0, fixed 2.3.2 | 2.3.2 | 2019-02-07 |
| [GHSA-fvxv-9xxr-h7wj](https://github.com/advisories/GHSA-fvxv-9xxr-h7wj) (CVE-2018-11760) | MODERATE | Pyspark User Impersonation Vulnerability | introduced 1.0.2, fixed 2.2.3 | 2.2.3 | 2019-02-07 |
| [GHSA-8rhc-48pp-52gr](https://github.com/advisories/GHSA-8rhc-48pp-52gr) (CVE-2017-12612) | HIGH | Apache Spark Deserialization of Untrusted Data vulnerability | introduced 0, fixed 2.1.2 | 2.1.2 | 2018-11-09 |
