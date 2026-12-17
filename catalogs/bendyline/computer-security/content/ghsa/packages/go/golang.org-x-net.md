---
id: "ghsa-package-go-golang.org-x-net"
title: "golang.org/x/net"
aliases:
  - "Go/golang.org/x/net"
  - "golang.org/x/net (Go)"
  - "pkg:golang/golang.org/x/net"
  - "net"
ghsaPackage:
  ecosystem: "Go"
  name: "golang.org/x/net"
  advisories: 21
  moderate: 8
  high: 13
  latest: "2026-05-26"
---

# golang.org/x/net

Security advisories reviewed by GitHub for the Go package golang.org/x/net: 21 advisories (13 high, 8 moderate), most recently published 2026-05-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=golang.org%2Fx%2Fnet>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5cv4-jp36-h3mw](https://github.com/advisories/GHSA-5cv4-jp36-h3mw) (CVE-2026-25680) | MODERATE | Go Net HTML parser is vulnerable to denial of service | introduced 0, fixed 0.55.0 | 0.55.0 | 2026-05-26 |
| [GHSA-vvgc-356p-c3xw](https://github.com/advisories/GHSA-vvgc-356p-c3xw) (CVE-2025-22872) | MODERATE | golang.org/x/net vulnerable to Cross-site Scripting | introduced 0, fixed 0.38.0 | 0.38.0 | 2025-04-16 |
| [GHSA-qxp5-gwg8-xv66](https://github.com/advisories/GHSA-qxp5-gwg8-xv66) (CVE-2025-22870) | MODERATE | HTTP Proxy bypass using IPv6 Zone IDs in golang.org/x/net | introduced 0, fixed 0.36.0 | 0.36.0 | 2025-03-12 |
| [GHSA-4v7x-pqxf-cx7m](https://github.com/advisories/GHSA-4v7x-pqxf-cx7m) (CVE-2023-45288) | MODERATE | net/http, x/net/http2: close connections when receiving too many headers | introduced 0, fixed 0.23.0 | 0.23.0 | 2024-04-04 |
| [GHSA-4374-p667-p6c8](https://github.com/advisories/GHSA-4374-p667-p6c8) (CVE-2023-39325) | HIGH | HTTP/2 rapid reset can cause excessive work in net/http | introduced 0, fixed 0.17.0 | 0.17.0 | 2023-10-11 |
| [GHSA-qppj-fm5r-hxr3](https://github.com/advisories/GHSA-qppj-fm5r-hxr3) (CVE-2023-44487) (known exploited: [CVE-2023-44487](../../../kev/2023/CVE-2023-44487.md)) | MODERATE | HTTP/2 Stream Cancellation Attack | introduced 0, fixed 0.17.0 | 0.17.0 | 2023-10-10 |
| [GHSA-vfw5-hrgq-h5wf](https://github.com/advisories/GHSA-vfw5-hrgq-h5wf) (CVE-2018-17846) | HIGH | x/net/html Vulnerable to DoS During HTML Parsing | introduced 0, fixed 0.0.0-20190125091013-d26f9f9a57f3 | 0.0.0-20190125091013-d26f9f9a57f3 | 2023-09-25 |
| [GHSA-2wrh-6pvc-2jm9](https://github.com/advisories/GHSA-2wrh-6pvc-2jm9) (CVE-2023-3978) | MODERATE | Improper rendering of text nodes in golang.org/x/net/html | introduced 0, fixed 0.13.0 | 0.13.0 | 2023-08-02 |
| [GHSA-vvpx-j8f3-3w6h](https://github.com/advisories/GHSA-vvpx-j8f3-3w6h) (CVE-2022-41723) | HIGH | golang.org/x/net vulnerable to Uncontrolled Resource Consumption | introduced 0, fixed 0.7.0 | 0.7.0 | 2023-02-17 |
| [GHSA-fxg5-wq6x-vr4w](https://github.com/advisories/GHSA-fxg5-wq6x-vr4w) (CVE-2022-41721) | HIGH | golang.org/x/net/http2/h2c vulnerable to request smuggling attack | introduced 0.0.0-20220524220425-1d687d428aca, fixed 0.1.1-0.20221104162952-702349b0e862 | 0.1.1-0.20221104162952-702349b0e862 | 2023-01-14 |
| [GHSA-xrjj-mj9h-534m](https://github.com/advisories/GHSA-xrjj-mj9h-534m) (CVE-2022-41717) | MODERATE | golang.org/x/net/http2 vulnerable to possible excessive memory growth | introduced 0, fixed 0.4.0 | 0.4.0 | 2022-12-08 |
| [GHSA-69cg-p879-7622](https://github.com/advisories/GHSA-69cg-p879-7622) (CVE-2022-27664) | HIGH | golang.org/x/net/http2 Denial of Service vulnerability | introduced 0, fixed 0.0.0-20220906165146-f3363e06e74c | 0.0.0-20220906165146-f3363e06e74c | 2022-09-07 |
| [GHSA-h86h-8ppg-mxmh](https://github.com/advisories/GHSA-h86h-8ppg-mxmh) (CVE-2021-31525) | MODERATE | golang.org/x/net/http/httpguts vulnerable to Uncontrolled Recursion | introduced 0, fixed 0.0.0-20210428140749-89ef3d95e781 | 0.0.0-20210428140749-89ef3d95e781 | 2022-05-24 |
| [GHSA-83g2-8m93-v3w7](https://github.com/advisories/GHSA-83g2-8m93-v3w7) (CVE-2021-33194) | HIGH | golang.org/x/net/html Infinite Loop vulnerability | introduced 0, fixed 0.0.0-20210520170846-37e1c6afe023 | 0.0.0-20210520170846-37e1c6afe023 | 2022-05-24 |
| [GHSA-39qc-96h7-956f](https://github.com/advisories/GHSA-39qc-96h7-956f) (CVE-2019-9514) | HIGH | golang.org/x/net/http vulnerable to a reset flood | introduced 0, fixed 0.0.0-20190813141303-74dc4d7220e7 | 0.0.0-20190813141303-74dc4d7220e7 | 2022-05-24 |
| [GHSA-hgr8-6h9x-f7q9](https://github.com/advisories/GHSA-hgr8-6h9x-f7q9) (CVE-2019-9512) | HIGH | golang.org/x/net/http vulnerable to ping floods | introduced 0, fixed 0.0.0-20190813141303-74dc4d7220e7 | 0.0.0-20190813141303-74dc4d7220e7 | 2022-05-24 |
| [GHSA-mv93-wvcp-7m7r](https://github.com/advisories/GHSA-mv93-wvcp-7m7r) (CVE-2018-17848) | HIGH | golang.org/x/net/html Improper Validation of Array Index vulnerability | introduced 0, fixed 0.0.0-20190125002852-4b62a64f59f7 | 0.0.0-20190125002852-4b62a64f59f7 | 2022-05-13 |
| [GHSA-4r78-hx75-jjj2](https://github.com/advisories/GHSA-4r78-hx75-jjj2) (CVE-2018-17847) | HIGH | golang.org/x/net/html has Improper Restriction of Operations within the Bounds of a Memory Buffer | introduced 0, fixed 0.0.0-20190125002852-4b62a64f59f7 | 0.0.0-20190125002852-4b62a64f59f7 | 2022-05-13 |
| [GHSA-2wp2-chmh-r934](https://github.com/advisories/GHSA-2wp2-chmh-r934) (CVE-2018-17142) | HIGH | golang.org/x/net/html NULL Pointer Dereference vulnerability | introduced 0, fixed 0.0.0-20180925071336-cf3bd585ca2a | 0.0.0-20180925071336-cf3bd585ca2a | 2022-05-13 |
| [GHSA-fcf9-6fv2-fc5v](https://github.com/advisories/GHSA-fcf9-6fv2-fc5v) (CVE-2018-17143) | HIGH | golang.org/x/net/html has Improper Restriction of Operations within the Bounds of a Memory Buffer | introduced 0, fixed 0.0.0-20180921000356-2f5d2388922f | 0.0.0-20180921000356-2f5d2388922f | 2022-05-13 |
| [GHSA-5p4h-3377-7w67](https://github.com/advisories/GHSA-5p4h-3377-7w67) (CVE-2018-17075) | HIGH | golang.org/x/net/html NULL Pointer Dereference vulnerability | introduced 0, fixed 0.0.0-20180816102801-aaf60122140d | 0.0.0-20180816102801-aaf60122140d | 2022-05-13 |
