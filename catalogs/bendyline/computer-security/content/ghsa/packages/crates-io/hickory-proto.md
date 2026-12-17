---
id: "ghsa-package-crates-io-hickory-proto"
title: "hickory-proto"
aliases:
  - "crates.io/hickory-proto"
  - "hickory-proto (crates.io)"
  - "pkg:cargo/hickory-proto"
ghsaPackage:
  ecosystem: "crates.io"
  name: "hickory-proto"
  advisories: 5
  moderate: 4
  high: 1
  latest: "2026-05-07"
---

# hickory-proto

Security advisories reviewed by GitHub for the crates.io package hickory-proto: 5 advisories (1 high, 4 moderate), most recently published 2026-05-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=hickory-proto>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q2qq-hmj6-3wpp](https://github.com/advisories/GHSA-q2qq-hmj6-3wpp) | MODERATE | hickory-proto vulnerable to CPU exhaustion during message encoding due to O(n²) name compression | introduced 0.3.1, fixed 0.26.1 | 0.26.1 | 2026-05-07 |
| [GHSA-3v94-mw7p-v465](https://github.com/advisories/GHSA-3v94-mw7p-v465) | HIGH | hickory-proto: NSEC3 closest-encloser proof validation enters unbounded loop on cross-zone responses | introduced 0.25.0-alpha.3, last_affected 0.25.2 |  | 2026-05-07 |
| [GHSA-v7pc-74h8-xq2h](https://github.com/advisories/GHSA-v7pc-74h8-xq2h) | MODERATE | Hickory DNS failure to verify self-signed RRSIG for DNSKEYs | introduced 0.8.0, fixed 0.24.3 | 0.24.3 | 2025-02-10 |
| [GHSA-v7pc-74h8-xq2h](https://github.com/advisories/GHSA-v7pc-74h8-xq2h) | MODERATE | Hickory DNS failure to verify self-signed RRSIG for DNSKEYs | introduced 0.25.0-alpha.1, fixed 0.25.0-alpha.5 | 0.25.0-alpha.5 | 2025-02-10 |
| [GHSA-37wc-h8xc-5hc4](https://github.com/advisories/GHSA-37wc-h8xc-5hc4) (CVE-2025-25188) | MODERATE | Hickory DNS's DNSSEC validation may accept broken authentication chains | introduced 0.8.0, fixed 0.24.3 | 0.24.3 | 2025-02-10 |
