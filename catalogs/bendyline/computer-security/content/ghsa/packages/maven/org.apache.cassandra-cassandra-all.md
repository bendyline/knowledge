---
id: "ghsa-package-maven-org.apache.cassandra-cassandra-all"
title: "org.apache.cassandra:cassandra-all"
aliases:
  - "Maven/org.apache.cassandra:cassandra-all"
  - "org.apache.cassandra:cassandra-all (Maven)"
  - "pkg:maven/org.apache.cassandra/cassandra-all"
  - "cassandra-all"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.apache.cassandra:cassandra-all"
  advisories: 30
  moderate: 12
  low: 3
  high: 11
  critical: 4
  latest: "2026-04-07"
---

# org.apache.cassandra\:cassandra-all

Security advisories reviewed by GitHub for the Maven package org.apache.cassandra\:cassandra-all: 30 advisories (4 critical, 11 high, 12 moderate, 3 low), most recently published 2026-04-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.apache.cassandra%3Acassandra-all>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fh34-c629-p8xj](https://github.com/advisories/GHSA-fh34-c629-p8xj) (CVE-2026-27315) | MODERATE | Apache Cassandra has sensitive Information Leak in cqlsh | introduced 4.0, fixed 4.0.20 | 4.0.20 | 2026-04-07 |
| [GHSA-qffm-gf3j-6mvg](https://github.com/advisories/GHSA-qffm-gf3j-6mvg) (CVE-2026-32588) | LOW | Apache Cassandra has an authenticated DoS over CQL | introduced 4.0, fixed 4.0.20 | 4.0.20 | 2026-04-07 |
| [GHSA-qffm-gf3j-6mvg](https://github.com/advisories/GHSA-qffm-gf3j-6mvg) (CVE-2026-32588) | LOW | Apache Cassandra has an authenticated DoS over CQL | introduced 4.1, fixed 4.1.11 | 4.1.11 | 2026-04-07 |
| [GHSA-qffm-gf3j-6mvg](https://github.com/advisories/GHSA-qffm-gf3j-6mvg) (CVE-2026-32588) | LOW | Apache Cassandra has an authenticated DoS over CQL | introduced 5.0, fixed 5.0.7 | 5.0.7 | 2026-04-07 |
| [GHSA-qxpc-96fq-wwmg](https://github.com/advisories/GHSA-qxpc-96fq-wwmg) (CVE-2026-27314) | HIGH | Apache Cassandra is vulnerable to privilege escalation in an mTLS environment using MutualTlsAuthenticator | introduced 5.0-alpha1, fixed 5.0.7 | 5.0.7 | 2026-04-07 |
| [GHSA-5c4f-pxmx-xcm4](https://github.com/advisories/GHSA-5c4f-pxmx-xcm4) (CVE-2025-26467) | HIGH | Apache Cassandra: User with MODIFY permission on ALL KEYSPACES can escalate privileges to superuser via unsafe actions (4.0.16 only) | introduced 4.0.16, fixed 4.0.17; versions 4.0.16 | 4.0.17 | 2025-08-25 |
| [GHSA-3cjf-fwcq-xh22](https://github.com/advisories/GHSA-3cjf-fwcq-xh22) (CVE-2025-24860) | MODERATE | Apache Cassandra: CassandraNetworkAuthorizer and CassandraCIDRAuthorizer can be bypassed allowing access to different network regions | introduced 4.0-alpha1, fixed 4.0.16 | 4.0.16 | 2025-02-04 |
| [GHSA-3cjf-fwcq-xh22](https://github.com/advisories/GHSA-3cjf-fwcq-xh22) (CVE-2025-24860) | MODERATE | Apache Cassandra: CassandraNetworkAuthorizer and CassandraCIDRAuthorizer can be bypassed allowing access to different network regions | introduced 4.1-alpha1, fixed 4.1.8 | 4.1.8 | 2025-02-04 |
| [GHSA-3cjf-fwcq-xh22](https://github.com/advisories/GHSA-3cjf-fwcq-xh22) (CVE-2025-24860) | MODERATE | Apache Cassandra: CassandraNetworkAuthorizer and CassandraCIDRAuthorizer can be bypassed allowing access to different network regions | introduced 5.0-alpha1, fixed 5.0.3 | 5.0.3 | 2025-02-04 |
| [GHSA-rgfx-7p65-3ff4](https://github.com/advisories/GHSA-rgfx-7p65-3ff4) (CVE-2024-27137) | MODERATE | Apache Cassandra: unrestricted deserialization of JMX authentication credentials | introduced 5.0-beta1, fixed 5.0.3 | 5.0.3 | 2025-02-04 |
| [GHSA-rgfx-7p65-3ff4](https://github.com/advisories/GHSA-rgfx-7p65-3ff4) (CVE-2024-27137) | MODERATE | Apache Cassandra: unrestricted deserialization of JMX authentication credentials | introduced 4.1.0, fixed 4.1.8 | 4.1.8 | 2025-02-04 |
| [GHSA-rgfx-7p65-3ff4](https://github.com/advisories/GHSA-rgfx-7p65-3ff4) (CVE-2024-27137) | MODERATE | Apache Cassandra: unrestricted deserialization of JMX authentication credentials | introduced 4.0.2, fixed 4.0.15 | 4.0.15 | 2025-02-04 |
| [GHSA-wmcc-9vch-jmx4](https://github.com/advisories/GHSA-wmcc-9vch-jmx4) (CVE-2025-23015) | HIGH | Apache Cassandra: User with MODIFY permission on ALL KEYSPACES can escalate privileges to superuser via unsafe actions | introduced 5.0-alpha1, fixed 5.0.3 | 5.0.3 | 2025-02-04 |
| [GHSA-wmcc-9vch-jmx4](https://github.com/advisories/GHSA-wmcc-9vch-jmx4) (CVE-2025-23015) | HIGH | Apache Cassandra: User with MODIFY permission on ALL KEYSPACES can escalate privileges to superuser via unsafe actions | introduced 4.1-alpha1, fixed 4.1.8 | 4.1.8 | 2025-02-04 |
| [GHSA-wmcc-9vch-jmx4](https://github.com/advisories/GHSA-wmcc-9vch-jmx4) (CVE-2025-23015) | HIGH | Apache Cassandra: User with MODIFY permission on ALL KEYSPACES can escalate privileges to superuser via unsafe actions | introduced 4.0-alpha1, fixed 4.0.16 | 4.0.16 | 2025-02-04 |
| [GHSA-wmcc-9vch-jmx4](https://github.com/advisories/GHSA-wmcc-9vch-jmx4) (CVE-2025-23015) | HIGH | Apache Cassandra: User with MODIFY permission on ALL KEYSPACES can escalate privileges to superuser via unsafe actions | introduced 3.1, fixed 3.11.18 | 3.11.18 | 2025-02-04 |
| [GHSA-wmcc-9vch-jmx4](https://github.com/advisories/GHSA-wmcc-9vch-jmx4) (CVE-2025-23015) | HIGH | Apache Cassandra: User with MODIFY permission on ALL KEYSPACES can escalate privileges to superuser via unsafe actions | introduced 0, fixed 3.0.31 | 3.0.31 | 2025-02-04 |
| [GHSA-m9p2-j4hg-g373](https://github.com/advisories/GHSA-m9p2-j4hg-g373) (CVE-2023-30601) | HIGH | Apache Cassandra: Privilege escalation when enabling FQL/Audit logs | introduced 4.1.0, fixed 4.1.2 | 4.1.2 | 2023-07-06 |
| [GHSA-m9p2-j4hg-g373](https://github.com/advisories/GHSA-m9p2-j4hg-g373) (CVE-2023-30601) | HIGH | Apache Cassandra: Privilege escalation when enabling FQL/Audit logs | introduced 4.0.0, fixed 4.0.10 | 4.0.10 | 2023-07-06 |
| [GHSA-52gq-7j6c-xw6x](https://github.com/advisories/GHSA-52gq-7j6c-xw6x) (CVE-2018-8016) | CRITICAL | Missing Authentication for Critical Function in Apache Cassandra | introduced 3.8, fixed 3.11.2 | 3.11.2 | 2022-05-13 |
| [GHSA-8ffc-79xg-29w8](https://github.com/advisories/GHSA-8ffc-79xg-29w8) (CVE-2021-44521) | CRITICAL | Apache Cassandra vulnerable to Code Injection due to unsafe configuration | introduced 0, fixed 3.0.26 | 3.0.26 | 2022-02-12 |
| [GHSA-8ffc-79xg-29w8](https://github.com/advisories/GHSA-8ffc-79xg-29w8) (CVE-2021-44521) | CRITICAL | Apache Cassandra vulnerable to Code Injection due to unsafe configuration | introduced 3.11.0, fixed 3.11.12 | 3.11.12 | 2022-02-12 |
| [GHSA-8ffc-79xg-29w8](https://github.com/advisories/GHSA-8ffc-79xg-29w8) (CVE-2021-44521) | CRITICAL | Apache Cassandra vulnerable to Code Injection due to unsafe configuration | introduced 4.0.0, fixed 4.0.2 | 4.0.2 | 2022-02-12 |
| [GHSA-2vxm-vp4c-fjfw](https://github.com/advisories/GHSA-2vxm-vp4c-fjfw) (CVE-2020-17516) | HIGH | Authentication Bypass in Apache Cassandra | introduced 2.1.0, fixed 3.0.24 | 3.0.24 | 2022-02-09 |
| [GHSA-2vxm-vp4c-fjfw](https://github.com/advisories/GHSA-2vxm-vp4c-fjfw) (CVE-2020-17516) | HIGH | Authentication Bypass in Apache Cassandra | introduced 3.11.0, fixed 3.11.10 | 3.11.10 | 2022-02-09 |
| [GHSA-24ww-mc5x-xc43](https://github.com/advisories/GHSA-24ww-mc5x-xc43) (CVE-2020-13946) | MODERATE | Man-in-the-middle attack in Apache Cassandra | introduced 2.1.0, fixed 2.1.12 | 2.1.12 | 2021-05-07 |
| [GHSA-24ww-mc5x-xc43](https://github.com/advisories/GHSA-24ww-mc5x-xc43) (CVE-2020-13946) | MODERATE | Man-in-the-middle attack in Apache Cassandra | introduced 2.2.0, fixed 2.2.18 | 2.2.18 | 2021-05-07 |
| [GHSA-24ww-mc5x-xc43](https://github.com/advisories/GHSA-24ww-mc5x-xc43) (CVE-2020-13946) | MODERATE | Man-in-the-middle attack in Apache Cassandra | introduced 3.0.0, fixed 3.0.22 | 3.0.22 | 2021-05-07 |
| [GHSA-24ww-mc5x-xc43](https://github.com/advisories/GHSA-24ww-mc5x-xc43) (CVE-2020-13946) | MODERATE | Man-in-the-middle attack in Apache Cassandra | introduced 3.11.0, fixed 3.11.8 | 3.11.8 | 2021-05-07 |
| [GHSA-24ww-mc5x-xc43](https://github.com/advisories/GHSA-24ww-mc5x-xc43) (CVE-2020-13946) | MODERATE | Man-in-the-middle attack in Apache Cassandra | introduced 4.0-beta1, fixed 4.0-beta2; versions 4.0-beta1 | 4.0-beta2 | 2021-05-07 |
