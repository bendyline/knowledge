---
id: "ghsa-package-crates-io-hickory-resolver"
title: "hickory-resolver"
aliases:
  - "crates.io/hickory-resolver"
  - "hickory-resolver (crates.io)"
  - "pkg:cargo/hickory-resolver"
ghsaPackage:
  ecosystem: "crates.io"
  name: "hickory-resolver"
  advisories: 3
  moderate: 1
  high: 2
  latest: "2026-10-05"
---

# hickory-resolver

Security advisories reviewed by GitHub for the crates.io package hickory-resolver: 3 advisories (2 high, 1 moderate), most recently published 2026-10-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=hickory-resolver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6f2x-v7q7-m7m5](https://github.com/advisories/GHSA-6f2x-v7q7-m7m5) | MODERATE | hickory-resolver follows irrelevant CNAME records | introduced 0.25.0, fixed 0.26.2 | 0.26.2 | 2026-10-05 |
| [GHSA-6w6g-hm98-mhgm](../../2026/10/GHSA-6w6g-hm98-mhgm.md) | HIGH | hickory-resolver: Unbounded TC-retry loop in \`NameServerPool:\:try_send\` (resource-exhaustion DoS) | introduced 0.26.0-beta.1, fixed 0.26.2 | 0.26.2 | 2026-10-05 |
| [GHSA-5j98-2g5x-46v6](../../2026/10/GHSA-5j98-2g5x-46v6.md) | HIGH | hickory-resolver: Resolver:\:lookup() and Resolver:\:lookup_ip() APIs obscure DNSSEC validation failures | introduced 0, fixed 0.26.2 | 0.26.2 | 2026-10-05 |
