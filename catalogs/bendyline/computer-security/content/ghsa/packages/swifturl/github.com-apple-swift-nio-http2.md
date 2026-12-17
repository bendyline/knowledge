---
id: "ghsa-package-swifturl-github.com-apple-swift-nio-http2"
title: "github.com/apple/swift-nio-http2"
aliases:
  - "SwiftURL/github.com/apple/swift-nio-http2"
  - "github.com/apple/swift-nio-http2 (SwiftURL)"
  - "pkg:swift/github.com/apple/swift-nio-http2"
  - "swift-nio-http2"
ghsaPackage:
  ecosystem: "SwiftURL"
  name: "github.com/apple/swift-nio-http2"
  advisories: 11
  moderate: 4
  high: 7
  latest: "2026-07-24"
---

# github.com/apple/swift-nio-http2

Security advisories reviewed by GitHub for the SwiftURL package github.com/apple/swift-nio-http2: 11 advisories (7 high, 4 moderate), most recently published 2026-07-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=SwiftURL&q=github.com%2Fapple%2Fswift-nio-http2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q3g2-m552-3r9c](https://github.com/advisories/GHSA-q3g2-m552-3r9c) (CVE-2026-64785) | MODERATE | swift-nio-http2: Missing CR/LF/NUL validation in header values | introduced 0, fixed 1.45.0 | 1.45.0 | 2026-07-24 |
| [GHSA-4px2-pw77-vc85](https://github.com/advisories/GHSA-4px2-pw77-vc85) (CVE-2026-28898) | MODERATE | SwiftNIO HTTP/2: HTTP/2-to-HTTP/1 Request Smuggling via unvalidated \:path pseudo-header in HTTP2ToHTTP1Codec | introduced 0, fixed 1.44.0 | 1.44.0 | 2026-06-12 |
| [GHSA-xvr7-p2c6-j83w](https://github.com/advisories/GHSA-xvr7-p2c6-j83w) | MODERATE | swift-nio-http2 affected by HTTP/2 MadeYouReset vulnerability | introduced 0, fixed 1.38.0 | 1.38.0 | 2025-08-13 |
| [GHSA-qppj-fm5r-hxr3](https://github.com/advisories/GHSA-qppj-fm5r-hxr3) (CVE-2023-44487) (known exploited: [CVE-2023-44487](../../../kev/2023/CVE-2023-44487.md)) | MODERATE | HTTP/2 Stream Cancellation Attack | introduced 0, fixed 1.28.0 | 1.28.0 | 2023-10-10 |
| [GHSA-q36x-r5x4-h4q6](https://github.com/advisories/GHSA-q36x-r5x4-h4q6) (CVE-2022-0618) | HIGH | Denial of service via HTTP/2 HEADERS frames padding | introduced 1.0.0, fixed 1.20 | 1.20 | 2023-06-09 |
| [GHSA-pgfx-g6rc-8cjv](https://github.com/advisories/GHSA-pgfx-g6rc-8cjv) (CVE-2022-24668) | HIGH | swift-nio-http2 vulnerable to denial of service via ALTSVC or ORIGIN frames | introduced 1.0.0, fixed 1.19.2 | 1.19.2 | 2023-05-18 |
| [GHSA-ccw9-q5h2-8c2w](https://github.com/advisories/GHSA-ccw9-q5h2-8c2w) (CVE-2022-24666) | HIGH | swift-nio-http2 vulnerable to denial of service via invalid HTTP/2 HEADERS frame length | introduced 1.0.0, fixed 1.19.2 | 1.19.2 | 2023-05-18 |
| [GHSA-w3f6-pc54-gfw7](https://github.com/advisories/GHSA-w3f6-pc54-gfw7) (CVE-2022-24667) | HIGH | swift-nio-http2 vulnerable to denial of service via mishandled HPACK variable length integer encoding | introduced 1.0.0, fixed 1.19.2 | 1.19.2 | 2023-05-18 |
| [GHSA-pv7r-9vjg-g3f9](https://github.com/advisories/GHSA-pv7r-9vjg-g3f9) (withdrawn) | HIGH | Duplicate advisory: swift-nio-http2 vulnerable to denial of service via invalid HTTP/2 HEADERS frame length | introduced 1.0.0, fixed 1.19.2 | 1.19.2 | 2022-02-11 |
| [GHSA-wfvq-p7qf-vv64](https://github.com/advisories/GHSA-wfvq-p7qf-vv64) (withdrawn) | HIGH | Duplicate advisory: swift-nio-http2 vulnerable to denial of service via mishandled HPACK variable length integer encoding | introduced 1.0.0, fixed 1.19.2 | 1.19.2 | 2022-02-11 |
| [GHSA-gpgx-whwh-r297](https://github.com/advisories/GHSA-gpgx-whwh-r297) (withdrawn) | HIGH | Duplicate advisory: swift-nio-http2 vulnerable to denial of service via ALTSVC or ORIGIN frames | introduced 1.0.0, fixed 1.19.2 | 1.19.2 | 2022-02-11 |
