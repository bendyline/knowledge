---
id: "ghsa-package-maven-org.apache.kafka-kafka-clients"
title: "org.apache.kafka:kafka-clients"
aliases:
  - "Maven/org.apache.kafka:kafka-clients"
  - "org.apache.kafka:kafka-clients (Maven)"
  - "pkg:maven/org.apache.kafka/kafka-clients"
  - "kafka-clients"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.apache.kafka:kafka-clients"
  advisories: 19
  critical: 7
  moderate: 9
  high: 3
  latest: "2026-10-28"
---

# org.apache.kafka\:kafka-clients

Security advisories reviewed by GitHub for the Maven package org.apache.kafka\:kafka-clients: 19 advisories (7 critical, 3 high, 9 moderate), most recently published 2026-10-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.apache.kafka%3Akafka-clients>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7xcv-9qfj-9q57](../../2026/10/GHSA-7xcv-9qfj-9q57.md) (CVE-2026-111115) | CRITICAL | Apache Kafka: Broker OutOfMemoryError via tagged-field allocation amplification in flexible protocol request parsing | introduced 2.4.0, fixed 4.2.2 | 4.2.2 | 2026-10-28 |
| [GHSA-7xcv-9qfj-9q57](../../2026/10/GHSA-7xcv-9qfj-9q57.md) (CVE-2026-111115) | CRITICAL | Apache Kafka: Broker OutOfMemoryError via tagged-field allocation amplification in flexible protocol request parsing | introduced 4.3.0, fixed 4.3.2 | 4.3.2 | 2026-10-28 |
| [GHSA-j27v-m9ww-p89m](../../2026/10/GHSA-j27v-m9ww-p89m.md) (CVE-2026-110985) | CRITICAL | Apache Kafka OAUTHBEARER default validator may accept unsigned JWTs | introduced 4.1.0, fixed 4.2.2 | 4.2.2 | 2026-10-28 |
| [GHSA-j27v-m9ww-p89m](../../2026/10/GHSA-j27v-m9ww-p89m.md) (CVE-2026-110985) | CRITICAL | Apache Kafka OAUTHBEARER default validator may accept unsigned JWTs | introduced 4.3.0, fixed 4.3.1 | 4.3.1 | 2026-10-28 |
| [GHSA-ppj6-m59w-vr92](../../2026/10/GHSA-ppj6-m59w-vr92.md) (CVE-2026-111108) | CRITICAL | Apache Kafka generated protocol readers allow excessive array preallocation | introduced 3.3.0, fixed 4.2.2 | 4.2.2 | 2026-10-28 |
| [GHSA-ppj6-m59w-vr92](../../2026/10/GHSA-ppj6-m59w-vr92.md) (CVE-2026-111108) | CRITICAL | Apache Kafka generated protocol readers allow excessive array preallocation | introduced 4.3.0, fixed 4.3.2 | 4.3.2 | 2026-10-28 |
| [GHSA-28jg-cgg7-j4wc](https://github.com/advisories/GHSA-28jg-cgg7-j4wc) (CVE-2026-33557) | CRITICAL | Apache Kafka does not validate JWT tokens in its OAUTHBEARER authentication implementation | introduced 4.1.0, fixed 4.1.2 | 4.1.2 | 2026-04-20 |
| [GHSA-wf66-mphr-4c4r](https://github.com/advisories/GHSA-wf66-mphr-4c4r) (CVE-2026-33558) | MODERATE | Apache Kafka exposes sensitive information in its DEBUG logs | introduced 0.11.0, fixed 3.9.2 | 3.9.2 | 2026-04-20 |
| [GHSA-wf66-mphr-4c4r](https://github.com/advisories/GHSA-wf66-mphr-4c4r) (CVE-2026-33558) | MODERATE | Apache Kafka exposes sensitive information in its DEBUG logs | introduced 4.0.0, fixed 4.0.1; versions 4.0.0 | 4.0.1 | 2026-04-20 |
| [GHSA-5qcv-4rpc-jp93](https://github.com/advisories/GHSA-5qcv-4rpc-jp93) (CVE-2026-35554) | HIGH | Apache Kafka Clients: Kafka Producer Message Corruption and Misrouting via Buffer Pool Race Condition | introduced 2.8.0, fixed 3.9.2 | 3.9.2 | 2026-04-07 |
| [GHSA-5qcv-4rpc-jp93](https://github.com/advisories/GHSA-5qcv-4rpc-jp93) (CVE-2026-35554) | HIGH | Apache Kafka Clients: Kafka Producer Message Corruption and Misrouting via Buffer Pool Race Condition | introduced 4.0.0, fixed 4.0.2 | 4.0.2 | 2026-04-07 |
| [GHSA-5qcv-4rpc-jp93](https://github.com/advisories/GHSA-5qcv-4rpc-jp93) (CVE-2026-35554) | HIGH | Apache Kafka Clients: Kafka Producer Message Corruption and Misrouting via Buffer Pool Race Condition | introduced 4.1.0, fixed 4.1.2 | 4.1.2 | 2026-04-07 |
| [GHSA-vgq5-3255-v292](https://github.com/advisories/GHSA-vgq5-3255-v292) (CVE-2025-27817) | MODERATE | Apache Kafka Client Arbitrary File Read and Server Side Request Forgery Vulnerability | introduced 3.1.0, fixed 3.9.1 | 3.9.1 | 2025-06-10 |
| [GHSA-2x2g-32r7-p4x8](https://github.com/advisories/GHSA-2x2g-32r7-p4x8) (CVE-2024-31141) | MODERATE | Apache Kafka Clients: Privilege escalation to filesystem read-access via automatic ConfigProvider | introduced 2.3.0, fixed 3.7.1 | 3.7.1 | 2024-11-19 |
| [GHSA-xm78-4m3g-7wm7](https://github.com/advisories/GHSA-xm78-4m3g-7wm7) (CVE-2017-12610) | MODERATE | Improper Authentication in Apache Kafka | introduced 0.10.0.0, fixed 0.10.2.2 | 0.10.2.2 | 2022-05-13 |
| [GHSA-xm78-4m3g-7wm7](https://github.com/advisories/GHSA-xm78-4m3g-7wm7) (CVE-2017-12610) | MODERATE | Improper Authentication in Apache Kafka | introduced 0.11.0.0, fixed 0.11.0.2 | 0.11.0.2 | 2022-05-13 |
| [GHSA-3j6g-hxx5-3q26](https://github.com/advisories/GHSA-3j6g-hxx5-3q26) (CVE-2021-38153) | MODERATE | Observable Discrepancy in Apache Kafka | introduced 2.0.0, fixed 2.6.3 | 2.6.3 | 2021-09-23 |
| [GHSA-3j6g-hxx5-3q26](https://github.com/advisories/GHSA-3j6g-hxx5-3q26) (CVE-2021-38153) | MODERATE | Observable Discrepancy in Apache Kafka | introduced 2.7.0, fixed 2.7.2 | 2.7.2 | 2021-09-23 |
| [GHSA-3j6g-hxx5-3q26](https://github.com/advisories/GHSA-3j6g-hxx5-3q26) (CVE-2021-38153) | MODERATE | Observable Discrepancy in Apache Kafka | introduced 2.8.0, fixed 2.8.1; versions 2.8.0 | 2.8.1 | 2021-09-23 |
