---
id: "ghsa-package-go-github.com-ethereum-go-ethereum"
title: "github.com/ethereum/go-ethereum"
aliases:
  - "Go/github.com/ethereum/go-ethereum"
  - "github.com/ethereum/go-ethereum (Go)"
  - "pkg:golang/github.com/ethereum/go-ethereum"
  - "go-ethereum"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/ethereum/go-ethereum"
  advisories: 26
  moderate: 13
  high: 12
  critical: 1
  latest: "2026-02-18"
---

# github.com/ethereum/go-ethereum

Security advisories reviewed by GitHub for the Go package github.com/ethereum/go-ethereum: 26 advisories (1 critical, 12 high, 13 moderate), most recently published 2026-02-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fethereum%2Fgo-ethereum>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m6j8-rg6r-7mv8](https://github.com/advisories/GHSA-m6j8-rg6r-7mv8) (CVE-2026-26315) | MODERATE | Go Ethereum Improperly Validates the ECIES Public Key in RLPx Handshake | introduced 0, fixed 1.16.9 | 1.16.9 | 2026-02-18 |
| [GHSA-2gjw-fg97-vg3r](https://github.com/advisories/GHSA-2gjw-fg97-vg3r) (CVE-2026-26314) | HIGH | Go Ethereum affected by DoS via malicious p2p message | introduced 0, fixed 1.16.9 | 1.16.9 | 2026-02-18 |
| [GHSA-689v-6xwf-5jf3](https://github.com/advisories/GHSA-689v-6xwf-5jf3) (CVE-2026-26313) | MODERATE | Go Ethereum affected by DoS via malicious p2p message | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-02-18 |
| [GHSA-mq3p-rrmp-79jg](https://github.com/advisories/GHSA-mq3p-rrmp-79jg) (CVE-2026-22868) | HIGH | go-ethereum is vulnerable to high CPU usage leading to DoS via malicious p2p message | introduced 0, fixed 1.16.8 | 1.16.8 | 2026-01-13 |
| [GHSA-mr7q-c9w9-wh4h](https://github.com/advisories/GHSA-mr7q-c9w9-wh4h) (CVE-2026-22862) | HIGH | go-ethereum is vulnerable to DoS via malicious p2p message affecting a vulnerable node | introduced 0, fixed 1.16.8 | 1.16.8 | 2026-01-13 |
| [GHSA-q26p-9cq4-7fc2](https://github.com/advisories/GHSA-q26p-9cq4-7fc2) (CVE-2025-24883) | MODERATE | Go Ethereum vulnerable to DoS via malicious p2p message | introduced 1.14.0, fixed 1.14.13 | 1.14.13 | 2025-01-30 |
| [GHSA-4xc9-8hmq-j652](https://github.com/advisories/GHSA-4xc9-8hmq-j652) (CVE-2024-32972) | HIGH | go-ethereum vulnerable to DoS via malicious p2p message | introduced 0, fixed 1.13.15 | 1.13.15 | 2024-05-06 |
| [GHSA-v9jh-j8px-98vq](https://github.com/advisories/GHSA-v9jh-j8px-98vq) (CVE-2023-42319) | HIGH | go-ethereum vulnerable to denial of service via crafted GraphQL query | introduced 0, last_affected 1.13.4 |  | 2023-10-18 |
| [GHSA-ppjg-v974-84cm](https://github.com/advisories/GHSA-ppjg-v974-84cm) (CVE-2023-40591) | HIGH | Go-Ethereum vulnerable to denial of service via malicious p2p message | introduced 0, fixed 1.12.1-stable | 1.12.1-stable | 2023-09-06 |
| [GHSA-rqmg-hrg4-fm69](https://github.com/advisories/GHSA-rqmg-hrg4-fm69) (CVE-2022-37450) | MODERATE | Go Ethereum allows attackers to use manipulation of time-difference values to achieve replacement of main-chain blocks | introduced 0, last_affected 1.10.21 |  | 2022-08-06 |
| [GHSA-wjxw-gh3m-7pm5](https://github.com/advisories/GHSA-wjxw-gh3m-7pm5) (CVE-2022-29177) | MODERATE | DoS via malicious p2p message in Go Ethereum | introduced 0, fixed 1.10.17 | 1.10.17 | 2022-05-24 |
| [GHSA-p5gc-957x-gfw9](https://github.com/advisories/GHSA-p5gc-957x-gfw9) (CVE-2018-12018) | HIGH | Go Ethereum LES protocol implementation vulnerable to Denial of Service | introduced 0, fixed 1.8.11 | 1.8.11 | 2022-05-14 |
| [GHSA-vrcc-g6vj-mh5w](https://github.com/advisories/GHSA-vrcc-g6vj-mh5w) (CVE-2021-42219) | HIGH | Denial of service in go-ethereum | introduced 0, last_affected 1.10.9 |  | 2022-03-18 |
| [GHSA-pvx3-gm3c-gmpr](https://github.com/advisories/GHSA-pvx3-gm3c-gmpr) (CVE-2022-23327) | HIGH | Denial of Service in Go-Ethereum | introduced 0, last_affected 1.10.12 |  | 2022-03-05 |
| [GHSA-vmf7-hmh6-vv57](https://github.com/advisories/GHSA-vmf7-hmh6-vv57) (CVE-2022-23328) | HIGH | Denial of Service in Go-Ethereum | introduced 0, last_affected 1.10.16 |  | 2022-03-05 |
| [GHSA-5m8f-chrv-7rw5](https://github.com/advisories/GHSA-5m8f-chrv-7rw5) (CVE-2021-43668) | MODERATE | Denial of Service in Go-Ethereum | introduced 0, last_affected 1.10.9 |  | 2021-11-23 |
| [GHSA-59hh-656j-3p7v](https://github.com/advisories/GHSA-59hh-656j-3p7v) (CVE-2021-41173) | MODERATE | Geth Node Vulnerable to DoS via maliciously crafted p2p message | introduced 0, fixed 1.10.9 | 1.10.9 | 2021-10-25 |
| [GHSA-9856-9gg9-qcmq](https://github.com/advisories/GHSA-9856-9gg9-qcmq) (CVE-2021-39137) | MODERATE | Ethereum Contains Consensus Flaw During Block Processing | introduced 1.10.0, fixed 1.10.8 | 1.10.8 | 2021-08-30 |
| [GHSA-9h4h-8w5p-f28w](https://github.com/advisories/GHSA-9h4h-8w5p-f28w) (CVE-2018-19184) | HIGH | Go Ethereum Denial of Service | introduced 0, fixed 1.8.14 | 1.8.14 | 2021-06-29 |
| [GHSA-xw37-57qp-9mm4](https://github.com/advisories/GHSA-xw37-57qp-9mm4) (CVE-2020-26265) | MODERATE | Consensus flaw during block processing in github.com/ethereum/go-ethereum | introduced 1.9.4, fixed 1.9.20 | 1.9.20 | 2021-06-29 |
| [GHSA-r33q-22hv-j29q](https://github.com/advisories/GHSA-r33q-22hv-j29q) (CVE-2020-26264) | MODERATE | Denial of service in github.com/ethereum/go-ethereum | introduced 0, fixed 1.9.25 | 1.9.25 | 2021-06-29 |
| [GHSA-m6gx-rhvj-fh52](https://github.com/advisories/GHSA-m6gx-rhvj-fh52) | CRITICAL | Denial of service in go-ethereum due to CVE-2020-28362 | introduced 0, fixed 1.9.24 | 1.9.24 | 2021-06-29 |
| [GHSA-jm5c-rv3w-w83m](https://github.com/advisories/GHSA-jm5c-rv3w-w83m) (CVE-2020-26242) | MODERATE | Denial of service in geth | introduced 1.9.16, fixed 1.9.18 | 1.9.18 | 2021-06-29 |
| [GHSA-69v6-xc2j-r2jf](https://github.com/advisories/GHSA-69v6-xc2j-r2jf) (CVE-2020-26241) | MODERATE | Shallow copy bug in geth | introduced 1.9.7, fixed 1.9.17 | 1.9.17 | 2021-06-29 |
| [GHSA-v592-xf75-856p](https://github.com/advisories/GHSA-v592-xf75-856p) (CVE-2020-26240) | MODERATE | Erroneous Proof of Work calculation in geth | introduced 0, fixed 1.9.24 | 1.9.24 | 2021-06-29 |
| [GHSA-qr2j-wrhx-4829](https://github.com/advisories/GHSA-qr2j-wrhx-4829) (CVE-2018-16733) | HIGH | Go Ethereum Improper Input Validation | introduced 0, fixed 1.8.14 | 1.8.14 | 2021-05-18 |
