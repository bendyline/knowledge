---
id: "ghsa-package-maven-org.postgresql-postgresql"
title: "org.postgresql:postgresql"
aliases:
  - "Maven/org.postgresql:postgresql"
  - "org.postgresql:postgresql (Maven)"
  - "pkg:maven/org.postgresql/postgresql"
  - "postgresql"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.postgresql:postgresql"
  advisories: 28
  high: 10
  critical: 12
  moderate: 5
  low: 1
  latest: "2026-07-21"
---

# org.postgresql\:postgresql

Security advisories reviewed by GitHub for the Maven package org.postgresql\:postgresql: 28 advisories (12 critical, 10 high, 5 moderate, 1 low), most recently published 2026-07-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.postgresql%3Apostgresql>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j92g-9f8w-j867](https://github.com/advisories/GHSA-j92g-9f8w-j867) (CVE-2026-54291) | HIGH | PostgreSQL JDBC Driver: Silent channel-binding authentication downgrade via unsupported certificate algorithms | introduced 42.7.4, fixed 42.7.12 | 42.7.12 | 2026-07-21 |
| [GHSA-98qh-xjc8-98pq](https://github.com/advisories/GHSA-98qh-xjc8-98pq) (CVE-2026-42198) | HIGH | pgjdbc: Unbounded PBKDF2 iterations in SCRAM authentication allows CPU exhaustion DoS | introduced 42.2.0, fixed 42.7.11 | 42.7.11 | 2026-05-05 |
| [GHSA-hq9p-pm7w-8p54](https://github.com/advisories/GHSA-hq9p-pm7w-8p54) (CVE-2025-49146) | HIGH | pgjdbc Client Allows Fallback to Insecure Authentication Despite channelBinding=require Configuration | introduced 42.7.4, fixed 42.7.7 | 42.7.7 | 2025-06-11 |
| [GHSA-24rp-q3w6-vc56](https://github.com/advisories/GHSA-24rp-q3w6-vc56) (CVE-2024-1597) | CRITICAL | org.postgresql\:postgresql vulnerable to SQL Injection via line comment generation | introduced 0, fixed 42.2.28 | 42.2.28 | 2024-02-21 |
| [GHSA-24rp-q3w6-vc56](https://github.com/advisories/GHSA-24rp-q3w6-vc56) (CVE-2024-1597) | CRITICAL | org.postgresql\:postgresql vulnerable to SQL Injection via line comment generation | introduced 42.3.0, fixed 42.3.9 | 42.3.9 | 2024-02-21 |
| [GHSA-24rp-q3w6-vc56](https://github.com/advisories/GHSA-24rp-q3w6-vc56) (CVE-2024-1597) | CRITICAL | org.postgresql\:postgresql vulnerable to SQL Injection via line comment generation | introduced 42.4.0, fixed 42.4.4 | 42.4.4 | 2024-02-21 |
| [GHSA-24rp-q3w6-vc56](https://github.com/advisories/GHSA-24rp-q3w6-vc56) (CVE-2024-1597) | CRITICAL | org.postgresql\:postgresql vulnerable to SQL Injection via line comment generation | introduced 42.5.0, fixed 42.5.5 | 42.5.5 | 2024-02-21 |
| [GHSA-24rp-q3w6-vc56](https://github.com/advisories/GHSA-24rp-q3w6-vc56) (CVE-2024-1597) | CRITICAL | org.postgresql\:postgresql vulnerable to SQL Injection via line comment generation | introduced 42.6.0, fixed 42.6.1 | 42.6.1 | 2024-02-21 |
| [GHSA-24rp-q3w6-vc56](https://github.com/advisories/GHSA-24rp-q3w6-vc56) (CVE-2024-1597) | CRITICAL | org.postgresql\:postgresql vulnerable to SQL Injection via line comment generation | introduced 42.7.0, fixed 42.7.2 | 42.7.2 | 2024-02-21 |
| [GHSA-xfg6-62px-cxc2](https://github.com/advisories/GHSA-xfg6-62px-cxc2) (withdrawn) | CRITICAL | Duplicate Advisory: SQL injection in pgjdbc | introduced 42.7.0, fixed 42.7.2 | 42.7.2 | 2024-02-19 |
| [GHSA-xfg6-62px-cxc2](https://github.com/advisories/GHSA-xfg6-62px-cxc2) (withdrawn) | CRITICAL | Duplicate Advisory: SQL injection in pgjdbc | introduced 42.6.0, fixed 42.6.1 | 42.6.1 | 2024-02-19 |
| [GHSA-xfg6-62px-cxc2](https://github.com/advisories/GHSA-xfg6-62px-cxc2) (withdrawn) | CRITICAL | Duplicate Advisory: SQL injection in pgjdbc | introduced 42.5.0, fixed 42.5.5 | 42.5.5 | 2024-02-19 |
| [GHSA-xfg6-62px-cxc2](https://github.com/advisories/GHSA-xfg6-62px-cxc2) (withdrawn) | CRITICAL | Duplicate Advisory: SQL injection in pgjdbc | introduced 42.4.0, fixed 42.4.4 | 42.4.4 | 2024-02-19 |
| [GHSA-xfg6-62px-cxc2](https://github.com/advisories/GHSA-xfg6-62px-cxc2) (withdrawn) | CRITICAL | Duplicate Advisory: SQL injection in pgjdbc | introduced 42.3.0, fixed 42.3.9 | 42.3.9 | 2024-02-19 |
| [GHSA-xfg6-62px-cxc2](https://github.com/advisories/GHSA-xfg6-62px-cxc2) (withdrawn) | CRITICAL | Duplicate Advisory: SQL injection in pgjdbc | introduced 0, fixed 42.2.8 | 42.2.8 | 2024-02-19 |
| [GHSA-562r-vg33-8x8h](https://github.com/advisories/GHSA-562r-vg33-8x8h) (CVE-2022-41946) | MODERATE | TemporaryFolder on unix-like systems does not limit access to created files | introduced 42.2.0, fixed 42.2.27 | 42.2.27 | 2022-11-23 |
| [GHSA-562r-vg33-8x8h](https://github.com/advisories/GHSA-562r-vg33-8x8h) (CVE-2022-41946) | MODERATE | TemporaryFolder on unix-like systems does not limit access to created files | introduced 42.3.0, fixed 42.3.8 | 42.3.8 | 2022-11-23 |
| [GHSA-562r-vg33-8x8h](https://github.com/advisories/GHSA-562r-vg33-8x8h) (CVE-2022-41946) | MODERATE | TemporaryFolder on unix-like systems does not limit access to created files | introduced 42.4.0, fixed 42.4.3 | 42.4.3 | 2022-11-23 |
| [GHSA-562r-vg33-8x8h](https://github.com/advisories/GHSA-562r-vg33-8x8h) (CVE-2022-41946) | MODERATE | TemporaryFolder on unix-like systems does not limit access to created files | introduced 42.5.0, fixed 42.5.1 | 42.5.1 | 2022-11-23 |
| [GHSA-r38f-c4h4-hqq2](https://github.com/advisories/GHSA-r38f-c4h4-hqq2) (CVE-2022-31197) | HIGH | PostgreSQL JDBC Driver SQL Injection in ResultSet.refreshRow() with malicious column names | introduced 0, fixed 42.2.26 | 42.2.26 | 2022-08-06 |
| [GHSA-r38f-c4h4-hqq2](https://github.com/advisories/GHSA-r38f-c4h4-hqq2) (CVE-2022-31197) | HIGH | PostgreSQL JDBC Driver SQL Injection in ResultSet.refreshRow() with malicious column names | introduced 42.4.0, fixed 42.4.1 | 42.4.1 | 2022-08-06 |
| [GHSA-r38f-c4h4-hqq2](https://github.com/advisories/GHSA-r38f-c4h4-hqq2) (CVE-2022-31197) | HIGH | PostgreSQL JDBC Driver SQL Injection in ResultSet.refreshRow() with malicious column names | introduced 42.3.0, fixed 42.3.7 | 42.3.7 | 2022-08-06 |
| [GHSA-h86w-m5rm-xr33](https://github.com/advisories/GHSA-h86w-m5rm-xr33) (CVE-2012-1618) | HIGH | Unescaped parameters in the PostgreSQL JDBC driver | introduced 0, fixed 8.2 | 8.2 | 2022-05-17 |
| [GHSA-727h-hrw8-jg8q](https://github.com/advisories/GHSA-727h-hrw8-jg8q) (CVE-2022-26520) | LOW | Path traversal in org.postgresql\:postgresql | introduced 42.1.0, fixed 42.3.3 | 42.3.3 | 2022-03-11 |
| [GHSA-673j-qm5f-xpv8](https://github.com/advisories/GHSA-673j-qm5f-xpv8) | MODERATE | pgjdbc Arbitrary File Write Vulnerability | introduced 42.1.0, fixed 42.3.3 | 42.3.3 | 2022-02-16 |
| [GHSA-88cc-g835-76rp](https://github.com/advisories/GHSA-88cc-g835-76rp) (CVE-2020-13692) | HIGH | Improper Restriction of XML External Entity Reference | introduced 9.4.1212.jre6, fixed 42.2.13 | 42.2.13 | 2022-02-10 |
| [GHSA-v7wg-cpwc-24m4](https://github.com/advisories/GHSA-v7wg-cpwc-24m4) (CVE-2022-21724) | HIGH | pgjdbc Does Not Check Class Instantiation when providing Plugin Classes | introduced 9.4.1208, fixed 42.2.25 | 42.2.25 | 2022-02-02 |
| [GHSA-v7wg-cpwc-24m4](https://github.com/advisories/GHSA-v7wg-cpwc-24m4) (CVE-2022-21724) | HIGH | pgjdbc Does Not Check Class Instantiation when providing Plugin Classes | introduced 42.3.0, fixed 42.3.2 | 42.3.2 | 2022-02-02 |
