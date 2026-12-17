---
id: "ghsa-package-swifturl-github.com-vapor-vapor"
title: "github.com/vapor/vapor"
aliases:
  - "SwiftURL/github.com/vapor/vapor"
  - "github.com/vapor/vapor (SwiftURL)"
  - "pkg:swift/github.com/vapor/vapor"
  - "vapor"
ghsaPackage:
  ecosystem: "SwiftURL"
  name: "github.com/vapor/vapor"
  advisories: 7
  moderate: 5
  high: 2
  latest: "2024-01-03"
---

# github.com/vapor/vapor

Security advisories reviewed by GitHub for the SwiftURL package github.com/vapor/vapor: 7 advisories (2 high, 5 moderate), most recently published 2024-01-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=SwiftURL&q=github.com%2Fvapor%2Fvapor>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r6r4-5pr8-gjcp](https://github.com/advisories/GHSA-r6r4-5pr8-gjcp) (CVE-2024-21631) | MODERATE | Vapor contains an integer overflow in URI leading to potential host spoofing | introduced 0, fixed 4.90.0 | 4.90.0 | 2024-01-03 |
| [GHSA-3mwq-h3g6-ffhm](https://github.com/advisories/GHSA-3mwq-h3g6-ffhm) (CVE-2023-44386) | MODERATE | Vapor's incorrect request error handling triggers server crash | introduced 4.83.2, fixed 4.84.2 | 4.84.2 | 2023-10-05 |
| [GHSA-pqwh-c2f3-vxmq](https://github.com/advisories/GHSA-pqwh-c2f3-vxmq) (CVE-2021-32742) | MODERATE | Untrusted data fed into \`Data.init(base32Encoded:)\` can result in exposing server memory and/or crash | introduced 0, fixed 4.47.2 | 4.47.2 | 2023-06-09 |
| [GHSA-gcj9-jj38-hwmc](https://github.com/advisories/GHSA-gcj9-jj38-hwmc) (CVE-2021-21328) | MODERATE | Vapor's Metrics integration could cause a system drain | introduced 0, fixed 4.40.1 | 4.40.1 | 2023-06-09 |
| [GHSA-vcvg-xgr8-p5gq](https://github.com/advisories/GHSA-vcvg-xgr8-p5gq) (CVE-2020-15230) | MODERATE | Arbitrary file read using percent-encoded relative paths in FileMiddleware | introduced 4.0.0-rc.2.5, fixed 4.29.4 | 4.29.4 | 2023-06-09 |
| [GHSA-vj2m-9f5j-mpr5](https://github.com/advisories/GHSA-vj2m-9f5j-mpr5) (CVE-2022-31005) | HIGH | Vapor vulnerable to denial of service in HTTP Range Request of FileMiddleware | introduced 0, fixed 4.60.3 | 4.60.3 | 2023-06-07 |
| [GHSA-qvxg-wjxc-r4gg](https://github.com/advisories/GHSA-qvxg-wjxc-r4gg) (CVE-2022-31019) | HIGH | Vapor vulnerable to denial of service in URLEncodedFormDecoder | introduced 0, fixed 4.61.1 | 4.61.1 | 2023-06-07 |
