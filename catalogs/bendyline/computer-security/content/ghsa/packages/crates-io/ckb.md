---
id: "ghsa-package-crates-io-ckb"
title: "ckb"
aliases:
  - "crates.io/ckb"
  - "ckb (crates.io)"
  - "pkg:cargo/ckb"
ghsaPackage:
  ecosystem: "crates.io"
  name: "ckb"
  advisories: 27
  moderate: 9
  critical: 5
  high: 10
  low: 3
  latest: "2024-02-03"
---

# ckb

Security advisories reviewed by GitHub for the crates.io package ckb: 27 advisories (5 critical, 10 high, 9 moderate, 3 low), most recently published 2024-02-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=ckb>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-29c2-65rj-h343](https://github.com/advisories/GHSA-29c2-65rj-h343) | MODERATE | Nervos CKB Permit load cell data from memory | introduced 0.39.0-rc1, fixed 0.39.0 | 0.39.0 | 2024-02-03 |
| [GHSA-29c2-65rj-h343](https://github.com/advisories/GHSA-29c2-65rj-h343) | MODERATE | Nervos CKB Permit load cell data from memory | introduced 0.35.0-rc1, fixed 0.35.2 | 0.35.2 | 2024-02-03 |
| [GHSA-29c2-65rj-h343](https://github.com/advisories/GHSA-29c2-65rj-h343) | MODERATE | Nervos CKB Permit load cell data from memory | introduced 0.36.0-rc1, fixed 0.36.1 | 0.36.1 | 2024-02-03 |
| [GHSA-29c2-65rj-h343](https://github.com/advisories/GHSA-29c2-65rj-h343) | MODERATE | Nervos CKB Permit load cell data from memory | introduced 0.37.0-rc1, fixed 0.37.1 | 0.37.1 | 2024-02-03 |
| [GHSA-29c2-65rj-h343](https://github.com/advisories/GHSA-29c2-65rj-h343) | MODERATE | Nervos CKB Permit load cell data from memory | introduced 0.38.0-rc1, fixed 0.38.2 | 0.38.2 | 2024-02-03 |
| [GHSA-h4c3-5275-vrmg](https://github.com/advisories/GHSA-h4c3-5275-vrmg) | MODERATE | Nervos CKB Pool does not remove the conflicting transactions from the statistics | introduced 0, fixed 0.39.2 | 0.39.2 | 2024-02-03 |
| [GHSA-q73f-w3h7-7wcc](https://github.com/advisories/GHSA-q73f-w3h7-7wcc) | CRITICAL | Nervos CKB Transaction which calls syscall load_cell_data_hash has nondeterministic result | introduced 0, fixed 0.34.2 | 0.34.2 | 2024-02-03 |
| [GHSA-3gjh-29fv-8hr6](https://github.com/advisories/GHSA-3gjh-29fv-8hr6) | HIGH | Nervos CKB Snappy decompress length can be very large and causes out of memory error | introduced 0, fixed 0.34.2 | 0.34.2 | 2024-02-03 |
| [GHSA-wjxc-pjx9-4wvm](https://github.com/advisories/GHSA-wjxc-pjx9-4wvm) | HIGH | Nervos CKB Panic on malformed input | introduced 0, fixed 0.34.2 | 0.34.2 | 2024-02-03 |
| [GHSA-hjqq-29pw-96wj](https://github.com/advisories/GHSA-hjqq-29pw-96wj) | HIGH | Nervos CKB node panics when processing a block which parent timestamp is too new | introduced 0.33.0, fixed 0.33.2 | 0.33.2 | 2024-02-02 |
| [GHSA-hjqq-29pw-96wj](https://github.com/advisories/GHSA-hjqq-29pw-96wj) | HIGH | Nervos CKB node panics when processing a block which parent timestamp is too new | introduced 0.34.0, fixed 0.34.1 | 0.34.1 | 2024-02-02 |
| [GHSA-r9rv-9mh8-pxf4](https://github.com/advisories/GHSA-r9rv-9mh8-pxf4) | MODERATE | Nervos CKB BlockTimeTooNew should not be considered as invalid block | introduced 0, fixed 0.33.1 | 0.33.1 | 2024-02-02 |
| [GHSA-pr39-8257-fxc2](https://github.com/advisories/GHSA-pr39-8257-fxc2) | LOW | Nervos CKB DoS: Process exists when p2p discovery protocol receives unsupported peer IP | introduced 0, fixed 0.34.0 | 0.34.0 | 2024-02-02 |
| [GHSA-84x2-2qv6-qg56](https://github.com/advisories/GHSA-84x2-2qv6-qg56) | CRITICAL | Nervos CKB P2P DoS Attacks | introduced 0, fixed 0.34.0 | 0.34.0 | 2024-02-02 |
| [GHSA-q669-2vfg-cxcg](https://github.com/advisories/GHSA-q669-2vfg-cxcg) | MODERATE | Nervos CKB Unaligned Pointer Dereference | introduced 0, fixed 0.31.1 | 0.31.1 | 2024-02-02 |
| [GHSA-p2gm-ffr3-w2xw](https://github.com/advisories/GHSA-p2gm-ffr3-w2xw) | LOW | Nervos CKB vulnerable to low-resource flood DDoS attacks through network message | introduced 0, fixed 0.101.4 | 0.101.4 | 2023-02-08 |
| [GHSA-fjj4-2q73-jvgc](https://github.com/advisories/GHSA-fjj4-2q73-jvgc) | LOW | Nervos CKB calculation of program load cycles may be missed when executing in resume mode | introduced 0.100.0 |  | 2023-02-08 |
| [GHSA-mcmr-49x3-4jqm](https://github.com/advisories/GHSA-mcmr-49x3-4jqm) | HIGH | ckb type_id script resume may randomly fail | introduced 0.100.0, fixed 0.102.0 | 0.102.0 | 2022-11-02 |
| [GHSA-7fw6-6mfj-g3q2](https://github.com/advisories/GHSA-7fw6-6mfj-g3q2) | CRITICAL | ckb: Transaction header_deps validation issue (network forking) | introduced 0, fixed 0.101.1 | 0.101.1 | 2022-11-02 |
| [GHSA-9mfc-chwf-7whf](https://github.com/advisories/GHSA-9mfc-chwf-7whf) | MODERATE | ckb: Large dep group requires a lot of resources to process but the cost to commit the transaction is very low. | introduced 0, fixed 0.43.3 | 0.43.3 | 2022-11-02 |
| [GHSA-j35p-q24r-5367](https://github.com/advisories/GHSA-j35p-q24r-5367) | HIGH | Dep Group Remote Memory Exhaustion (Denial of Service) in ckb | introduced 0, fixed 0.43.1 | 0.43.1 | 2022-04-22 |
| [GHSA-8gjm-h3xj-mp6w](https://github.com/advisories/GHSA-8gjm-h3xj-mp6w) (CVE-2021-45698) | CRITICAL | RPC call failure in ckb | introduced 0, fixed 0.40.0 | 0.40.0 | 2022-01-06 |
| [GHSA-cw98-cx2m-9qqg](https://github.com/advisories/GHSA-cw98-cx2m-9qqg) (CVE-2021-45700) | HIGH | Denial of Service in ckb | introduced 0, fixed 0.40.0 | 0.40.0 | 2022-01-06 |
| [GHSA-2969-8hh9-57jc](https://github.com/advisories/GHSA-2969-8hh9-57jc) (CVE-2021-45699) | HIGH | Allocation of Resources Without Limits or Throttling in ckb | introduced 0, fixed 0.40.0 | 0.40.0 | 2022-01-06 |
| [GHSA-48vq-8jqv-gm6f](https://github.com/advisories/GHSA-48vq-8jqv-gm6f) | HIGH | Remote memory exhaustion in ckb | introduced 0, fixed 0.40.0 | 0.40.0 | 2021-08-25 |
| [GHSA-v666-6w97-pcwm](https://github.com/advisories/GHSA-v666-6w97-pcwm) | HIGH | Miner fails to get block template when a cell used as a cell dep has been destroyed. | introduced 0, fixed 0.40.0 | 0.40.0 | 2021-08-25 |
| [GHSA-45p7-c959-rgcm](https://github.com/advisories/GHSA-45p7-c959-rgcm) | CRITICAL | Process crashes when the cell used as DepGroup is not alive | introduced 0, fixed 0.40.0 | 0.40.0 | 2021-08-25 |
