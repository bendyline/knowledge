---
id: "ghsa-package-crates-io-nimiq-primitives"
title: "nimiq-primitives"
aliases:
  - "crates.io/nimiq-primitives"
  - "nimiq-primitives (crates.io)"
  - "pkg:cargo/nimiq-primitives"
ghsaPackage:
  ecosystem: "crates.io"
  name: "nimiq-primitives"
  advisories: 5
  low: 2
  high: 2
  moderate: 1
  latest: "2026-07-16"
---

# nimiq-primitives

Security advisories reviewed by GitHub for the crates.io package nimiq-primitives: 5 advisories (2 high, 1 moderate, 2 low), most recently published 2026-07-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=nimiq-primitives>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5rg2-xv9j-gv5p](https://github.com/advisories/GHSA-5rg2-xv9j-gv5p) (CVE-2026-54542) | LOW | nimiq-primitives: Out-of-bounds panic in KeyNibbles:\:Add from oversized child suffix in a deserialized proof | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-07-16 |
| [GHSA-46wq-28cx-mhw4](https://github.com/advisories/GHSA-46wq-28cx-mhw4) (CVE-2026-54541) | LOW | nimiq-primitives: Panic in TrieProof:\:verify via child_index unwrap on equal-length keys | introduced 0, fixed 1.6.0 | 1.6.0 | 2026-07-16 |
| [GHSA-mw3q-r9wh-h2ff](https://github.com/advisories/GHSA-mw3q-r9wh-h2ff) (CVE-2026-46545) | HIGH | nimiq-primitives: Panic DoS in trie chunk processing via ROOT-keyed item | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-05-21 |
| [GHSA-799f-29jm-gr6c](https://github.com/advisories/GHSA-799f-29jm-gr6c) (CVE-2026-46539) | MODERATE | nimiq-primitives: BlockInclusionProof interlink issue when hops are empty | introduced 0, last_affected 0.2.0 |  | 2026-05-21 |
| [GHSA-7c4j-2m43-2mgh](https://github.com/advisories/GHSA-7c4j-2m43-2mgh) (CVE-2026-34065) | HIGH | nimiq-primitives: Node crash due to missing interlink validation in election macro block proposals | introduced 0, last_affected 0.2.0 |  | 2026-04-22 |
