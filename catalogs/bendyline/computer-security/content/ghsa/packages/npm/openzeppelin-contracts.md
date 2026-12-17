---
id: "ghsa-package-npm-openzeppelin-contracts"
title: "@openzeppelin/contracts"
aliases:
  - "npm/@openzeppelin/contracts"
  - "@openzeppelin/contracts (npm)"
  - "pkg:npm/@openzeppelin/contracts"
ghsaPackage:
  ecosystem: "npm"
  name: "@openzeppelin/contracts"
  advisories: 23
  moderate: 13
  high: 6
  low: 1
  critical: 3
  latest: "2025-07-17"
---

# @openzeppelin/contracts

Security advisories reviewed by GitHub for the npm package @openzeppelin/contracts: 23 advisories (3 critical, 6 high, 13 moderate, 1 low), most recently published 2025-07-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40openzeppelin%2Fcontracts>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9rcw-c2f9-2j55](https://github.com/advisories/GHSA-9rcw-c2f9-2j55) (CVE-2025-54070) | MODERATE | OpenZeppelin Contracts Bytes's lastIndexOf function with position argument performs out-of-bound memory access on empty buffers | introduced 5.2.0, fixed 5.4.0 | 5.4.0 | 2025-07-17 |
| [GHSA-9vx6-7xxf-x967](https://github.com/advisories/GHSA-9vx6-7xxf-x967) (CVE-2024-27094) | MODERATE | OpenZeppelin Contracts base64 encoding may read from potentially dirty memory | introduced 4.5.0, fixed 4.9.6 | 4.9.6 | 2024-02-29 |
| [GHSA-9vx6-7xxf-x967](https://github.com/advisories/GHSA-9vx6-7xxf-x967) (CVE-2024-27094) | MODERATE | OpenZeppelin Contracts base64 encoding may read from potentially dirty memory | introduced 5.0.0-rc.0, fixed 5.0.2 | 5.0.2 | 2024-02-29 |
| [GHSA-699g-q6qh-q4v8](https://github.com/advisories/GHSA-699g-q6qh-q4v8) (CVE-2023-49798) | MODERATE | OpenZeppelin Contracts and Contracts Upgradeable duplicated execution of subcalls in v4.9.4 | introduced 4.9.4, fixed 4.9.5; versions 4.9.4 | 4.9.5 | 2023-12-12 |
| [GHSA-g4vp-m682-qqmp](https://github.com/advisories/GHSA-g4vp-m682-qqmp) (CVE-2023-40014) | MODERATE | OpenZeppelin Contracts vulnerable to Improper Escaping of Output | introduced 4.0.0, fixed 4.9.3 | 4.9.3 | 2023-08-11 |
| [GHSA-wprv-93r4-jj2p](https://github.com/advisories/GHSA-wprv-93r4-jj2p) (CVE-2023-34459) | MODERATE | OpenZeppelin Contracts using MerkleProof multiproofs may allow proving arbitrary leaves for specific trees | introduced 4.7.0, fixed 4.9.2 | 4.9.2 | 2023-06-19 |
| [GHSA-5h3x-9wvq-w4m2](https://github.com/advisories/GHSA-5h3x-9wvq-w4m2) (CVE-2023-34234) | MODERATE | OpenZeppelin Contracts's governor proposal creation may be blocked by frontrunning | introduced 4.3.0, fixed 4.9.1 | 4.9.1 | 2023-06-08 |
| [GHSA-93hq-5wgc-jc82](https://github.com/advisories/GHSA-93hq-5wgc-jc82) (CVE-2023-30542) | HIGH | GovernorCompatibilityBravo may trim proposal calldata | introduced 4.3.0, fixed 4.8.3 | 4.8.3 | 2023-04-20 |
| [GHSA-mx2q-35m2-x2rh](https://github.com/advisories/GHSA-mx2q-35m2-x2rh) (CVE-2023-30541) | MODERATE | OpenZeppelin Contracts TransparentUpgradeableProxy clashing selector calls may not be delegated | introduced 3.2.0, fixed 4.8.3 | 4.8.3 | 2023-04-17 |
| [GHSA-878m-3g6q-594q](https://github.com/advisories/GHSA-878m-3g6q-594q) (CVE-2023-26488) | MODERATE | OpenZeppelin Contracts contains Incorrect Calculation | introduced 4.8.0, fixed 4.8.2 | 4.8.2 | 2023-03-03 |
| [GHSA-4h98-2769-gh6h](https://github.com/advisories/GHSA-4h98-2769-gh6h) (CVE-2022-35961) | HIGH | OpenZeppelin Contracts vulnerable to ECDSA signature malleability | introduced 4.1.0, fixed 4.7.3 | 4.7.3 | 2022-08-18 |
| [GHSA-xrc4-737v-9q75](https://github.com/advisories/GHSA-xrc4-737v-9q75) (CVE-2022-31198) | HIGH | OpenZeppelin Contracts's GovernorVotesQuorumFraction updates to quorum may affect past defeated proposals | introduced 4.3.0, fixed 4.7.2 | 4.7.2 | 2022-08-18 |
| [GHSA-9j3m-g383-29qr](https://github.com/advisories/GHSA-9j3m-g383-29qr) (CVE-2022-35916) | MODERATE | OpenZeppelin Contracts's Cross chain utilities for Arbitrum L2 see EOA calls as cross chain calls | introduced 4.6.0, fixed 4.7.2 | 4.7.2 | 2022-08-14 |
| [GHSA-7grf-83vw-6f5x](https://github.com/advisories/GHSA-7grf-83vw-6f5x) (CVE-2022-35915) | MODERATE | OpenZeppelin Contracts ERC165Checker unbounded gas consumption | introduced 2.0.0, fixed 4.7.2 | 4.7.2 | 2022-08-14 |
| [GHSA-4g63-c64m-25w9](https://github.com/advisories/GHSA-4g63-c64m-25w9) (CVE-2022-31172) | HIGH | OpenZeppelin Contracts's SignatureChecker may revert on invalid EIP-1271 signers | introduced 4.1.0, fixed 4.7.1 | 4.7.1 | 2022-07-21 |
| [GHSA-qh9x-gcfh-pcrw](https://github.com/advisories/GHSA-qh9x-gcfh-pcrw) (CVE-2022-31170) | HIGH | OpenZeppelin Contracts's ERC165Checker may revert instead of returning false | introduced 4.0.0, fixed 4.7.1 | 4.7.1 | 2022-07-21 |
| [GHSA-88g8-f5mf-f5rj](https://github.com/advisories/GHSA-88g8-f5mf-f5rj) (CVE-2021-46320) | HIGH | Improper Initialization in OpenZeppelin | introduced 0, fixed 4.4.1 | 4.4.1 | 2022-02-05 |
| [GHSA-m6w8-fq7v-ph4m](https://github.com/advisories/GHSA-m6w8-fq7v-ph4m) | MODERATE | GovernorCompatibilityBravo incorrect ABI encoding may lead to unexpected behavior | introduced 4.3.0, fixed 4.4.2 | 4.4.2 | 2022-01-13 |
| [GHSA-9c22-pwxw-p6hx](https://github.com/advisories/GHSA-9c22-pwxw-p6hx) (CVE-2022-39384) | MODERATE | OpenZeppelin Contracts initializer reentrancy may lead to double initialization | introduced 3.2.0, fixed 4.4.1 | 4.4.1 | 2021-12-14 |
| [GHSA-wmpv-c2jp-j2xg](https://github.com/advisories/GHSA-wmpv-c2jp-j2xg) | LOW | ERC1155Supply vulnerability in OpenZeppelin Contracts | introduced 4.2.0, fixed 4.3.3 | 4.3.3 | 2021-11-15 |
| [GHSA-5vp3-v4hc-gx76](https://github.com/advisories/GHSA-5vp3-v4hc-gx76) (CVE-2021-41264) | CRITICAL | UUPSUpgradeable vulnerability in @openzeppelin/contracts | introduced 4.1.0, fixed 4.3.2 | 4.3.2 | 2021-09-15 |
| [GHSA-fg47-3c2x-m2wr](https://github.com/advisories/GHSA-fg47-3c2x-m2wr) (CVE-2021-39167) | CRITICAL | TimelockController vulnerability in OpenZeppelin Contracts | introduced 4.0.0, fixed 4.3.1 | 4.3.1 | 2021-08-30 |
| [GHSA-fg47-3c2x-m2wr](https://github.com/advisories/GHSA-fg47-3c2x-m2wr) (CVE-2021-39167) | CRITICAL | TimelockController vulnerability in OpenZeppelin Contracts | introduced 3.3.0, fixed 3.4.2 | 3.4.2 | 2021-08-30 |
