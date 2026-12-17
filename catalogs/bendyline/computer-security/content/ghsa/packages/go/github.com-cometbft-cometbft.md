---
id: "ghsa-package-go-github.com-cometbft-cometbft"
title: "github.com/cometbft/cometbft"
aliases:
  - "Go/github.com/cometbft/cometbft"
  - "github.com/cometbft/cometbft (Go)"
  - "pkg:golang/github.com/cometbft/cometbft"
  - "cometbft"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cometbft/cometbft"
  advisories: 22
  high: 10
  moderate: 6
  low: 6
  latest: "2026-01-23"
---

# github.com/cometbft/cometbft

Security advisories reviewed by GitHub for the Go package github.com/cometbft/cometbft: 22 advisories (10 high, 6 moderate, 6 low), most recently published 2026-01-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcometbft%2Fcometbft>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c32p-wcqj-j677](https://github.com/advisories/GHSA-c32p-wcqj-j677) | HIGH | CometBFT has inconsistencies between how commit signatures are verified and how block time is derived | introduced 0.38.0-alpha.1, fixed 0.38.21 | 0.38.21 | 2026-01-23 |
| [GHSA-c32p-wcqj-j677](https://github.com/advisories/GHSA-c32p-wcqj-j677) | HIGH | CometBFT has inconsistencies between how commit signatures are verified and how block time is derived | introduced 0, fixed 0.37.18 | 0.37.18 | 2026-01-23 |
| [GHSA-hrhf-2vcr-ghch](https://github.com/advisories/GHSA-hrhf-2vcr-ghch) | HIGH | CometBFT's invalid BitArray handling can lead to network halt | introduced 0, fixed 0.37.16 | 0.37.16 | 2025-10-14 |
| [GHSA-hrhf-2vcr-ghch](https://github.com/advisories/GHSA-hrhf-2vcr-ghch) | HIGH | CometBFT's invalid BitArray handling can lead to network halt | introduced 0.38.0-alpha.1, fixed 0.38.19 | 0.38.19 | 2025-10-14 |
| [GHSA-r3r4-g7hq-pq4f](https://github.com/advisories/GHSA-r3r4-g7hq-pq4f) | HIGH | CometBFT allows a malicious peer to stall the network by disseminating seemingly valid block parts | introduced 1.0.0-alpha.1, fixed 1.0.1 | 1.0.1 | 2025-02-03 |
| [GHSA-r3r4-g7hq-pq4f](https://github.com/advisories/GHSA-r3r4-g7hq-pq4f) | HIGH | CometBFT allows a malicious peer to stall the network by disseminating seemingly valid block parts | introduced 0, fixed 0.38.17 | 0.38.17 | 2025-02-03 |
| [GHSA-22qq-3xwm-r5x4](https://github.com/advisories/GHSA-22qq-3xwm-r5x4) (CVE-2025-24371) | MODERATE | CometBFT allows a malicious peer to make node stuck in blocksync | introduced 1.0.0-alpha.1, fixed 1.0.1 | 1.0.1 | 2025-02-03 |
| [GHSA-22qq-3xwm-r5x4](https://github.com/advisories/GHSA-22qq-3xwm-r5x4) (CVE-2025-24371) | MODERATE | CometBFT allows a malicious peer to make node stuck in blocksync | introduced 0, fixed 0.38.17 | 0.38.17 | 2025-02-03 |
| [GHSA-p7mv-53f2-4cwj](https://github.com/advisories/GHSA-p7mv-53f2-4cwj) | HIGH | CometBFT Vote Extensions: Panic when receiving a Pre-commit with an invalid data | introduced 0.38.0, fixed 0.38.15 | 0.38.15 | 2024-11-06 |
| [GHSA-g5xx-c4hv-9ccc](https://github.com/advisories/GHSA-g5xx-c4hv-9ccc) | LOW | CometBFT's state syncing validator from malicious node may lead to a chain split | introduced 0.37.0, fixed 0.37.11 | 0.37.11 | 2024-09-03 |
| [GHSA-g5xx-c4hv-9ccc](https://github.com/advisories/GHSA-g5xx-c4hv-9ccc) | LOW | CometBFT's state syncing validator from malicious node may lead to a chain split | introduced 0.38.0, fixed 0.38.12 | 0.38.12 | 2024-09-03 |
| [GHSA-hg58-rf2h-6rr7](https://github.com/advisories/GHSA-hg58-rf2h-6rr7) | MODERATE | CometBFT is unstability during blocksync when syncing from malicious peer | introduced 0.37.0, fixed 0.37.7 | 0.37.7 | 2024-06-28 |
| [GHSA-hg58-rf2h-6rr7](https://github.com/advisories/GHSA-hg58-rf2h-6rr7) | MODERATE | CometBFT is unstability during blocksync when syncing from malicious peer | introduced 0.38.0, fixed 0.38.8 | 0.38.8 | 2024-06-28 |
| [GHSA-555p-m4v6-cqxv](https://github.com/advisories/GHSA-555p-m4v6-cqxv) | LOW | ASA-2024-004: Default configuration param for Evidence may limit window of validity | introduced 0, last_affected 0.38.5 |  | 2024-02-28 |
| [GHSA-qr8r-m495-7hc4](https://github.com/advisories/GHSA-qr8r-m495-7hc4) | HIGH | Validation of \`VoteExtensionsEnableHeight\` can cause chain halt in Go package github.com/cometbft/cometbft | introduced 0.38.0, fixed 0.38.3 | 0.38.3 | 2024-01-19 |
| [GHSA-hq58-p9mv-338c](https://github.com/advisories/GHSA-hq58-p9mv-338c) | LOW | CometBFT's default for \`BlockParams.MaxBytes\` consensus parameter may increase block times and affect consensus participation | introduced 0.38.0, fixed 0.38.6 | 0.38.6 | 2023-09-29 |
| [GHSA-hq58-p9mv-338c](https://github.com/advisories/GHSA-hq58-p9mv-338c) | LOW | CometBFT's default for \`BlockParams.MaxBytes\` consensus parameter may increase block times and affect consensus participation | introduced 0.37.0, fixed 0.37.5 | 0.37.5 | 2023-09-29 |
| [GHSA-hq58-p9mv-338c](https://github.com/advisories/GHSA-hq58-p9mv-338c) | LOW | CometBFT's default for \`BlockParams.MaxBytes\` consensus parameter may increase block times and affect consensus participation | introduced 0, fixed 0.34.32 | 0.34.32 | 2023-09-29 |
| [GHSA-w24w-wp77-qffm](https://github.com/advisories/GHSA-w24w-wp77-qffm) (CVE-2023-34451) | HIGH | CometBFT may duplicate transactions in the mempool's data structures | introduced 0, fixed 0.34.29 | 0.34.29 | 2023-07-05 |
| [GHSA-w24w-wp77-qffm](https://github.com/advisories/GHSA-w24w-wp77-qffm) (CVE-2023-34451) | HIGH | CometBFT may duplicate transactions in the mempool's data structures | introduced 0.37.0, fixed 0.37.2 | 0.37.2 | 2023-07-05 |
| [GHSA-mvj3-qrqh-cjvr](https://github.com/advisories/GHSA-mvj3-qrqh-cjvr) (CVE-2023-34450) | MODERATE | CometBFT PeerState JSON serialization deadlock | introduced 0.34.28, fixed 0.34.29; versions 0.34.28 | 0.34.29 | 2023-07-05 |
| [GHSA-mvj3-qrqh-cjvr](https://github.com/advisories/GHSA-mvj3-qrqh-cjvr) (CVE-2023-34450) | MODERATE | CometBFT PeerState JSON serialization deadlock | introduced 0.37.1, fixed 0.37.2; versions 0.37.1 | 0.37.2 | 2023-07-05 |
