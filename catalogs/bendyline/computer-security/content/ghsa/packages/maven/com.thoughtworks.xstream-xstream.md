---
id: "ghsa-package-maven-com.thoughtworks.xstream-xstream"
title: "com.thoughtworks.xstream:xstream"
aliases:
  - "Maven/com.thoughtworks.xstream:xstream"
  - "com.thoughtworks.xstream:xstream (Maven)"
  - "pkg:maven/com.thoughtworks.xstream/xstream"
  - "xstream"
ghsaPackage:
  ecosystem: "Maven"
  name: "com.thoughtworks.xstream:xstream"
  advisories: 39
  high: 22
  low: 1
  moderate: 13
  critical: 3
  latest: "2024-11-07"
---

# com.thoughtworks.xstream\:xstream

Security advisories reviewed by GitHub for the Maven package com.thoughtworks.xstream\:xstream: 39 advisories (3 critical, 22 high, 13 moderate, 1 low), most recently published 2024-11-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=com.thoughtworks.xstream%3Axstream>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hfq9-hggm-c56q](https://github.com/advisories/GHSA-hfq9-hggm-c56q) (CVE-2024-47072) | HIGH | XStream is vulnerable to a Denial of Service attack due to stack overflow from a manipulated binary input stream | introduced 0, fixed 1.4.21 | 1.4.21 | 2024-11-07 |
| [GHSA-f8cc-g7j8-xxpm](https://github.com/advisories/GHSA-f8cc-g7j8-xxpm) (CVE-2022-40151) | HIGH | XStream can cause a Denial of Service by injecting deeply nested objects raising a stack overflow | introduced 0, fixed 1.4.20 | 1.4.20 | 2022-12-30 |
| [GHSA-j563-grx4-pjpv](https://github.com/advisories/GHSA-j563-grx4-pjpv) (CVE-2022-41966) | HIGH | XStream can cause Denial of Service via stack overflow | introduced 0, fixed 1.4.20 | 1.4.20 | 2022-12-29 |
| [GHSA-3mq5-fq9h-gj7j](https://github.com/advisories/GHSA-3mq5-fq9h-gj7j) (withdrawn) | LOW | Duplicate Advisory: Denial of Service due to parser crash | introduced 0, last_affected 1.4.19 |  | 2022-09-17 |
| [GHSA-rmr5-cpv2-vgjf](https://github.com/advisories/GHSA-rmr5-cpv2-vgjf) (CVE-2021-43859) | HIGH | Denial of Service by injecting highly recursive collections or maps in XStream | introduced 0, fixed 1.4.19 | 1.4.19 | 2022-02-01 |
| [GHSA-64xx-cq4q-mf44](https://github.com/advisories/GHSA-64xx-cq4q-mf44) (CVE-2021-39139) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-6wf9-jmg9-vxcc](https://github.com/advisories/GHSA-6wf9-jmg9-vxcc) (CVE-2021-39140) | MODERATE | XStream can cause a Denial of Service | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-g5w6-mrj7-75h2](https://github.com/advisories/GHSA-g5w6-mrj7-75h2) (CVE-2021-39141) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-j9h8-phrw-h4fh](https://github.com/advisories/GHSA-j9h8-phrw-h4fh) (CVE-2021-39144) (known exploited: [CVE-2021-39144](../../../kev/2023/CVE-2021-39144.md)) | HIGH | XStream is vulnerable to a Remote Command Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-8jrj-525p-826v](https://github.com/advisories/GHSA-8jrj-525p-826v) (CVE-2021-39145) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-p8pq-r894-fm8f](https://github.com/advisories/GHSA-p8pq-r894-fm8f) (CVE-2021-39146) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-h7v4-7xg3-hxcc](https://github.com/advisories/GHSA-h7v4-7xg3-hxcc) (CVE-2021-39147) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-qrx8-8545-4wg2](https://github.com/advisories/GHSA-qrx8-8545-4wg2) (CVE-2021-39148) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-3ccq-5vw3-2p6x](https://github.com/advisories/GHSA-3ccq-5vw3-2p6x) (CVE-2021-39149) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-cxfm-5m4g-x7xp](https://github.com/advisories/GHSA-cxfm-5m4g-x7xp) (CVE-2021-39150) | HIGH | A Server-Side Forgery Request can be activated unmarshalling with XStream to access data streams from an arbitrary URL referencing a resource in an intranet or the local host | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-hph2-m3g5-xxv4](https://github.com/advisories/GHSA-hph2-m3g5-xxv4) (CVE-2021-39151) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-xw4p-crpj-vjx2](https://github.com/advisories/GHSA-xw4p-crpj-vjx2) (CVE-2021-39152) | HIGH | A Server-Side Forgery Request can be activated unmarshalling with XStream to access data streams from an arbitrary URL referencing a resource in an intranet or the local host | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-2q8x-2p7f-574v](https://github.com/advisories/GHSA-2q8x-2p7f-574v) (CVE-2021-39153) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-6w62-hx7r-mw68](https://github.com/advisories/GHSA-6w62-hx7r-mw68) (CVE-2021-39154) | HIGH | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.18 | 1.4.18 | 2021-08-25 |
| [GHSA-7chv-rrw6-w6fc](https://github.com/advisories/GHSA-7chv-rrw6-w6fc) (CVE-2021-29505) | HIGH | XStream is vulnerable to a Remote Command Execution attack | introduced 0, fixed 1.4.17 | 1.4.17 | 2021-05-18 |
| [GHSA-hrcp-8f3q-4w2c](https://github.com/advisories/GHSA-hrcp-8f3q-4w2c) (CVE-2021-21351) | MODERATE | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-43gc-mjxg-gvrq](https://github.com/advisories/GHSA-43gc-mjxg-gvrq) (CVE-2021-21350) | MODERATE | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-f6hm-88x3-mfjv](https://github.com/advisories/GHSA-f6hm-88x3-mfjv) (CVE-2021-21349) | MODERATE | A Server-Side Forgery Request can be activated unmarshalling with XStream to access data streams from an arbitrary URL referencing a resource in an intranet or the local host | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-56p8-3fh9-4cvq](https://github.com/advisories/GHSA-56p8-3fh9-4cvq) (CVE-2021-21348) | MODERATE | XStream is vulnerable to an attack using Regular Expression for a Denial of Service (ReDos) | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-qpfq-ph7r-qv6f](https://github.com/advisories/GHSA-qpfq-ph7r-qv6f) (CVE-2021-21347) | MODERATE | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-4hrm-m67v-5cxr](https://github.com/advisories/GHSA-4hrm-m67v-5cxr) (CVE-2021-21346) | MODERATE | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-hwpc-8xqv-jvj4](https://github.com/advisories/GHSA-hwpc-8xqv-jvj4) (CVE-2021-21345) | MODERATE | XStream is vulnerable to a Remote Command Execution attack | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-59jw-jqf4-3wq3](https://github.com/advisories/GHSA-59jw-jqf4-3wq3) (CVE-2021-21344) | MODERATE | XStream is vulnerable to an Arbitrary Code Execution attack | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-74cv-f58x-f9wf](https://github.com/advisories/GHSA-74cv-f58x-f9wf) (CVE-2021-21343) | MODERATE | XStream is vulnerable to an Arbitrary File Deletion on the local host when unmarshalling as long as the executing process has sufficient rights | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-hvv8-336g-rx3m](https://github.com/advisories/GHSA-hvv8-336g-rx3m) (CVE-2021-21342) | MODERATE | A Server-Side Forgery Request can be activated unmarshalling with XStream to access data streams from an arbitrary URL referencing a resource in an intranet or the local host | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-2p3x-qw9c-25hh](https://github.com/advisories/GHSA-2p3x-qw9c-25hh) (CVE-2021-21341) | HIGH | XStream can cause a Denial of Service. | introduced 0, fixed 1.4.16 | 1.4.16 | 2021-03-22 |
| [GHSA-4cch-wxpw-8p28](https://github.com/advisories/GHSA-4cch-wxpw-8p28) (CVE-2020-26258) | MODERATE | Server-Side Forgery Request can be activated unmarshalling with XStream | introduced 0, fixed 1.4.15 | 1.4.15 | 2020-12-21 |
| [GHSA-jfvx-7wrx-43fh](https://github.com/advisories/GHSA-jfvx-7wrx-43fh) (CVE-2020-26259) | MODERATE | XStream vulnerable to an Arbitrary File Deletion on the local host when unmarshalling | introduced 0, fixed 1.4.15 | 1.4.15 | 2020-12-21 |
| [GHSA-mw36-7c6c-q4q2](https://github.com/advisories/GHSA-mw36-7c6c-q4q2) (CVE-2020-26217) | HIGH | XStream can be used for Remote Code Execution | introduced 0, fixed 1.4.14-java7 | 1.4.14-java7 | 2020-11-16 |
| [GHSA-7hwc-46rm-65jh](https://github.com/advisories/GHSA-7hwc-46rm-65jh) (CVE-2017-7957) | HIGH | Denial of service in XStream | introduced 0, fixed 1.4.10 | 1.4.10 | 2020-06-30 |
| [GHSA-rgh3-987h-wpmw](https://github.com/advisories/GHSA-rgh3-987h-wpmw) (CVE-2016-3674) | HIGH | XML External Entity Injection in XStream | introduced 0, fixed 1.4.9 | 1.4.9 | 2020-06-30 |
| [GHSA-hf23-9pf7-388p](https://github.com/advisories/GHSA-hf23-9pf7-388p) (CVE-2019-10173) | CRITICAL | Deserialization of Untrusted Data and Code Injection in xstream | introduced 1.4.10, fixed 1.4.11; versions 1.4.10 | 1.4.11 | 2019-07-26 |
| [GHSA-f554-x222-wgf7](https://github.com/advisories/GHSA-f554-x222-wgf7) (CVE-2013-7285) | CRITICAL | Command Injection in Xstream | introduced 0, fixed 1.4.7 | 1.4.7 | 2019-05-29 |
| [GHSA-f554-x222-wgf7](https://github.com/advisories/GHSA-f554-x222-wgf7) (CVE-2013-7285) | CRITICAL | Command Injection in Xstream | introduced 1.4.10, fixed 1.4.11; versions 1.4.10 | 1.4.11 | 2019-05-29 |
