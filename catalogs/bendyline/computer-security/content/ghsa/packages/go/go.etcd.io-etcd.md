---
id: "ghsa-package-go-go.etcd.io-etcd"
title: "go.etcd.io/etcd"
aliases:
  - "Go/go.etcd.io/etcd"
  - "go.etcd.io/etcd (Go)"
  - "pkg:golang/go.etcd.io/etcd"
  - "etcd"
ghsaPackage:
  ecosystem: "Go"
  name: "go.etcd.io/etcd"
  advisories: 10
  low: 3
  high: 4
  moderate: 3
  latest: "2026-05-07"
---

# go.etcd.io/etcd

Security advisories reviewed by GitHub for the Go package go.etcd.io/etcd: 10 advisories (4 high, 3 moderate, 3 low), most recently published 2026-05-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.etcd.io%2Fetcd>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x35m-3gp4-4fh5](https://github.com/advisories/GHSA-x35m-3gp4-4fh5) (CVE-2026-44283) | LOW | etcd RBAC bypass allows unauthorized data access via PrevKv/lease attachment in nested transaction Put requests | introduced 0, fixed 3.4.44 | 3.4.44 | 2026-05-07 |
| [GHSA-q8m4-xhhv-38mg](https://github.com/advisories/GHSA-q8m4-xhhv-38mg) (CVE-2026-33413) | HIGH | etcd: Authorization bypasses in multiple APIs | introduced 0, last_affected 3.3.27 |  | 2026-03-20 |
| [GHSA-rfx7-8w68-q57q](https://github.com/advisories/GHSA-rfx7-8w68-q57q) (CVE-2026-33343) | LOW | etcd: Nested etcd transactions bypass RBAC authorization checks | introduced 0, last_affected 3.3.27 |  | 2026-03-20 |
| [GHSA-wr2v-9rpq-c35q](https://github.com/advisories/GHSA-wr2v-9rpq-c35q) (CVE-2020-15136) | MODERATE | Etcd Gateway TLS authentication only applies to endpoints detected in DNS SRV records | introduced 3.4.0-rc.0, fixed 3.4.10 | 3.4.10 | 2024-01-31 |
| [GHSA-wr2v-9rpq-c35q](https://github.com/advisories/GHSA-wr2v-9rpq-c35q) (CVE-2020-15136) | MODERATE | Etcd Gateway TLS authentication only applies to endpoints detected in DNS SRV records | introduced 0, fixed 3.3.23 | 3.3.23 | 2024-01-31 |
| [GHSA-2xhq-gv6c-p224](https://github.com/advisories/GHSA-2xhq-gv6c-p224) (CVE-2020-15114) | HIGH | Etcd Gateway can include itself as an endpoint resulting in resource exhaustion | introduced 3.4.0-rc.0, fixed 3.4.10 | 3.4.10 | 2024-01-31 |
| [GHSA-2xhq-gv6c-p224](https://github.com/advisories/GHSA-2xhq-gv6c-p224) (CVE-2020-15114) | HIGH | Etcd Gateway can include itself as an endpoint resulting in resource exhaustion | introduced 0, fixed 3.3.23 | 3.3.23 | 2024-01-31 |
| [GHSA-p4g4-wgrh-qrg2](https://github.com/advisories/GHSA-p4g4-wgrh-qrg2) (CVE-2020-15106) | LOW | Panic due to malformed WALs in go.etcd.io/etcd | introduced 0, fixed 0.5.0-alpha.5.0.20200423152442-f4b650b51dc4 | 0.5.0-alpha.5.0.20200423152442-f4b650b51dc4 | 2023-02-07 |
| [GHSA-h6xx-pmxh-3wgp](https://github.com/advisories/GHSA-h6xx-pmxh-3wgp) (CVE-2018-16886) | HIGH | go.etcd.io/etcd Authentication Bypass | introduced 0, fixed 0.5.0-alpha.5.0.20190108173120-83c051b701d3 | 0.5.0-alpha.5.0.20190108173120-83c051b701d3 | 2022-04-12 |
| [GHSA-wf43-55jj-vwq8](https://github.com/advisories/GHSA-wf43-55jj-vwq8) (CVE-2018-1099) | MODERATE | DNS Rebinding in etcd | introduced 0, fixed 3.4.0 | 3.4.0 | 2022-02-15 |
