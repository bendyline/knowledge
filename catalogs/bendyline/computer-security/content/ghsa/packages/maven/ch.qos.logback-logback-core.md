---
id: "ghsa-package-maven-ch.qos.logback-logback-core"
title: "ch.qos.logback:logback-core"
aliases:
  - "Maven/ch.qos.logback:logback-core"
  - "ch.qos.logback:logback-core (Maven)"
  - "pkg:maven/ch.qos.logback/logback-core"
  - "logback-core"
ghsaPackage:
  ecosystem: "Maven"
  name: "ch.qos.logback:logback-core"
  advisories: 17
  low: 5
  moderate: 5
  high: 6
  critical: 1
  latest: "2026-06-01"
---

# ch.qos.logback\:logback-core

Security advisories reviewed by GitHub for the Maven package ch.qos.logback\:logback-core: 17 advisories (1 critical, 6 high, 5 moderate, 5 low), most recently published 2026-06-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=ch.qos.logback%3Alogback-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jhq6-gfmj-v8fx](https://github.com/advisories/GHSA-jhq6-gfmj-v8fx) (CVE-2026-10532) | LOW | Logback vulnerable to Object Injection through HardenedObjectInputStream modules | introduced 0, fixed 1.5.34 | 1.5.34 | 2026-06-01 |
| [GHSA-p47f-322f-whfh](https://github.com/advisories/GHSA-p47f-322f-whfh) (CVE-2026-9828) | LOW | QOS.CH Sarl logback logback-core has a deserialization of untrusted data vulnerability | introduced 0, fixed 1.5.33 | 1.5.33 | 2026-05-28 |
| [GHSA-qqpg-mvqg-649v](https://github.com/advisories/GHSA-qqpg-mvqg-649v) (CVE-2026-1225) | LOW | Logback allows an attacker to instantiate classes already present on the class path | introduced 0, fixed 1.5.25 | 1.5.25 | 2026-01-22 |
| [GHSA-25qh-j22f-pwp8](https://github.com/advisories/GHSA-25qh-j22f-pwp8) (CVE-2025-11226) | MODERATE | QOS.CH logback-core is vulnerable to Arbitrary Code Execution through file processing | introduced 1.4.0, fixed 1.5.19 | 1.5.19 | 2025-10-01 |
| [GHSA-25qh-j22f-pwp8](https://github.com/advisories/GHSA-25qh-j22f-pwp8) (CVE-2025-11226) | MODERATE | QOS.CH logback-core is vulnerable to Arbitrary Code Execution through file processing | introduced 0, fixed 1.3.16 | 1.3.16 | 2025-10-01 |
| [GHSA-6v67-2wr5-gvf4](https://github.com/advisories/GHSA-6v67-2wr5-gvf4) (CVE-2024-12801) | LOW | QOS.CH logback-core Server-Side Request Forgery vulnerability | introduced 1.4.0, fixed 1.5.13 | 1.5.13 | 2024-12-19 |
| [GHSA-6v67-2wr5-gvf4](https://github.com/advisories/GHSA-6v67-2wr5-gvf4) (CVE-2024-12801) | LOW | QOS.CH logback-core Server-Side Request Forgery vulnerability | introduced 0, fixed 1.3.15 | 1.3.15 | 2024-12-19 |
| [GHSA-pr98-23f8-jwxv](https://github.com/advisories/GHSA-pr98-23f8-jwxv) (CVE-2024-12798) | MODERATE | QOS.CH logback-core Expression Language Injection vulnerability | introduced 1.4.0, fixed 1.5.13 | 1.5.13 | 2024-12-19 |
| [GHSA-pr98-23f8-jwxv](https://github.com/advisories/GHSA-pr98-23f8-jwxv) (CVE-2024-12798) | MODERATE | QOS.CH logback-core Expression Language Injection vulnerability | introduced 0, fixed 1.3.15 | 1.3.15 | 2024-12-19 |
| [GHSA-gm62-rw4g-vrc4](https://github.com/advisories/GHSA-gm62-rw4g-vrc4) (CVE-2023-6481) | HIGH | Logback is vulnerable to an attacker mounting a Denial-Of-Service attack by sending poisoned data | introduced 1.4.13, fixed 1.4.14; versions 1.4.13 | 1.4.14 | 2023-12-04 |
| [GHSA-gm62-rw4g-vrc4](https://github.com/advisories/GHSA-gm62-rw4g-vrc4) (CVE-2023-6481) | HIGH | Logback is vulnerable to an attacker mounting a Denial-Of-Service attack by sending poisoned data | introduced 1.3.13, fixed 1.3.14; versions 1.3.13 | 1.3.14 | 2023-12-04 |
| [GHSA-gm62-rw4g-vrc4](https://github.com/advisories/GHSA-gm62-rw4g-vrc4) (CVE-2023-6481) | HIGH | Logback is vulnerable to an attacker mounting a Denial-Of-Service attack by sending poisoned data | introduced 1.2.12, fixed 1.2.13; versions 1.2.12 | 1.2.13 | 2023-12-04 |
| [GHSA-vmq6-5m68-f53m](https://github.com/advisories/GHSA-vmq6-5m68-f53m) (CVE-2023-6378) | HIGH | logback serialization vulnerability | introduced 1.3.0, fixed 1.3.12 | 1.3.12 | 2023-11-29 |
| [GHSA-vmq6-5m68-f53m](https://github.com/advisories/GHSA-vmq6-5m68-f53m) (CVE-2023-6378) | HIGH | logback serialization vulnerability | introduced 1.4.0, fixed 1.4.12 | 1.4.12 | 2023-11-29 |
| [GHSA-vmq6-5m68-f53m](https://github.com/advisories/GHSA-vmq6-5m68-f53m) (CVE-2023-6378) | HIGH | logback serialization vulnerability | introduced 0, fixed 1.2.13 | 1.2.13 | 2023-11-29 |
| [GHSA-668q-qrv7-99fm](https://github.com/advisories/GHSA-668q-qrv7-99fm) (CVE-2021-42550) | MODERATE | Deserialization of Untrusted Data in logback | introduced 0, fixed 1.2.9 | 1.2.9 | 2021-12-17 |
| [GHSA-vmfg-rjjm-rjrj](https://github.com/advisories/GHSA-vmfg-rjjm-rjrj) (CVE-2017-5929) | CRITICAL | QOS.ch Logback vulnerable to Deserialization of Untrusted Data | introduced 0, fixed 1.2.0 | 1.2.0 | 2021-06-07 |
