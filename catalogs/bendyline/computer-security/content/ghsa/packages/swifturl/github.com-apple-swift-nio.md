---
id: "ghsa-package-swifturl-github.com-apple-swift-nio"
title: "github.com/apple/swift-nio"
aliases:
  - "SwiftURL/github.com/apple/swift-nio"
  - "github.com/apple/swift-nio (SwiftURL)"
  - "pkg:swift/github.com/apple/swift-nio"
  - "swift-nio"
ghsaPackage:
  ecosystem: "SwiftURL"
  name: "github.com/apple/swift-nio"
  advisories: 8
  high: 2
  moderate: 4
  critical: 2
  latest: "2026-06-12"
---

# github.com/apple/swift-nio

Security advisories reviewed by GitHub for the SwiftURL package github.com/apple/swift-nio: 8 advisories (2 critical, 2 high, 4 moderate), most recently published 2026-06-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=SwiftURL&q=github.com%2Fapple%2Fswift-nio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rj37-6j9x-74q6](https://github.com/advisories/GHSA-rj37-6j9x-74q6) (CVE-2026-28980) | HIGH | SwiftNIO NIOHTTP1: HTTPDecoder accepts unbounded HTTP/1 header blocks, enabling remote DoS | introduced 0, fixed 2.100.0 | 2.100.0 | 2026-06-12 |
| [GHSA-r3rc-9hpw-54v9](https://github.com/advisories/GHSA-r3rc-9hpw-54v9) (CVE-2026-43671) | HIGH | SwiftNIO: Out-of-bounds write via ByteBuffer index and length UInt32 overflow | introduced 1.0.0, fixed 2.100.0 | 2.100.0 | 2026-06-12 |
| [GHSA-cq87-8r7h-962v](https://github.com/advisories/GHSA-cq87-8r7h-962v) (CVE-2026-28970) | MODERATE | SwiftNIO: CRLF Injection in outbound HTTP request URI via NIOHTTPRequestHeadersValidator | introduced 2.0.0, fixed 2.100.0 | 2.100.0 | 2026-06-12 |
| [GHSA-7fj7-39wj-c64f](https://github.com/advisories/GHSA-7fj7-39wj-c64f) (CVE-2022-3215) | MODERATE | SwiftNIO vulnerable to Improper Neutralization of CRLF Sequences in HTTP Headers ('HTTP Response Splitting') | introduced 2.41.0, fixed 2.42.0 | 2.42.0 | 2023-06-07 |
| [GHSA-7fj7-39wj-c64f](https://github.com/advisories/GHSA-7fj7-39wj-c64f) (CVE-2022-3215) | MODERATE | SwiftNIO vulnerable to Improper Neutralization of CRLF Sequences in HTTP Headers ('HTTP Response Splitting') | introduced 2.39.0, fixed 2.39.1 | 2.39.1 | 2023-06-07 |
| [GHSA-7fj7-39wj-c64f](https://github.com/advisories/GHSA-7fj7-39wj-c64f) (CVE-2022-3215) | MODERATE | SwiftNIO vulnerable to Improper Neutralization of CRLF Sequences in HTTP Headers ('HTTP Response Splitting') | introduced 0, fixed 2.29.1 | 2.29.1 | 2023-06-07 |
| [GHSA-mgc4-wqv7-4pxm](https://github.com/advisories/GHSA-mgc4-wqv7-4pxm) | CRITICAL | SwiftNIO vulnerable to HTTP request smuggling using malformed Transfer-Encoding header | introduced 1.0.0, fixed 1.14.2 | 1.14.2 | 2023-05-18 |
| [GHSA-mgc4-wqv7-4pxm](https://github.com/advisories/GHSA-mgc4-wqv7-4pxm) | CRITICAL | SwiftNIO vulnerable to HTTP request smuggling using malformed Transfer-Encoding header | introduced 2.0.0, fixed 2.13.1 | 2.13.1 | 2023-05-18 |
