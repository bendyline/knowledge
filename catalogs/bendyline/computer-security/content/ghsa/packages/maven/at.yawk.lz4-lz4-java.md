---
id: "ghsa-package-maven-at.yawk.lz4-lz4-java"
title: "at.yawk.lz4:lz4-java"
aliases:
  - "Maven/at.yawk.lz4:lz4-java"
  - "at.yawk.lz4:lz4-java (Maven)"
  - "pkg:maven/at.yawk.lz4/lz4-java"
  - "lz4-java"
ghsaPackage:
  ecosystem: "Maven"
  name: "at.yawk.lz4:lz4-java"
  advisories: 8
  high: 3
  low: 1
  moderate: 4
  latest: "2026-10-07"
---

# at.yawk.lz4\:lz4-java

Security advisories reviewed by GitHub for the Maven package at.yawk.lz4\:lz4-java: 8 advisories (3 high, 4 moderate, 1 low), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=at.yawk.lz4%3Alz4-java>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mcr4-qmvw-px4g](../../2026/10/GHSA-mcr4-qmvw-px4g.md) (CVE-2026-106451) | HIGH | yawkat LZ4 Java: Native library extraction to a shared temporary directory is vulnerable to file replacement by another local user | introduced 0, fixed 1.11.4 | 1.11.4 | 2026-10-07 |
| [GHSA-343h-94h5-c4wr](https://github.com/advisories/GHSA-343h-94h5-c4wr) (CVE-2026-106449) | LOW | yawkat LZ4 Java: LZ4BlockInputStream with stopOnEmptyBlock=false recurses once per empty block, causing StackOverflowError | introduced 0, fixed 1.11.4 | 1.11.4 | 2026-10-07 |
| [GHSA-gm45-99xc-r7wv](https://github.com/advisories/GHSA-gm45-99xc-r7wv) (CVE-2026-106450) | MODERATE | yawkat LZ4 Java: LZ4FrameInputStream reallocates block buffers for every frame, allowing CPU and GC amplification from small inputs | introduced 0, fixed 1.11.4 | 1.11.4 | 2026-10-07 |
| [GHSA-4v53-57pg-c464](https://github.com/advisories/GHSA-4v53-57pg-c464) (CVE-2026-106452) | MODERATE | yawkat LZ4 Java: LZ4BlockInputStream allocates an unvalidated compressed length from the stream header | introduced 0, fixed 1.11.2 | 1.11.2 | 2026-10-07 |
| [GHSA-6cx8-rjf8-pr8g](https://github.com/advisories/GHSA-6cx8-rjf8-pr8g) (CVE-2026-106453) | MODERATE | yawkat LZ4 Java: LZ4DecompressorWithLength allocates the unvalidated size from the 4-byte length header, so a 5-byte input triggers a 1 GiB allocation and OutOfMemoryError | introduced 0, fixed 1.11.2 | 1.11.2 | 2026-10-07 |
| [GHSA-xx22-p4ch-683r](https://github.com/advisories/GHSA-xx22-p4ch-683r) (CVE-2026-59949) | MODERATE | LZ4 Java: Native XXHash implementations can crash the JVM when passed invalid byte array ranges | introduced 0, fixed 1.11.1 | 1.11.1 | 2026-07-24 |
| [GHSA-cmp6-m4wj-q63q](https://github.com/advisories/GHSA-cmp6-m4wj-q63q) (CVE-2025-66566) | HIGH | yawkat LZ4 Java has a possible information leak in Java safe decompressor | introduced 0, fixed 1.10.1 | 1.10.1 | 2025-12-05 |
| [GHSA-vqf4-7m7x-wgfc](https://github.com/advisories/GHSA-vqf4-7m7x-wgfc) (CVE-2025-12183) | HIGH | LZ4 Java Compression has Out-of-bounds memory operations which can cause DoS | introduced 0, fixed 1.8.1 | 1.8.1 | 2025-11-28 |
