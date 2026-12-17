---
id: "ghsa-package-npm-ip-address"
title: "ip-address"
aliases:
  - "npm/ip-address"
  - "ip-address (npm)"
  - "pkg:npm/ip-address"
ghsaPackage:
  ecosystem: "npm"
  name: "ip-address"
  advisories: 10
  moderate: 9
  high: 1
  latest: "2026-10-22"
---

# ip-address

Security advisories reviewed by GitHub for the npm package ip-address: 10 advisories (1 high, 9 moderate), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=ip-address>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rxp7-6hxx-x8q5](https://github.com/advisories/GHSA-rxp7-6hxx-x8q5) (CVE-2026-111997) | MODERATE | ip-address: Address6 matches a zone identifier in quadratic time ahead of its length limit, allowing a single long string to stall the process | introduced 0, fixed 10.7.4 | 10.7.4 | 2026-10-22 |
| [GHSA-p3hm-x653-5rc6](https://github.com/advisories/GHSA-p3hm-x653-5rc6) (withdrawn) | MODERATE | Duplicate Advisory: ip-address: Address6 matches a zone identifier in quadratic time ahead of its length limit, allowing a single long string to stall the process | introduced 0, last_affected 10.7.3 |  | 2026-10-18 |
| [GHSA-j6r3-76f7-8jcv](https://github.com/advisories/GHSA-j6r3-76f7-8jcv) (CVE-2026-101912) | MODERATE | ip-address: isInSubnet() and isHostInSubnet() compare addresses of different families as if they shared an address space, allowing an allowlist check to admit an address outside its range | introduced 0, fixed 10.7.1 | 10.7.1 | 2026-09-29 |
| [GHSA-h3mg-xc3c-68pw](https://github.com/advisories/GHSA-h3mg-xc3c-68pw) (CVE-2026-101911) | MODERATE | ip-address: Address6 builds a parse diagnostic proportional to the input with no length bound, allowing a single long string to stall or crash the process | introduced 0, fixed 10.7.1 | 10.7.1 | 2026-09-29 |
| [GHSA-rpw4-54j3-4h4q](https://github.com/advisories/GHSA-rpw4-54j3-4h4q) (CVE-2026-101913) | MODERATE | ip-address: Address6.isLinkLocal() recognizes fe80::/64 rather than fe80::/10, allowing SSRF and trust-boundary bypass to on-link hosts | introduced 0, fixed 10.5.1 | 10.5.1 | 2026-09-28 |
| [GHSA-2vr4-cq9g-pvrc](https://github.com/advisories/GHSA-2vr4-cq9g-pvrc) (CVE-2026-101910) | MODERATE | ip-address: no classifier recognizes the NAT64 local-use range 64\:ff9b:1::/48, allowing SSRF and trust-boundary bypass | introduced 10.2.0, fixed 10.5.1 | 10.5.1 | 2026-09-28 |
| [GHSA-mwp4-54f8-5fhr](https://github.com/advisories/GHSA-mwp4-54f8-5fhr) (CVE-2026-69192) | HIGH | ip-address: Address4 decodes leading-zero octets as decimal while resolvers decode them as octal, allowing SSRF and trust-boundary bypass | introduced 0, fixed 10.3.1 | 10.3.1 | 2026-08-03 |
| [GHSA-4xrf-jv44-h6hh](https://github.com/advisories/GHSA-4xrf-jv44-h6hh) (CVE-2026-69198) | MODERATE | ip-address: a CIDR suffix on the parsed address suppresses special-use classification and can bypass SSRF and trust-boundary checks | introduced 10.1.1, fixed 10.2.2 | 10.2.2 | 2026-08-03 |
| [GHSA-22jq-vg5j-6vgg](https://github.com/advisories/GHSA-22jq-vg5j-6vgg) (CVE-2026-54272) | MODERATE | ip-address: misclassification of IPv4-mapped/NAT64 IPv6 addresses can bypass SSRF and trust-boundary checks | introduced 10.1.1, fixed 10.2.1 | 10.2.1 | 2026-08-03 |
| [GHSA-v2v4-37r5-5v8g](https://github.com/advisories/GHSA-v2v4-37r5-5v8g) (CVE-2026-42338) | MODERATE | ip-address has XSS in Address6 HTML-emitting methods | introduced 0, fixed 10.1.1 | 10.1.1 | 2026-05-05 |
