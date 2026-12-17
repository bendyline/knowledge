---
id: "ghsa-package-maven-io.netty-netty-handler"
title: "io.netty:netty-handler"
aliases:
  - "Maven/io.netty:netty-handler"
  - "io.netty:netty-handler (Maven)"
  - "pkg:maven/io.netty/netty-handler"
  - "netty-handler"
ghsaPackage:
  ecosystem: "Maven"
  name: "io.netty:netty-handler"
  advisories: 19
  critical: 2
  moderate: 6
  high: 11
  latest: "2026-09-08"
---

# io.netty\:netty-handler

Security advisories reviewed by GitHub for the Maven package io.netty\:netty-handler: 19 advisories (2 critical, 11 high, 6 moderate), most recently published 2026-09-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=io.netty%3Anetty-handler>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c4c3-7fpv-j4q5](https://github.com/advisories/GHSA-c4c3-7fpv-j4q5) (CVE-2026-75595) | CRITICAL | Netty: SNI Routing Bypass via Fragmented TLS ClientHello Causing Fallback to Default SslContext | introduced 4.2.0.Final, fixed 4.2.17.Final | 4.2.17.Final | 2026-09-08 |
| [GHSA-c4c3-7fpv-j4q5](https://github.com/advisories/GHSA-c4c3-7fpv-j4q5) (CVE-2026-75595) | CRITICAL | Netty: SNI Routing Bypass via Fragmented TLS ClientHello Causing Fallback to Default SslContext | introduced 0, fixed 4.1.137.Final | 4.1.137.Final | 2026-09-08 |
| [GHSA-fccg-mwvh-qqg4](https://github.com/advisories/GHSA-fccg-mwvh-qqg4) (CVE-2026-75596) | MODERATE | Netty: Fragmented ClientHello records trigger quadratic pre-handshake reassembly in default SNI parsing | introduced 4.2.0.Final, fixed 4.2.17.Final | 4.2.17.Final | 2026-09-08 |
| [GHSA-fccg-mwvh-qqg4](https://github.com/advisories/GHSA-fccg-mwvh-qqg4) (CVE-2026-75596) | MODERATE | Netty: Fragmented ClientHello records trigger quadratic pre-handshake reassembly in default SNI parsing | introduced 0, fixed 4.1.137.Final | 4.1.137.Final | 2026-09-08 |
| [GHSA-c653-97m9-rcg9](https://github.com/advisories/GHSA-c653-97m9-rcg9) (CVE-2026-50010) | HIGH | Netty: Wrapping plain trust manager silently disables hostname verification | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-15 |
| [GHSA-c653-97m9-rcg9](https://github.com/advisories/GHSA-c653-97m9-rcg9) (CVE-2026-50010) | HIGH | Netty: Wrapping plain trust manager silently disables hostname verification | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-15 |
| [GHSA-x4gw-5cx5-pgmh](https://github.com/advisories/GHSA-x4gw-5cx5-pgmh) (CVE-2026-45416) | HIGH | Netty: SNI handler pre-allocates up to 16 MiB from nine attacker bytes | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-08 |
| [GHSA-x4gw-5cx5-pgmh](https://github.com/advisories/GHSA-x4gw-5cx5-pgmh) (CVE-2026-45416) | HIGH | Netty: SNI handler pre-allocates up to 16 MiB from nine attacker bytes | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-08 |
| [GHSA-3qp7-7mw8-wx86](https://github.com/advisories/GHSA-3qp7-7mw8-wx86) (CVE-2026-44249) | HIGH | Netty has an IPv6 Subnet Filter Bypass via Incorrect Comparator Masking | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-08 |
| [GHSA-3qp7-7mw8-wx86](https://github.com/advisories/GHSA-3qp7-7mw8-wx86) (CVE-2026-44249) | HIGH | Netty has an IPv6 Subnet Filter Bypass via Incorrect Comparator Masking | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-08 |
| [GHSA-4g8c-wm8x-jfhw](https://github.com/advisories/GHSA-4g8c-wm8x-jfhw) (CVE-2025-24970) | HIGH | SslHandler doesn't correctly validate packets which can lead to native crash when using native SSLEngine | introduced 4.1.91.Final, fixed 4.1.118.Final | 4.1.118.Final | 2025-02-10 |
| [GHSA-57m8-f3v5-hm5m](https://github.com/advisories/GHSA-57m8-f3v5-hm5m) (CVE-2023-4586) (withdrawn) | MODERATE | Withdrawn Advisory: Netty-handler does not validate host names by default | introduced 4.1.0.Final, last_affected 4.1.99.Final |  | 2023-10-04 |
| [GHSA-6mjq-h674-j845](https://github.com/advisories/GHSA-6mjq-h674-j845) (CVE-2023-34462) | MODERATE | netty-handler SniHandler 16MB allocation | introduced 0, fixed 4.1.94.Final | 4.1.94.Final | 2023-06-20 |
| [GHSA-rv63-gqm8-9w8q](https://github.com/advisories/GHSA-rv63-gqm8-9w8q) (CVE-2016-4970) | HIGH | Loop with Unreachable Exit Condition in Netty | introduced 4.0.0.Alpha1, fixed 4.0.37.Final | 4.0.37.Final | 2022-05-13 |
| [GHSA-rv63-gqm8-9w8q](https://github.com/advisories/GHSA-rv63-gqm8-9w8q) (CVE-2016-4970) | HIGH | Loop with Unreachable Exit Condition in Netty | introduced 4.1.0.Beta1, fixed 4.1.1.Final | 4.1.1.Final | 2022-05-13 |
| [GHSA-9959-6p3m-wxpc](https://github.com/advisories/GHSA-9959-6p3m-wxpc) (CVE-2014-3488) | MODERATE | Denial of service in Netty | introduced 0, fixed 3.9.2 | 3.9.2 | 2020-06-30 |
| [GHSA-mm9x-g8pc-w292](https://github.com/advisories/GHSA-mm9x-g8pc-w292) (CVE-2020-11612) | HIGH | Denial of Service in Netty | introduced 4.1.0, fixed 4.1.46 | 4.1.46 | 2020-06-15 |
| [GHSA-ff2w-cq2g-wv5f](https://github.com/advisories/GHSA-ff2w-cq2g-wv5f) (CVE-2020-7238) | HIGH | HTTP Request Smuggling in Netty | introduced 4.1.43, fixed 4.1.45 | 4.1.45 | 2020-02-21 |
| [GHSA-p2v9-g2qv-p635](https://github.com/advisories/GHSA-p2v9-g2qv-p635) (CVE-2019-20445) | MODERATE | HTTP Request Smuggling in Netty | introduced 4.0.0, fixed 4.1.45 | 4.1.45 | 2020-02-21 |
