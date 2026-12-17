---
id: "ghsa-package-pypi-aiohttp"
title: "aiohttp"
aliases:
  - "PyPI/aiohttp"
  - "aiohttp (PyPI)"
  - "pkg:pypi/aiohttp"
ghsaPackage:
  ecosystem: "PyPI"
  name: "aiohttp"
  advisories: 65
  high: 15
  moderate: 32
  low: 18
  latest: "2026-11-16"
---

# aiohttp

Security advisories reviewed by GitHub for the PyPI package aiohttp: 65 advisories (15 high, 32 moderate, 18 low), most recently published 2026-11-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=aiohttp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-jm3w-gw2p-xjfj](../../2026/11/GHSA-jm3w-gw2p-xjfj.md) (CVE-2026-128124) | HIGH | AIOHTTP: Event loop stall in add_domain() wildcard matching | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-5pv8-vvhc-h7jv](https://github.com/advisories/GHSA-5pv8-vvhc-h7jv) (CVE-2026-128125) | MODERATE | AIOHTTP: Unbounded cookie storage in client CookieJar | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-xgw8-8ccx-rmqh](../../2026/11/GHSA-xgw8-8ccx-rmqh.md) (CVE-2026-128126) | HIGH | AIOHTTP: Too many URL-encoded form fields block the event loop | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-24c4-3p7v-29cm](../../2026/11/GHSA-24c4-3p7v-29cm.md) (CVE-2026-128127) | HIGH | AIOHTTP: Base64 multipart parts bypass client_max_size | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-3rp8-rxj8-mvjw](../../2026/11/GHSA-3rp8-rxj8-mvjw.md) (CVE-2026-128128) | HIGH | AIOHTTP: WebSocket max_msg_size bypass via integer overflow | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-pw86-h8fm-j323](../../2026/11/GHSA-pw86-h8fm-j323.md) (CVE-2026-128129) | HIGH | AIOHTTP: Unbounded buffering of data received during an upgrade request | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-28qf-cpwq-vmc2](../../2026/11/GHSA-28qf-cpwq-vmc2.md) (CVE-2026-128130) | HIGH | AIOHTTP: Pure-Python parser request replay and buffer growth behind a declined upgrade | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-h4cc-hm5h-fmm9](../../2026/11/GHSA-h4cc-hm5h-fmm9.md) (CVE-2026-128131) | HIGH | AIOHTTP: Concatenated compressed streams cause excessive CPU use | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-5rmc-48h2-hvcm](../../2026/11/GHSA-5rmc-48h2-hvcm.md) (CVE-2026-128132) | HIGH | AIOHTTP: WebSocket receive queue limits bypassed by small or compressed messages | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-11-16 |
| [GHSA-f9xw-jh8m-3mwq](https://github.com/advisories/GHSA-f9xw-jh8m-3mwq) (CVE-2026-111748) | MODERATE | AIOHTTP: Absolute-form request targets can spoof Request.scheme | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-10-20 |
| [GHSA-gx76-c99x-2c96](https://github.com/advisories/GHSA-gx76-c99x-2c96) (CVE-2026-111749) | LOW | AIOHTTP: Cookie from subdomain can remove Host-Only Scope from existing cookies | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-10-20 |
| [GHSA-6cjc-53gc-5rqm](https://github.com/advisories/GHSA-6cjc-53gc-5rqm) (CVE-2026-111065) | MODERATE | AIOHTTP: Connector pool exhaustion via Max-Age overflow | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-10-20 |
| [GHSA-pqxq-w44r-73xw](https://github.com/advisories/GHSA-pqxq-w44r-73xw) (CVE-2026-111750) | MODERATE | AIOHTTP: Pure-Python parser request smuggling | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-10-20 |
| [GHSA-9xw5-w5jj-pvcg](../../2026/10/GHSA-9xw5-w5jj-pvcg.md) (CVE-2026-111066) | HIGH | AIOHTTP: File descriptor exhaustion in multipart requests | introduced 2.0.0, fixed 3.14.4 | 3.14.4 | 2026-10-20 |
| [GHSA-5wr8-gcqf-gqf3](../../2026/10/GHSA-5wr8-gcqf-gqf3.md) (CVE-2026-111064) | HIGH | aiohttp server lacks an initial request/header timeout | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-10-19 |
| [GHSA-494j-54xm-rwp3](https://github.com/advisories/GHSA-494j-54xm-rwp3) (CVE-2026-111063) | MODERATE | AIOHTTP: Secure attribute not enforced for shared cookie | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-10-19 |
| [GHSA-2g87-pp6c-29x5](../../2026/10/GHSA-2g87-pp6c-29x5.md) (CVE-2026-123817) | HIGH | aiohttp: Multiple instances of excessive or unbounded memory/CPU use | introduced 0, fixed 3.14.4 | 3.14.4 | 2026-10-19 |
| [GHSA-cq5v-8q36-5273](https://github.com/advisories/GHSA-cq5v-8q36-5273) (CVE-2026-69244) | HIGH | AIOHTTP: Out-of-bounds heap read in C HTTP response parser error path (malformed chunked response) | introduced 0, fixed 3.14.3 | 3.14.3 | 2026-08-03 |
| [GHSA-mfx4-hv73-q22v](https://github.com/advisories/GHSA-mfx4-hv73-q22v) (CVE-2026-69243) | MODERATE | AIOHTTP: HTTP request smuggling via WebSocket upgrade | introduced 0, fixed 3.14.2 | 3.14.2 | 2026-08-03 |
| [GHSA-mq44-7p77-q5h7](https://github.com/advisories/GHSA-mq44-7p77-q5h7) (CVE-2026-59881) | MODERATE | AIOHTTP: WebSocket client accepts compressed frames without negotiated permessage-deflate | introduced 0, fixed 3.14.2 | 3.14.2 | 2026-08-03 |
| [GHSA-xcgm-r5h9-7989](https://github.com/advisories/GHSA-xcgm-r5h9-7989) (CVE-2026-54274) | MODERATE | aiohttp: Incomplete websocket frame payloads bypass memory limits | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-4m7w-qmgq-4wj5](https://github.com/advisories/GHSA-4m7w-qmgq-4wj5) (CVE-2026-54275) | LOW | aiohttp: TLS Server Hostname Override Is Ignored When Reusing HTTPS Connections | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-9x8q-7h8h-wcw9](https://github.com/advisories/GHSA-9x8q-7h8h-wcw9) (CVE-2026-54280) | LOW | aiohttp: Payload Response Resources Are Not Closed After Mid-Body Disconnect | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-4fvr-rgm6-gqmc](https://github.com/advisories/GHSA-4fvr-rgm6-gqmc) (CVE-2026-54273) | MODERATE | aiohttp: HTTP/1 Pipelined Requests Queue Without Limit | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-g3cq-j2xw-wf74](https://github.com/advisories/GHSA-g3cq-j2xw-wf74) (CVE-2026-54278) | MODERATE | aiohttp: Unread Compressed Request Bodies Bypass client_max_size During Cleanup | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-63hw-fmq6-xxg2](https://github.com/advisories/GHSA-63hw-fmq6-xxg2) (CVE-2026-54277) | MODERATE | aiohttp: C HTTP Parser Bypasses max_line_size for Fragmented Lines | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-hpj7-wq8m-9hgp](https://github.com/advisories/GHSA-hpj7-wq8m-9hgp) (CVE-2026-54276) | MODERATE | aiohttp: DigestAuthMiddleware Applies Credentials to Cross-Origin Redirect Challenges | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-2fqr-mr3j-6wp8](https://github.com/advisories/GHSA-2fqr-mr3j-6wp8) (CVE-2026-54279) | LOW | aiohttp: Host-Only Cookies Become Domain Cookies After CookieJar Persistence | introduced 0, fixed 3.14.1 | 3.14.1 | 2026-06-15 |
| [GHSA-m6qw-4cw2-hm4m](https://github.com/advisories/GHSA-m6qw-4cw2-hm4m) (CVE-2026-50269) | LOW | aiohttp: CRLF injection in multipart headers | introduced 0, fixed 3.14.0 | 3.14.0 | 2026-06-15 |
| [GHSA-hg6j-4rv6-33pg](https://github.com/advisories/GHSA-hg6j-4rv6-33pg) (CVE-2026-47265) | MODERATE | AIOHTTP is vulnerable to cross-origin redirect with per-request cookies | introduced 0, fixed 3.14.0 | 3.14.0 | 2026-06-03 |
| [GHSA-jg22-mg44-37j8](https://github.com/advisories/GHSA-jg22-mg44-37j8) (CVE-2026-34993) | MODERATE | AIOHTTP is Vulnerable to Deserialization of Untrusted Data | introduced 0, fixed 3.14.0 | 3.14.0 | 2026-06-03 |
| [GHSA-c427-h43c-vf67](https://github.com/advisories/GHSA-c427-h43c-vf67) (CVE-2026-34525) | MODERATE | AIOHTTP accepts duplicate Host headers | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-63hf-3vf5-4wqf](https://github.com/advisories/GHSA-63hf-3vf5-4wqf) (CVE-2026-34520) | LOW | AIOHTTP's C parser (llhttp) accepts null bytes and control characters in response header values - header injection/security bypass | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-mwh4-6h8g-pg8w](https://github.com/advisories/GHSA-mwh4-6h8g-pg8w) (CVE-2026-34519) | LOW | AIOHTTP has HTTP response splitting via \\r in reason phrase | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-966j-vmvw-g2g9](https://github.com/advisories/GHSA-966j-vmvw-g2g9) (CVE-2026-34518) | LOW | AIOHTTP leaks Cookie and Proxy-Authorization headers on cross-origin redirect | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-3wq7-rqq7-wx6j](https://github.com/advisories/GHSA-3wq7-rqq7-wx6j) (CVE-2026-34517) | LOW | AIOHTTP has late size enforcement for non-file multipart fields causes memory DoS | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-m5qp-6w8w-w647](https://github.com/advisories/GHSA-m5qp-6w8w-w647) (CVE-2026-34516) | MODERATE | AIOHTTP has a Multipart Header Size Bypass | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-p998-jp59-783m](https://github.com/advisories/GHSA-p998-jp59-783m) (CVE-2026-34515) | MODERATE | AIOHTTP affected by UNC SSRF/NTLMv2 Credential Theft/Local File Read in static resource handler on Windows | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-2vrm-gr82-f7m5](https://github.com/advisories/GHSA-2vrm-gr82-f7m5) (CVE-2026-34514) | LOW | AIOHTTP has CRLF injection through multipart part content type header construction | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-hcc4-c3v8-rx92](https://github.com/advisories/GHSA-hcc4-c3v8-rx92) (CVE-2026-34513) | LOW | AIOHTTP Affected by Denial of Service (DoS) via Unbounded DNS Cache in TCPConnector | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-w2fm-2cpv-w7v5](https://github.com/advisories/GHSA-w2fm-2cpv-w7v5) (CVE-2026-22815) | MODERATE | aiohttp allows unlimited trailer headers, leading to possible uncapped memory usage | introduced 0, fixed 3.13.4 | 3.13.4 | 2026-04-01 |
| [GHSA-fh55-r93g-j68g](https://github.com/advisories/GHSA-fh55-r93g-j68g) (CVE-2025-69230) | LOW | AIOHTTP Vulnerable to Cookie Parser Warning Storm | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-g84x-mcqj-x9qq](https://github.com/advisories/GHSA-g84x-mcqj-x9qq) (CVE-2025-69229) | MODERATE | AIOHTTP vulnerable to DoS through chunked messages | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-6jhg-hg63-jvvf](https://github.com/advisories/GHSA-6jhg-hg63-jvvf) (CVE-2025-69228) | MODERATE | AIOHTTP vulnerable to denial of service through large payloads | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-jj3x-wxrx-4x23](https://github.com/advisories/GHSA-jj3x-wxrx-4x23) (CVE-2025-69227) | MODERATE | AIOHTTP vulnerable to DoS when bypassing asserts | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-54jq-c3m8-4m76](https://github.com/advisories/GHSA-54jq-c3m8-4m76) (CVE-2025-69226) | LOW | AIOHTTP vulnerable to brute-force leak of internal static ﬁle path components | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-mqqc-3gqh-h2x8](https://github.com/advisories/GHSA-mqqc-3gqh-h2x8) (CVE-2025-69225) | LOW | AIOHTTP has unicode match groups in regexes for ASCII protocol elements | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-69f9-5gxw-wvc2](https://github.com/advisories/GHSA-69f9-5gxw-wvc2) (CVE-2025-69224) | LOW | AIOHTTP's unicode processing of header values could cause parsing discrepancies | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-6mq8-rvhq-8wgg](https://github.com/advisories/GHSA-6mq8-rvhq-8wgg) (CVE-2025-69223) | HIGH | AIOHTTP's HTTP Parser auto_decompress feature is vulnerable to zip bomb | introduced 0, fixed 3.13.3 | 3.13.3 | 2026-01-05 |
| [GHSA-9548-qrrj-x5pj](https://github.com/advisories/GHSA-9548-qrrj-x5pj) (CVE-2025-53643) | LOW | AIOHTTP is vulnerable to HTTP Request/Response Smuggling through incorrect parsing of chunked trailer sections | introduced 0, fixed 3.12.14 | 3.12.14 | 2025-07-14 |
| [GHSA-8495-4g3g-x7pr](https://github.com/advisories/GHSA-8495-4g3g-x7pr) (CVE-2024-52304) | MODERATE | aiohttp allows request smuggling due to incorrect parsing of chunk extensions | introduced 0, fixed 3.10.11 | 3.10.11 | 2024-11-18 |
| [GHSA-27mf-ghqm-j3j8](https://github.com/advisories/GHSA-27mf-ghqm-j3j8) (CVE-2024-52303) | MODERATE | aiohttp has a memory leak when middleware is enabled when requesting a resource with a non-allowed method | introduced 3.10.6, fixed 3.10.11 | 3.10.11 | 2024-11-18 |
| [GHSA-jwhx-xcg6-8xhj](https://github.com/advisories/GHSA-jwhx-xcg6-8xhj) (CVE-2024-42367) | MODERATE | In aiohttp, compressed files as symlinks are not protected from path traversal | introduced 3.10.0b1, fixed 3.10.2 | 3.10.2 | 2024-08-09 |
| [GHSA-5m98-qgg9-wh84](https://github.com/advisories/GHSA-5m98-qgg9-wh84) (CVE-2024-30251) | HIGH | aiohttp vulnerable to Denial of Service when trying to parse malformed POST requests | introduced 0, fixed 3.9.4 | 3.9.4 | 2024-05-03 |
| [GHSA-7gpw-8wmc-pm8g](https://github.com/advisories/GHSA-7gpw-8wmc-pm8g) (CVE-2024-27306) | MODERATE | aiohttp Cross-site Scripting vulnerability on index pages for static file handling | introduced 0, fixed 3.9.4 | 3.9.4 | 2024-04-18 |
| [GHSA-5h86-8mv2-jq9f](https://github.com/advisories/GHSA-5h86-8mv2-jq9f) (CVE-2024-23334) | HIGH | aiohttp is vulnerable to directory traversal | introduced 1.0.5, fixed 3.9.2 | 3.9.2 | 2024-01-29 |
| [GHSA-8qpw-xqxj-h4r2](https://github.com/advisories/GHSA-8qpw-xqxj-h4r2) (CVE-2024-23829) | MODERATE | aiohttp's HTTP parser (the python one, not llhttp) still overly lenient about separators | introduced 0, fixed 3.9.2 | 3.9.2 | 2024-01-29 |
| [GHSA-q3qx-c6g2-7pw2](https://github.com/advisories/GHSA-q3qx-c6g2-7pw2) (CVE-2023-49081) | MODERATE | aiohttp's ClientSession is vulnerable to CRLF injection via version | introduced 0, fixed 3.9.0 | 3.9.0 | 2023-11-27 |
| [GHSA-qvrw-v9rv-5rjx](https://github.com/advisories/GHSA-qvrw-v9rv-5rjx) (CVE-2023-49082) | MODERATE | aiohttp's ClientSession is vulnerable to CRLF injection via method | introduced 0, fixed 3.9.0 | 3.9.0 | 2023-11-27 |
| [GHSA-pjjw-qhg8-p2p9](https://github.com/advisories/GHSA-pjjw-qhg8-p2p9) | MODERATE | aiohttp has vulnerable dependency that is vulnerable to request smuggling | introduced 0, fixed 3.8.6 | 3.8.6 | 2023-11-27 |
| [GHSA-gfw2-4jvh-wgfg](https://github.com/advisories/GHSA-gfw2-4jvh-wgfg) (CVE-2023-47627) | MODERATE | AIOHTTP has problems in HTTP parser (the python one, not llhttp) | introduced 0, fixed 3.8.6 | 3.8.6 | 2023-11-14 |
| [GHSA-xx9p-xxvh-7g8j](https://github.com/advisories/GHSA-xx9p-xxvh-7g8j) (CVE-2023-47641) | LOW | Aiohttp has inconsistent interpretation of \`Content-Length\` vs. \`Transfer-Encoding\` differing in C and Python fallbacks | introduced 0, fixed 3.8.0 | 3.8.0 | 2023-11-14 |
| [GHSA-45c4-8wx5-qw6w](https://github.com/advisories/GHSA-45c4-8wx5-qw6w) (CVE-2023-37276) | MODERATE | aiohttp.web.Application vulnerable to HTTP request smuggling via llhttp HTTP request parser | introduced 0, fixed 3.8.5 | 3.8.5 | 2023-07-20 |
| [GHSA-rwqr-c348-m5wr](https://github.com/advisories/GHSA-rwqr-c348-m5wr) (CVE-2022-33124) (withdrawn) | MODERATE | Withdrawn: Denial of Service in aiohttp | introduced 0, last_affected 3.8.1 |  | 2022-06-24 |
| [GHSA-v6wp-4m6f-gcjg](https://github.com/advisories/GHSA-v6wp-4m6f-gcjg) (CVE-2021-21330) | LOW | \`aiohttp\` Open Redirect vulnerability (\`normalize_path_middleware\` middleware) | introduced 0, fixed 3.7.4 | 3.7.4 | 2021-02-26 |
