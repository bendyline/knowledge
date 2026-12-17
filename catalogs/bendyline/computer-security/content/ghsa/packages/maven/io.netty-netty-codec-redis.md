---
id: "ghsa-package-maven-io.netty-netty-codec-redis"
title: "io.netty:netty-codec-redis"
aliases:
  - "Maven/io.netty:netty-codec-redis"
  - "io.netty:netty-codec-redis (Maven)"
  - "pkg:maven/io.netty/netty-codec-redis"
  - "netty-codec-redis"
ghsaPackage:
  ecosystem: "Maven"
  name: "io.netty:netty-codec-redis"
  advisories: 12
  moderate: 4
  high: 8
  latest: "2026-08-07"
---

# io.netty\:netty-codec-redis

Security advisories reviewed by GitHub for the Maven package io.netty\:netty-codec-redis: 12 advisories (8 high, 4 moderate), most recently published 2026-08-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=io.netty%3Anetty-codec-redis>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p9jm-q85p-7mcp](https://github.com/advisories/GHSA-p9jm-q85p-7mcp) (CVE-2026-56818) | MODERATE | Netty: RedisArrayAggregator max-elements failure leaves retained partial aggregate state | introduced 0, fixed 4.1.136.Final | 4.1.136.Final | 2026-08-07 |
| [GHSA-p9jm-q85p-7mcp](https://github.com/advisories/GHSA-p9jm-q85p-7mcp) (CVE-2026-56818) | MODERATE | Netty: RedisArrayAggregator max-elements failure leaves retained partial aggregate state | introduced 4.2.0-Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-08-07 |
| [GHSA-5w86-c3rq-vjj7](https://github.com/advisories/GHSA-5w86-c3rq-vjj7) (CVE-2026-50011) | HIGH | Netty: Unbounded pre-allocation in RedisArrayAggregator from RESP array length | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-15 |
| [GHSA-5w86-c3rq-vjj7](https://github.com/advisories/GHSA-5w86-c3rq-vjj7) (CVE-2026-50011) | HIGH | Netty: Unbounded pre-allocation in RedisArrayAggregator from RESP array length | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-15 |
| [GHSA-6jv9-x5w9-2ccm](https://github.com/advisories/GHSA-6jv9-x5w9-2ccm) (CVE-2026-48006) | HIGH | Netty's Lack of Lifecycle Cleanup Leads to Pooled ByteBuf Leak in RedisArrayAggregator | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-11 |
| [GHSA-6jv9-x5w9-2ccm](https://github.com/advisories/GHSA-6jv9-x5w9-2ccm) (CVE-2026-48006) | HIGH | Netty's Lack of Lifecycle Cleanup Leads to Pooled ByteBuf Leak in RedisArrayAggregator | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-11 |
| [GHSA-6ghj-frrj-jjj3](https://github.com/advisories/GHSA-6ghj-frrj-jjj3) (CVE-2026-44890) | HIGH | Netty has Unbounded Direct Memory Consumption in its RedisDecoder | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-08 |
| [GHSA-6ghj-frrj-jjj3](https://github.com/advisories/GHSA-6ghj-frrj-jjj3) (CVE-2026-44890) | HIGH | Netty has Unbounded Direct Memory Consumption in its RedisDecoder | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-08 |
| [GHSA-3244-j874-rhc2](https://github.com/advisories/GHSA-3244-j874-rhc2) (CVE-2026-44250) | HIGH | Netty: Memory Exhaustion in RedisArrayAggregator due to Deeply Nested Arrays | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-08 |
| [GHSA-3244-j874-rhc2](https://github.com/advisories/GHSA-3244-j874-rhc2) (CVE-2026-44250) | HIGH | Netty: Memory Exhaustion in RedisArrayAggregator due to Deeply Nested Arrays | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-08 |
| [GHSA-rgrr-p7gp-5xj7](https://github.com/advisories/GHSA-rgrr-p7gp-5xj7) (CVE-2026-42586) | MODERATE | Netty Redis Codec Encoder has a CRLF Injection Issue | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-07 |
| [GHSA-rgrr-p7gp-5xj7](https://github.com/advisories/GHSA-rgrr-p7gp-5xj7) (CVE-2026-42586) | MODERATE | Netty Redis Codec Encoder has a CRLF Injection Issue | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
