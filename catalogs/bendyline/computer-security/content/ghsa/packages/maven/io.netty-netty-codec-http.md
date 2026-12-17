---
id: "ghsa-package-maven-io.netty-netty-codec-http"
title: "io.netty:netty-codec-http"
aliases:
  - "Maven/io.netty:netty-codec-http"
  - "io.netty:netty-codec-http (Maven)"
  - "pkg:maven/io.netty/netty-codec-http"
  - "netty-codec-http"
ghsaPackage:
  ecosystem: "Maven"
  name: "io.netty:netty-codec-http"
  advisories: 42
  moderate: 27
  high: 12
  low: 2
  critical: 1
  latest: "2026-08-17"
---

# io.netty\:netty-codec-http

Security advisories reviewed by GitHub for the Maven package io.netty\:netty-codec-http: 42 advisories (1 critical, 12 high, 27 moderate, 2 low), most recently published 2026-08-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=io.netty%3Anetty-codec-http>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8c42-7qj2-3j46](https://github.com/advisories/GHSA-8c42-7qj2-3j46) (CVE-2026-59903) | MODERATE | Netty Vulnerable to Cache Poisoning and Information Disclosure via CORS Vary Header Overwrite | introduced 4.2.0.Final, fixed 4.2.17.Final | 4.2.17.Final | 2026-08-17 |
| [GHSA-8c42-7qj2-3j46](https://github.com/advisories/GHSA-8c42-7qj2-3j46) (CVE-2026-59903) | MODERATE | Netty Vulnerable to Cache Poisoning and Information Disclosure via CORS Vary Header Overwrite | introduced 0, fixed 4.1.137.Final | 4.1.137.Final | 2026-08-17 |
| [GHSA-gcjf-9mgh-3p7g](https://github.com/advisories/GHSA-gcjf-9mgh-3p7g) (CVE-2026-59921) | MODERATE | Netty: CRLF Injection via Multipart Filename in Netty HttpPostRequestEncoder | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-gcjf-9mgh-3p7g](https://github.com/advisories/GHSA-gcjf-9mgh-3p7g) (CVE-2026-59921) | MODERATE | Netty: CRLF Injection via Multipart Filename in Netty HttpPostRequestEncoder | introduced 0, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-q4f6-jm68-57ww](https://github.com/advisories/GHSA-q4f6-jm68-57ww) (CVE-2026-59899) | MODERATE | Netty: \[HttpContentEncoder\] Unbounded Per-Connection Queue Growth via HTTP/1.1 Pipelining Leads to Denial of Service | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-q4f6-jm68-57ww](https://github.com/advisories/GHSA-q4f6-jm68-57ww) (CVE-2026-59899) | MODERATE | Netty: \[HttpContentEncoder\] Unbounded Per-Connection Queue Growth via HTTP/1.1 Pipelining Leads to Denial of Service | introduced 0, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-4mp9-239f-g9hg](https://github.com/advisories/GHSA-4mp9-239f-g9hg) (CVE-2026-59898) | MODERATE | Netty: WebSockets V07/V08 handshaker missing Connection/Upgrade validation | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-4mp9-239f-g9hg](https://github.com/advisories/GHSA-4mp9-239f-g9hg) (CVE-2026-59898) | MODERATE | Netty: WebSockets V07/V08 handshaker missing Connection/Upgrade validation | introduced 0, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-6cqp-g7gg-8hr5](https://github.com/advisories/GHSA-6cqp-g7gg-8hr5) (CVE-2026-56746) | MODERATE | Netty: Security Control Bypass via CORS Short-Circuit Failure | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-6cqp-g7gg-8hr5](https://github.com/advisories/GHSA-6cqp-g7gg-8hr5) (CVE-2026-56746) | MODERATE | Netty: Security Control Bypass via CORS Short-Circuit Failure | introduced 0, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-jppx-w49h-x2qq](https://github.com/advisories/GHSA-jppx-w49h-x2qq) (CVE-2026-56745) | HIGH | Netty: \[SpdyHttpDecoder\] ByteBuf Reference Leak on RST_STREAM Leads to Native Memory Exhaustion | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-jppx-w49h-x2qq](https://github.com/advisories/GHSA-jppx-w49h-x2qq) (CVE-2026-56745) | HIGH | Netty: \[SpdyHttpDecoder\] ByteBuf Reference Leak on RST_STREAM Leads to Native Memory Exhaustion | introduced 4.1.0.Final, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-mvh2-crg5-v77c](https://github.com/advisories/GHSA-mvh2-crg5-v77c) (CVE-2026-55833) | HIGH | Netty SPDY zlib header block continues decoded expansion after maxHeaderSize truncation | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-mvh2-crg5-v77c](https://github.com/advisories/GHSA-mvh2-crg5-v77c) (CVE-2026-55833) | HIGH | Netty SPDY zlib header block continues decoded expansion after maxHeaderSize truncation | introduced 4.1.0.Final, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-6jqx-86gh-f27w](https://github.com/advisories/GHSA-6jqx-86gh-f27w) (CVE-2026-55831) | HIGH | Netty SPDY SETTINGS frame count materializes unbounded settings map | introduced 4.2.0.Final, fixed 4.2.16.Final | 4.2.16.Final | 2026-07-22 |
| [GHSA-6jqx-86gh-f27w](https://github.com/advisories/GHSA-6jqx-86gh-f27w) (CVE-2026-55831) | HIGH | Netty SPDY SETTINGS frame count materializes unbounded settings map | introduced 4.1.0.Final, fixed 4.1.136.Final | 4.1.136.Final | 2026-07-22 |
| [GHSA-hvcg-qmg6-jm4c](https://github.com/advisories/GHSA-hvcg-qmg6-jm4c) (CVE-2026-50020) | MODERATE | Netty: HttpObjectDecoder skips arbitrary initial control characters when only initial CRLF characters are permitted | introduced 4.2.0.Final, fixed 4.2.15.Final | 4.2.15.Final | 2026-06-15 |
| [GHSA-hvcg-qmg6-jm4c](https://github.com/advisories/GHSA-hvcg-qmg6-jm4c) (CVE-2026-50020) | MODERATE | Netty: HttpObjectDecoder skips arbitrary initial control characters when only initial CRLF characters are permitted | introduced 0, fixed 4.1.135.Final | 4.1.135.Final | 2026-06-15 |
| [GHSA-f6hv-jmp6-3vwv](https://github.com/advisories/GHSA-f6hv-jmp6-3vwv) (CVE-2026-42587) | HIGH | Netty: HttpContentDecompressor maxAllocation bypass when Content-Encoding set to br/zstd/snappy leads to decompression bomb DoS | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-07 |
| [GHSA-f6hv-jmp6-3vwv](https://github.com/advisories/GHSA-f6hv-jmp6-3vwv) (CVE-2026-42587) | HIGH | Netty: HttpContentDecompressor maxAllocation bypass when Content-Encoding set to br/zstd/snappy leads to decompression bomb DoS | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
| [GHSA-38f8-5428-x5cv](https://github.com/advisories/GHSA-38f8-5428-x5cv) (CVE-2026-42585) | MODERATE | Netty vulnerable to HTTP Request Smuggling due to malformed Transfer-Encoding | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-07 |
| [GHSA-38f8-5428-x5cv](https://github.com/advisories/GHSA-38f8-5428-x5cv) (CVE-2026-42585) | MODERATE | Netty vulnerable to HTTP Request Smuggling due to malformed Transfer-Encoding | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
| [GHSA-57rv-r2g8-2cj3](https://github.com/advisories/GHSA-57rv-r2g8-2cj3) (CVE-2026-42584) | HIGH | Netty has HttpClientCodec response desynchronization | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-07 |
| [GHSA-57rv-r2g8-2cj3](https://github.com/advisories/GHSA-57rv-r2g8-2cj3) (CVE-2026-42584) | HIGH | Netty has HttpClientCodec response desynchronization | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
| [GHSA-xxqh-mfjm-7mv9](https://github.com/advisories/GHSA-xxqh-mfjm-7mv9) (CVE-2026-42581) | MODERATE | Netty HTTP/1.0 TE+CL Coexistence Bypasses Smuggling Sanitization | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-07 |
| [GHSA-xxqh-mfjm-7mv9](https://github.com/advisories/GHSA-xxqh-mfjm-7mv9) (CVE-2026-42581) | MODERATE | Netty HTTP/1.0 TE+CL Coexistence Bypasses Smuggling Sanitization | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
| [GHSA-m4cv-j2px-7723](https://github.com/advisories/GHSA-m4cv-j2px-7723) (CVE-2026-42580) | MODERATE | Netty vulnerable to HTTP Request Smuggling due to incorrect chunk size parsing | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-07 |
| [GHSA-m4cv-j2px-7723](https://github.com/advisories/GHSA-m4cv-j2px-7723) (CVE-2026-42580) | MODERATE | Netty vulnerable to HTTP Request Smuggling due to incorrect chunk size parsing | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-07 |
| [GHSA-v8h7-rr48-vmmv](https://github.com/advisories/GHSA-v8h7-rr48-vmmv) (CVE-2026-41417) | MODERATE | Netty: Start-Line Injection in DefaultHttpRequest.setUri() Allows HTTP Request Smuggling and RTSP Request Injection | introduced 0, fixed 4.1.133.Final | 4.1.133.Final | 2026-05-05 |
| [GHSA-v8h7-rr48-vmmv](https://github.com/advisories/GHSA-v8h7-rr48-vmmv) (CVE-2026-41417) | MODERATE | Netty: Start-Line Injection in DefaultHttpRequest.setUri() Allows HTTP Request Smuggling and RTSP Request Injection | introduced 4.2.0.Alpha1, fixed 4.2.13.Final | 4.2.13.Final | 2026-05-05 |
| [GHSA-pwqr-wmgm-9rr8](https://github.com/advisories/GHSA-pwqr-wmgm-9rr8) (CVE-2026-33870) | HIGH | Netty: HTTP Request Smuggling via Chunked Extension Quoted-String Parsing | introduced 0, fixed 4.1.132.Final | 4.1.132.Final | 2026-03-26 |
| [GHSA-pwqr-wmgm-9rr8](https://github.com/advisories/GHSA-pwqr-wmgm-9rr8) (CVE-2026-33870) | HIGH | Netty: HTTP Request Smuggling via Chunked Extension Quoted-String Parsing | introduced 4.2.0.Alpha1, fixed 4.2.10.Final | 4.2.10.Final | 2026-03-26 |
| [GHSA-84h7-rjj3-6jx4](https://github.com/advisories/GHSA-84h7-rjj3-6jx4) (CVE-2025-67735) | MODERATE | Netty has a CRLF Injection vulnerability in io.netty.handler.codec.http.HttpRequestEncoder | introduced 4.2.0.Alpha1, fixed 4.2.8.Final | 4.2.8.Final | 2025-12-15 |
| [GHSA-84h7-rjj3-6jx4](https://github.com/advisories/GHSA-84h7-rjj3-6jx4) (CVE-2025-67735) | MODERATE | Netty has a CRLF Injection vulnerability in io.netty.handler.codec.http.HttpRequestEncoder | introduced 0, fixed 4.1.129.Final | 4.1.129.Final | 2025-12-15 |
| [GHSA-fghv-69vj-qj49](https://github.com/advisories/GHSA-fghv-69vj-qj49) (CVE-2025-58056) | LOW | Netty vulnerable to request smuggling due to incorrect parsing of chunk extensions | introduced 0, fixed 4.1.125.Final | 4.1.125.Final | 2025-09-04 |
| [GHSA-fghv-69vj-qj49](https://github.com/advisories/GHSA-fghv-69vj-qj49) (CVE-2025-58056) | LOW | Netty vulnerable to request smuggling due to incorrect parsing of chunk extensions | introduced 4.2.0.Alpha1, fixed 4.2.5.Final | 4.2.5.Final | 2025-09-04 |
| [GHSA-5jpm-x58v-624v](https://github.com/advisories/GHSA-5jpm-x58v-624v) (CVE-2024-29025) | MODERATE | Netty's HttpPostRequestDecoder can OOM | introduced 0, fixed 4.1.108.Final | 4.1.108.Final | 2024-03-25 |
| [GHSA-hh82-3pmq-7frp](https://github.com/advisories/GHSA-hh82-3pmq-7frp) (CVE-2022-41915) | MODERATE | Netty vulnerable to HTTP Response splitting from assigning header value iterator | introduced 4.1.83.Final, fixed 4.1.86.Final | 4.1.86.Final | 2022-12-12 |
| [GHSA-269q-hmxg-m83q](https://github.com/advisories/GHSA-269q-hmxg-m83q) (CVE-2022-24823) | MODERATE | Local Information Disclosure Vulnerability in io.netty\:netty-codec-http | introduced 0, fixed 4.1.77.Final | 4.1.77.Final | 2022-05-10 |
| [GHSA-wx5j-54mm-rqqq](https://github.com/advisories/GHSA-wx5j-54mm-rqqq) (CVE-2021-43797) | MODERATE | HTTP request smuggling in netty | introduced 4.0.0, fixed 4.1.71.Final | 4.1.71.Final | 2021-12-09 |
| [GHSA-5mcr-gq6c-3hq2](https://github.com/advisories/GHSA-5mcr-gq6c-3hq2) (CVE-2021-21290) | MODERATE | Local Information Disclosure Vulnerability in Netty on Unix-Like systems | introduced 4.0.0, fixed 4.1.59.Final | 4.1.59.Final | 2021-02-08 |
| [GHSA-cqqj-4p63-rrmm](https://github.com/advisories/GHSA-cqqj-4p63-rrmm) (CVE-2019-20444) | CRITICAL | HTTP Request Smuggling in Netty | introduced 0, fixed 4.1.44 | 4.1.44 | 2020-02-21 |
