---
id: "ghsa-package-maven-io.netty-netty-codec"
title: "io.netty:netty-codec"
aliases:
  - "Maven/io.netty:netty-codec"
  - "io.netty:netty-codec (Maven)"
  - "pkg:maven/io.netty/netty-codec"
  - "netty-codec"
ghsaPackage:
  ecosystem: "Maven"
  name: "io.netty:netty-codec"
  advisories: 5
  high: 4
  moderate: 1
  latest: "2026-07-22"
---

# io.netty\:netty-codec

Security advisories reviewed by GitHub for the Maven package io.netty\:netty-codec: 5 advisories (4 high, 1 moderate), most recently published 2026-07-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=io.netty%3Anetty-codec>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-558v-64gr-wgg4](https://github.com/advisories/GHSA-558v-64gr-wgg4) (CVE-2026-59901) | HIGH | Netty: \[Bzip2Decoder\] Infinite Loop in RLE State Machine Leads to Event-Loop Thread Hang | introduced 0, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-mj4r-2hfc-f8p6](https://github.com/advisories/GHSA-mj4r-2hfc-f8p6) (CVE-2026-42583) | HIGH | Netty Lz4FrameDecoder is vulnerable to resource exhaustion | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
| [GHSA-3p8m-j85q-pgmj](https://github.com/advisories/GHSA-3p8m-j85q-pgmj) (CVE-2025-58057) | MODERATE | Netty's decoders vulnerable to DoS via zip bomb style attack | introduced 0, fixed 4.1.125.Final | 4.1.125.Final | 2025-09-03 |
| [GHSA-9vjp-v76f-g363](https://github.com/advisories/GHSA-9vjp-v76f-g363) (CVE-2021-37137) | HIGH | SnappyFrameDecoder doesn't restrict chunk length any may buffer skippable chunks in an unnecessary way | introduced 4.0.0, fixed 4.1.68.Final | 4.1.68.Final | 2021-09-09 |
| [GHSA-grg4-wf29-r9vv](https://github.com/advisories/GHSA-grg4-wf29-r9vv) (CVE-2021-37136) | HIGH | Bzip2Decoder doesn't allow setting size restrictions for decompressed data | introduced 0, fixed 4.1.68.Final | 4.1.68.Final | 2021-09-09 |
