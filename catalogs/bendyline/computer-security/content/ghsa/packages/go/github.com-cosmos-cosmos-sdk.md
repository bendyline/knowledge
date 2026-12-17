---
id: "ghsa-package-go-github.com-cosmos-cosmos-sdk"
title: "github.com/cosmos/cosmos-sdk"
aliases:
  - "Go/github.com/cosmos/cosmos-sdk"
  - "github.com/cosmos/cosmos-sdk (Go)"
  - "pkg:golang/github.com/cosmos/cosmos-sdk"
  - "cosmos-sdk"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cosmos/cosmos-sdk"
  advisories: 23
  high: 9
  low: 4
  moderate: 10
  latest: "2025-07-08"
---

# github.com/cosmos/cosmos-sdk

Security advisories reviewed by GitHub for the Go package github.com/cosmos/cosmos-sdk: 23 advisories (9 high, 10 moderate, 4 low), most recently published 2025-07-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcosmos%2Fcosmos-sdk>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p22h-3m2v-cmgh](https://github.com/advisories/GHSA-p22h-3m2v-cmgh) | HIGH | Cosmos SDK's Integer Overflow vulnerability in its Validator Rewards pool can cause a chain halt | introduced 0, fixed 0.50.14 | 0.50.14 | 2025-07-08 |
| [GHSA-p22h-3m2v-cmgh](https://github.com/advisories/GHSA-p22h-3m2v-cmgh) | HIGH | Cosmos SDK's Integer Overflow vulnerability in its Validator Rewards pool can cause a chain halt | introduced 0.52.0-alpha.1, fixed 0.53.3 | 0.53.3 | 2025-07-08 |
| [GHSA-47ww-ff84-4jrg](https://github.com/advisories/GHSA-47ww-ff84-4jrg) | HIGH | Cosmos SDK: x/group can halt when erroring in EndBlocker | introduced 0.50.0-alpha.0, fixed 0.50.13 | 0.50.13 | 2025-03-12 |
| [GHSA-47ww-ff84-4jrg](https://github.com/advisories/GHSA-47ww-ff84-4jrg) | HIGH | Cosmos SDK: x/group can halt when erroring in EndBlocker | introduced 0, fixed 0.47.17 | 0.47.17 | 2025-03-12 |
| [GHSA-x5vx-95h7-rv4p](https://github.com/advisories/GHSA-x5vx-95h7-rv4p) | HIGH | Cosmos SDK: Groups module can halt chain when handling a malicious proposal | introduced 0, fixed 0.47.16-ics-lsm | 0.47.16-ics-lsm | 2025-02-20 |
| [GHSA-x5vx-95h7-rv4p](https://github.com/advisories/GHSA-x5vx-95h7-rv4p) | HIGH | Cosmos SDK: Groups module can halt chain when handling a malicious proposal | introduced 0.50.0-alpha.0, fixed 0.50.12 | 0.50.12 | 2025-02-20 |
| [GHSA-8wcc-m6j2-qxvm](https://github.com/advisories/GHSA-8wcc-m6j2-qxvm) | HIGH | ASA-2024-0012, ASA-2024-0013: CosmosSDK: Transaction decoding may result in a stack overflow or resource exhaustion | introduced 0.50.0-alpha.0, fixed 0.50.11 | 0.50.11 | 2024-12-16 |
| [GHSA-8wcc-m6j2-qxvm](https://github.com/advisories/GHSA-8wcc-m6j2-qxvm) | HIGH | ASA-2024-0012, ASA-2024-0013: CosmosSDK: Transaction decoding may result in a stack overflow or resource exhaustion | introduced 0, fixed 0.47.15 | 0.47.15 | 2024-12-16 |
| [GHSA-95rx-m9m5-m94v](https://github.com/advisories/GHSA-95rx-m9m5-m94v) | HIGH | ASA-2024-006: ValidateVoteExtensions helper function in Cosmos SDK may allow incorrect voting power assumptions | introduced 0.50.0, fixed 0.50.5 | 0.50.5 | 2024-03-12 |
| [GHSA-86h5-xcpx-cfqc](https://github.com/advisories/GHSA-86h5-xcpx-cfqc) | LOW | ASA-2024-005: Potential slashing evasion during re-delegation | introduced 0.50.0, fixed 0.50.5 | 0.50.5 | 2024-02-27 |
| [GHSA-86h5-xcpx-cfqc](https://github.com/advisories/GHSA-86h5-xcpx-cfqc) | LOW | ASA-2024-005: Potential slashing evasion during re-delegation | introduced 0, fixed 0.47.10 | 0.47.10 | 2024-02-27 |
| [GHSA-2557-x9mg-76w8](https://github.com/advisories/GHSA-2557-x9mg-76w8) | MODERATE | ASA-2024-002: Default \`PrepareProposalHandler\` may produce invalid proposals when used with default \`SenderNonceMempool\` | introduced 0.50.0, fixed 0.50.4 | 0.50.4 | 2024-02-21 |
| [GHSA-2557-x9mg-76w8](https://github.com/advisories/GHSA-2557-x9mg-76w8) | MODERATE | ASA-2024-002: Default \`PrepareProposalHandler\` may produce invalid proposals when used with default \`SenderNonceMempool\` | introduced 0, fixed 0.47.9 | 0.47.9 | 2024-02-21 |
| [GHSA-4j93-fm92-rp4m](https://github.com/advisories/GHSA-4j93-fm92-rp4m) | MODERATE | ASA-2024-003: Missing \`BlockedAddressed\` Validation in Vesting Module | introduced 0.50.0, fixed 0.50.4 | 0.50.4 | 2024-02-21 |
| [GHSA-4j93-fm92-rp4m](https://github.com/advisories/GHSA-4j93-fm92-rp4m) | MODERATE | ASA-2024-003: Missing \`BlockedAddressed\` Validation in Vesting Module | introduced 0, fixed 0.47.9 | 0.47.9 | 2024-02-21 |
| [GHSA-23px-mw2p-46qm](https://github.com/advisories/GHSA-23px-mw2p-46qm) | MODERATE | Cosmos-SDK Cosmovisor component may be vulnerable to denial of service | introduced 0, fixed 0.46 | 0.46 | 2023-09-06 |
| [GHSA-j2cr-jc39-wpx5](https://github.com/advisories/GHSA-j2cr-jc39-wpx5) | MODERATE | Barberry Security Advisory - regarding x/auth periodic vesting accounts | introduced 0.46.0, fixed 0.46.13 | 0.46.13 | 2023-07-07 |
| [GHSA-j2cr-jc39-wpx5](https://github.com/advisories/GHSA-j2cr-jc39-wpx5) | MODERATE | Barberry Security Advisory - regarding x/auth periodic vesting accounts | introduced 0.47.0, fixed 0.47.3 | 0.47.3 | 2023-07-07 |
| [GHSA-w5w5-2882-47pc](https://github.com/advisories/GHSA-w5w5-2882-47pc) | LOW | github.com/cosmos/cosmos-sdk's x/crisis does not charge ConstantFee | introduced 0, last_affected 0.50.0-alpha.1 |  | 2023-06-30 |
| [GHSA-w44m-8mv2-v78h](https://github.com/advisories/GHSA-w44m-8mv2-v78h) (withdrawn) | MODERATE | Duplicate Advisory: Cosmos "Barberry" vulnerability in github.com/cosmos/cosmos-sdk | introduced 0.46.0, fixed 0.46.13 | 0.46.13 | 2023-06-22 |
| [GHSA-w44m-8mv2-v78h](https://github.com/advisories/GHSA-w44m-8mv2-v78h) (withdrawn) | MODERATE | Duplicate Advisory: Cosmos "Barberry" vulnerability in github.com/cosmos/cosmos-sdk | introduced 0.47.0, fixed 0.47.3 | 0.47.3 | 2023-06-22 |
| [GHSA-qfc5-6r3j-jj22](https://github.com/advisories/GHSA-qfc5-6r3j-jj22) | LOW | Go package github.com/cosmos/cosmos-sdk module x/crisis does NOT cause chain halt | introduced 0, last_affected 0.47.2 |  | 2023-06-02 |
| [GHSA-2p6r-37p9-89p2](https://github.com/advisories/GHSA-2p6r-37p9-89p2) (CVE-2021-41135) | MODERATE | Authz Module Non-Determinism | introduced 0.43.0, fixed 0.44.2 | 0.44.2 | 2021-10-21 |
