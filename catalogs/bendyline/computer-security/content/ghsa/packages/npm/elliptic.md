---
id: "ghsa-package-npm-elliptic"
title: "elliptic"
aliases:
  - "npm/elliptic"
  - "elliptic (npm)"
  - "pkg:npm/elliptic"
ghsaPackage:
  ecosystem: "npm"
  name: "elliptic"
  advisories: 9
  low: 6
  critical: 1
  moderate: 1
  high: 1
  latest: "2026-01-08"
---

# elliptic

Security advisories reviewed by GitHub for the npm package elliptic: 9 advisories (1 critical, 1 high, 1 moderate, 6 low), most recently published 2026-01-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=elliptic>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-848j-6mx2-7j84](https://github.com/advisories/GHSA-848j-6mx2-7j84) (CVE-2025-14505) | LOW | Elliptic Uses a Cryptographic Primitive with a Risky Implementation | introduced 0, last_affected 6.6.1 |  | 2026-01-08 |
| [GHSA-vjh7-7g9h-fjfh](https://github.com/advisories/GHSA-vjh7-7g9h-fjfh) | CRITICAL | Elliptic's private key extraction in ECDSA upon signing a malformed input (e.g. a string) | introduced 0, fixed 6.6.1 | 6.6.1 | 2025-02-12 |
| [GHSA-fc9h-whq2-v747](https://github.com/advisories/GHSA-fc9h-whq2-v747) (CVE-2024-48948) | LOW | Valid ECDSA signatures erroneously rejected in Elliptic | introduced 0, fixed 6.6.0 | 6.6.0 | 2024-10-15 |
| [GHSA-434g-2637-qmqr](https://github.com/advisories/GHSA-434g-2637-qmqr) (CVE-2024-48949) | LOW | Elliptic's verify function omits uniqueness validation | introduced 0, fixed 6.5.6 | 6.5.6 | 2024-10-10 |
| [GHSA-49q7-c7j4-3p7m](https://github.com/advisories/GHSA-49q7-c7j4-3p7m) (CVE-2024-42461) | LOW | Elliptic allows BER-encoded signatures | introduced 5.2.1, fixed 6.5.7 | 6.5.7 | 2024-08-02 |
| [GHSA-977x-g7h5-7qgw](https://github.com/advisories/GHSA-977x-g7h5-7qgw) (CVE-2024-42460) | LOW | Elliptic's ECDSA missing check for whether leading bit of r and s is zero | introduced 2.0.0, fixed 6.5.7 | 6.5.7 | 2024-08-02 |
| [GHSA-f7q4-pwc6-w24p](https://github.com/advisories/GHSA-f7q4-pwc6-w24p) (CVE-2024-42459) | LOW | Elliptic's EDDSA missing signature length check | introduced 4.0.0, fixed 6.5.7 | 6.5.7 | 2024-08-02 |
| [GHSA-r9p9-mrjm-926w](https://github.com/advisories/GHSA-r9p9-mrjm-926w) (CVE-2020-28498) | MODERATE | Elliptic Uses a Broken or Risky Cryptographic Algorithm | introduced 0, fixed 6.5.4 | 6.5.4 | 2021-03-08 |
| [GHSA-vh7m-p724-62c2](https://github.com/advisories/GHSA-vh7m-p724-62c2) (CVE-2020-13822) | HIGH | Signature Malleabillity in elliptic | introduced 0, fixed 6.5.3 | 6.5.3 | 2020-07-29 |
