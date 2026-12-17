---
id: "ghsa-package-crates-io-quiche"
title: "quiche"
aliases:
  - "crates.io/quiche"
  - "quiche (crates.io)"
  - "pkg:cargo/quiche"
ghsaPackage:
  ecosystem: "crates.io"
  name: "quiche"
  advisories: 7
  moderate: 4
  high: 1
  low: 2
  latest: "2026-06-19"
---

# quiche

Security advisories reviewed by GitHub for the crates.io package quiche: 7 advisories (1 high, 4 moderate, 2 low), most recently published 2026-06-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=quiche>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mh64-ph39-mrc9](https://github.com/advisories/GHSA-mh64-ph39-mrc9) (CVE-2026-11941) | MODERATE | Cloudflare Quiche: Use-after-free in connection ID iterator FFI functions | introduced 0.20.0, fixed 0.29.2 | 0.29.2 | 2026-06-19 |
| [GHSA-m3hh-f9gh-74c2](https://github.com/advisories/GHSA-m3hh-f9gh-74c2) (CVE-2025-7054) | HIGH | quiche connection ID retirement can trigger an infinite loop | introduced 0.15.0, fixed 0.24.5 | 0.24.5 | 2025-08-07 |
| [GHSA-78wx-jg4j-5j6g](https://github.com/advisories/GHSA-78wx-jg4j-5j6g) (CVE-2024-1765) | MODERATE | quiche vulnerable to unlimited resource allocation by QUIC CRYPTO frames flooding | introduced 0, fixed 0.19.2 | 0.19.2 | 2024-03-13 |
| [GHSA-78wx-jg4j-5j6g](https://github.com/advisories/GHSA-78wx-jg4j-5j6g) (CVE-2024-1765) | MODERATE | quiche vulnerable to unlimited resource allocation by QUIC CRYPTO frames flooding | introduced 0.20.0, fixed 0.20.1 | 0.20.1 | 2024-03-13 |
| [GHSA-xhg9-xwch-vr7x](https://github.com/advisories/GHSA-xhg9-xwch-vr7x) (CVE-2024-1410) | LOW | quiche vulnerable to unbounded storage of information related to connection ID retirement | introduced 0, fixed 0.19.2 | 0.19.2 | 2024-03-13 |
| [GHSA-xhg9-xwch-vr7x](https://github.com/advisories/GHSA-xhg9-xwch-vr7x) (CVE-2024-1410) | LOW | quiche vulnerable to unbounded storage of information related to connection ID retirement | introduced 0.20.0, fixed 0.20.1 | 0.20.1 | 2024-03-13 |
| [GHSA-w3vp-jw9m-f9pm](https://github.com/advisories/GHSA-w3vp-jw9m-f9pm) (CVE-2023-6193) | MODERATE | Unbounded queuing of path validation messages in cloudflare-quiche | introduced 0.15.0, fixed 0.19.1 | 0.19.1 | 2023-12-13 |
