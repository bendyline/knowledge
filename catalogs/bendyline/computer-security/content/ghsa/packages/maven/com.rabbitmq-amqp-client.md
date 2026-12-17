---
id: "ghsa-package-maven-com.rabbitmq-amqp-client"
title: "com.rabbitmq:amqp-client"
aliases:
  - "Maven/com.rabbitmq:amqp-client"
  - "com.rabbitmq:amqp-client (Maven)"
  - "pkg:maven/com.rabbitmq/amqp-client"
  - "amqp-client"
ghsaPackage:
  ecosystem: "Maven"
  name: "com.rabbitmq:amqp-client"
  advisories: 13
  moderate: 8
  high: 4
  low: 1
  latest: "2026-10-07"
---

# com.rabbitmq\:amqp-client

Security advisories reviewed by GitHub for the Maven package com.rabbitmq\:amqp-client: 13 advisories (4 high, 8 moderate, 1 low), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=com.rabbitmq%3Aamqp-client>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cqgh-8p3p-mx4m](https://github.com/advisories/GHSA-cqgh-8p3p-mx4m) (CVE-2026-106121) | MODERATE | RabbitMQ: JSONReader in the default JSON-RPC mapper never terminates on truncated input, causing DoS | introduced 0, fixed 5.36.1 | 5.36.1 | 2026-10-07 |
| [GHSA-7822-rcf6-97fx](https://github.com/advisories/GHSA-7822-rcf6-97fx) (CVE-2026-106122) | MODERATE | RabbitMQ: Malformed UTF-8 in shortstr properties permanently disables RPC consumers | introduced 0, fixed 5.36.0 | 5.36.0 | 2026-10-07 |
| [GHSA-h6w7-qmcm-q6xr](https://github.com/advisories/GHSA-h6w7-qmcm-q6xr) (CVE-2026-106123) | MODERATE | RabbitMQ Java client: plaintext broker credentials leaked in exception message from ConnectionFactoryConfigurator.load() | introduced 0, fixed 5.35.0 | 5.35.0 | 2026-10-07 |
| [GHSA-jh4v-gfqj-7rhx](https://github.com/advisories/GHSA-jh4v-gfqj-7rhx) (CVE-2026-75516) | HIGH | RabbitMQ Java client has frame-level OOM: Math.min(maxInboundMessageBodySize, 0) defeats frame size enforcement | introduced 0, fixed 5.34.0 | 5.34.0 | 2026-09-17 |
| [GHSA-5xwg-cfvj-gff5](https://github.com/advisories/GHSA-5xwg-cfvj-gff5) (CVE-2026-61634) | LOW | RabbitMQ Java client accepts broker frames larger than the negotiated AMQP frame_max | introduced 0, fixed 5.33.0 | 5.33.0 | 2026-08-18 |
| [GHSA-5m9f-rphj-c435](https://github.com/advisories/GHSA-5m9f-rphj-c435) (CVE-2026-63336) | MODERATE | RabbitMQ Java client: TrustEverythingTrustManager used by default in useSslProtocol() enables MITM | introduced 0, fixed 5.33.0 | 5.33.0 | 2026-08-18 |
| [GHSA-qx7j-jv8m-fppr](https://github.com/advisories/GHSA-qx7j-jv8m-fppr) (CVE-2026-63335) | MODERATE | RabbitMQ Java client malformed body frame triggers raw command assembler exception | introduced 0, fixed 5.31.0 | 5.31.0 | 2026-08-18 |
| [GHSA-6g32-pxv4-2wfj](https://github.com/advisories/GHSA-6g32-pxv4-2wfj) (CVE-2026-63337) | HIGH | RabbitMQ Java client: Unvalidated Class.forName in JSON-RPC ProcedureDescription enables arbitrary class loading | introduced 0, fixed 5.33.0 | 5.33.0 | 2026-08-18 |
| [GHSA-68mj-5wr7-6fgg](https://github.com/advisories/GHSA-68mj-5wr7-6fgg) (CVE-2026-69219) | HIGH | RabbitMQ Java client ValueReader: Oversized LongString/bytes length triggers OOM via unchecked allocation | introduced 0, fixed 5.33.1 | 5.33.1 | 2026-08-18 |
| [GHSA-93j5-89vc-pph4](https://github.com/advisories/GHSA-93j5-89vc-pph4) (CVE-2026-69220) | HIGH | RabbitMQ Java client ValueReader: Unbounded recursive table/array nesting causes StackOverflowError DoS | introduced 0, fixed 5.33.1 | 5.33.1 | 2026-08-18 |
| [GHSA-mm8h-8587-p46h](https://github.com/advisories/GHSA-mm8h-8587-p46h) (CVE-2023-46120) | MODERATE | RabbitMQ Java client's Lack of Message Size Limitation leads to Remote DoS Attack | introduced 0, fixed 5.18.0 | 5.18.0 | 2023-10-24 |
| [GHSA-w4g2-9hj6-5472](https://github.com/advisories/GHSA-w4g2-9hj6-5472) (CVE-2018-11087) | MODERATE | Moderate severity vulnerability that affects com.rabbitmq\:amqp-client and org.springframework.amqp\:spring-amqp | introduced 0, fixed 4.8.0 | 4.8.0 | 2018-10-18 |
| [GHSA-w4g2-9hj6-5472](https://github.com/advisories/GHSA-w4g2-9hj6-5472) (CVE-2018-11087) | MODERATE | Moderate severity vulnerability that affects com.rabbitmq\:amqp-client and org.springframework.amqp\:spring-amqp | introduced 5.0.0, fixed 5.4.0 | 5.4.0 | 2018-10-18 |
