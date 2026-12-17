---
id: "ghsa-package-maven-io.netty-netty-codec-http2"
title: "io.netty:netty-codec-http2"
aliases:
  - "Maven/io.netty:netty-codec-http2"
  - "io.netty:netty-codec-http2 (Maven)"
  - "pkg:maven/io.netty/netty-codec-http2"
  - "netty-codec-http2"
ghsaPackage:
  ecosystem: "Maven"
  name: "io.netty:netty-codec-http2"
  advisories: 19
  high: 9
  moderate: 10
  latest: "2026-07-31"
---

# io.netty\:netty-codec-http2

Security advisories reviewed by GitHub for the Maven package io.netty\:netty-codec-http2: 19 advisories (9 high, 10 moderate), most recently published 2026-07-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=io.netty%3Anetty-codec-http2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-93wv-jw9v-4972](https://github.com/advisories/GHSA-93wv-jw9v-4972) (CVE-2026-56819) | HIGH | Netty: HTTP/2 decompression leaks ByteBuf reference count when the decompressor channel is already closed (Direct memory leak / OOM DoS) | introduced 4.2.0, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-31 |
| [GHSA-93wv-jw9v-4972](https://github.com/advisories/GHSA-93wv-jw9v-4972) (CVE-2026-56819) | HIGH | Netty: HTTP/2 decompression leaks ByteBuf reference count when the decompressor channel is already closed (Direct memory leak / OOM DoS) | introduced 4.1.0.Final, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-31 |
| [GHSA-c69g-56f8-xwqj](https://github.com/advisories/GHSA-c69g-56f8-xwqj) (CVE-2026-59900) | MODERATE | Netty: \[codec-http2\] Lack of Host Header Deduplication in HTTP/2→HTTP/1.x Translation Leads to Request Routing Bypass | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-c69g-56f8-xwqj](https://github.com/advisories/GHSA-c69g-56f8-xwqj) (CVE-2026-59900) | MODERATE | Netty: \[codec-http2\] Lack of Host Header Deduplication in HTTP/2→HTTP/1.x Translation Leads to Request Routing Bypass | introduced 0, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-563q-j3cm-6jxm](https://github.com/advisories/GHSA-563q-j3cm-6jxm) (CVE-2026-50560) | MODERATE | Netty susceptible to HTTP/2 Reset Attack with different on-the-wire signature | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-15 |
| [GHSA-563q-j3cm-6jxm](https://github.com/advisories/GHSA-563q-j3cm-6jxm) (CVE-2026-50560) | MODERATE | Netty susceptible to HTTP/2 Reset Attack with different on-the-wire signature | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-15 |
| [GHSA-c2gf-v879-257j](https://github.com/advisories/GHSA-c2gf-v879-257j) (CVE-2026-48043) | MODERATE | netty-codec-http2: ByteBuf Reference-Count Leak in DelegatingDecompressorFrameListener Leads to Memory Exhaustion | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-11 |
| [GHSA-c2gf-v879-257j](https://github.com/advisories/GHSA-c2gf-v879-257j) (CVE-2026-48043) | MODERATE | netty-codec-http2: ByteBuf Reference-Count Leak in DelegatingDecompressorFrameListener Leads to Memory Exhaustion | introduced 4.2.0.Alpha1, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-11 |
| [GHSA-5x3r-wrvg-rp6q](https://github.com/advisories/GHSA-5x3r-wrvg-rp6q) (CVE-2026-47244) | MODERATE | Netty HTTP/2: Advertised MAX_CONCURRENT_STREAMS are not enforced | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-08 |
| [GHSA-5x3r-wrvg-rp6q](https://github.com/advisories/GHSA-5x3r-wrvg-rp6q) (CVE-2026-47244) | MODERATE | Netty HTTP/2: Advertised MAX_CONCURRENT_STREAMS are not enforced | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-08 |
| [GHSA-f6hv-jmp6-3vwv](https://github.com/advisories/GHSA-f6hv-jmp6-3vwv) (CVE-2026-42587) | HIGH | Netty: HttpContentDecompressor maxAllocation bypass when Content-Encoding set to br/zstd/snappy leads to decompression bomb DoS | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-07 |
| [GHSA-f6hv-jmp6-3vwv](https://github.com/advisories/GHSA-f6hv-jmp6-3vwv) (CVE-2026-42587) | HIGH | Netty: HttpContentDecompressor maxAllocation bypass when Content-Encoding set to br/zstd/snappy leads to decompression bomb DoS | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
| [GHSA-w9fj-cfpg-grvv](https://github.com/advisories/GHSA-w9fj-cfpg-grvv) (CVE-2026-33871) | HIGH | Netty HTTP/2 CONTINUATION Frame Flood DoS via Zero-Byte Frame Bypass | introduced 0, fixed 4.1.132.Final | 4.1.132.Final | 2026-03-26 |
| [GHSA-w9fj-cfpg-grvv](https://github.com/advisories/GHSA-w9fj-cfpg-grvv) (CVE-2026-33871) | HIGH | Netty HTTP/2 CONTINUATION Frame Flood DoS via Zero-Byte Frame Bypass | introduced 4.2.0.Alpha1, fixed 4.2.11.Final | 4.2.11.Final | 2026-03-26 |
| [GHSA-prj3-ccx8-p6x4](https://github.com/advisories/GHSA-prj3-ccx8-p6x4) (CVE-2025-55163) | HIGH | Netty affected by MadeYouReset HTTP/2 DDoS vulnerability | introduced 4.2.0.Alpha1, fixed 4.2.4.Final | 4.2.4.Final | 2025-08-13 |
| [GHSA-prj3-ccx8-p6x4](https://github.com/advisories/GHSA-prj3-ccx8-p6x4) (CVE-2025-55163) | HIGH | Netty affected by MadeYouReset HTTP/2 DDoS vulnerability | introduced 0, fixed 4.1.124.Final | 4.1.124.Final | 2025-08-13 |
| [GHSA-xpw8-rcwv-8f8p](https://github.com/advisories/GHSA-xpw8-rcwv-8f8p) | HIGH | io.netty\:netty-codec-http2 vulnerable to HTTP/2 Rapid Reset Attack | introduced 0, fixed 4.1.100.Final | 4.1.100.Final | 2023-10-10 |
| [GHSA-f256-j965-7f32](https://github.com/advisories/GHSA-f256-j965-7f32) (CVE-2021-21409) | MODERATE | Possible request smuggling in HTTP/2 due missing validation of content-length | introduced 4.0.0, fixed 4.1.61.Final | 4.1.61.Final | 2021-03-30 |
| [GHSA-wm47-8v5p-wjpj](https://github.com/advisories/GHSA-wm47-8v5p-wjpj) (CVE-2021-21295) | MODERATE | Possible request smuggling in HTTP/2 due missing validation | introduced 4.0.0, fixed 4.1.60.Final | 4.1.60.Final | 2021-03-09 |
