---
id: "ghsa-package-go-github.com-hashicorp-consul"
title: "github.com/hashicorp/consul"
aliases:
  - "Go/github.com/hashicorp/consul"
  - "github.com/hashicorp/consul (Go)"
  - "pkg:golang/github.com/hashicorp/consul"
  - "consul"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/hashicorp/consul"
  advisories: 56
  moderate: 33
  high: 23
  latest: "2026-03-12"
---

# github.com/hashicorp/consul

Security advisories reviewed by GitHub for the Go package github.com/hashicorp/consul: 56 advisories (23 high, 33 moderate), most recently published 2026-03-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fhashicorp%2Fconsul>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cpfq-66p2-336j](https://github.com/advisories/GHSA-cpfq-66p2-336j) (CVE-2026-2808) | MODERATE | Consul is vulnerable to arbitrary file read when configured with Kubernetes authentication | introduced 0, fixed 1.18.21 | 1.18.21 | 2026-03-12 |
| [GHSA-cpfq-66p2-336j](https://github.com/advisories/GHSA-cpfq-66p2-336j) (CVE-2026-2808) | MODERATE | Consul is vulnerable to arbitrary file read when configured with Kubernetes authentication | introduced 1.22.0-rc1, fixed 1.22.5 | 1.22.5 | 2026-03-12 |
| [GHSA-cpfq-66p2-336j](https://github.com/advisories/GHSA-cpfq-66p2-336j) (CVE-2026-2808) | MODERATE | Consul is vulnerable to arbitrary file read when configured with Kubernetes authentication | introduced 1.19.0, fixed 1.21.11 | 1.21.11 | 2026-03-12 |
| [GHSA-7g3r-8c6v-hfmr](https://github.com/advisories/GHSA-7g3r-8c6v-hfmr) (CVE-2025-11374) | MODERATE | Consul key/value endpoint is vulnerable to denial of service | introduced 0, fixed 1.22.0 | 1.22.0 | 2025-10-28 |
| [GHSA-qh7p-pfq3-677h](https://github.com/advisories/GHSA-qh7p-pfq3-677h) (CVE-2025-11375) | MODERATE | Consul event endpoint is vulnerable to denial of service | introduced 0, fixed 1.22.0 | 1.22.0 | 2025-10-28 |
| [GHSA-5c4w-8hhh-3c3h](https://github.com/advisories/GHSA-5c4w-8hhh-3c3h) (CVE-2024-10006) | MODERATE | Hashicorp Consul Improper Neutralization of HTTP Headers for Scripting Syntax vulnerability | introduced 1.9.0, fixed 1.20.1 | 1.20.1 | 2024-10-31 |
| [GHSA-99wr-c2px-grmh](https://github.com/advisories/GHSA-99wr-c2px-grmh) (CVE-2024-10086) | MODERATE | Hashicorp Consul Cross-site Scripting vulnerability | introduced 1.4.1, fixed 1.20.0 | 1.20.0 | 2024-10-31 |
| [GHSA-chgm-7r52-whjj](https://github.com/advisories/GHSA-chgm-7r52-whjj) (CVE-2024-10005) | HIGH | Hashicorp Consul Path Traversal vulnerability | introduced 1.9.0, fixed 1.20.1 | 1.20.1 | 2024-10-31 |
| [GHSA-6m72-467w-94rh](https://github.com/advisories/GHSA-6m72-467w-94rh) (CVE-2020-28053) | MODERATE | Privilege Escalation in HashiCorp Consul | introduced 1.2.0, fixed 1.6.10 | 1.6.10 | 2024-01-31 |
| [GHSA-6m72-467w-94rh](https://github.com/advisories/GHSA-6m72-467w-94rh) (CVE-2020-28053) | MODERATE | Privilege Escalation in HashiCorp Consul | introduced 1.7.0, fixed 1.7.10 | 1.7.10 | 2024-01-31 |
| [GHSA-6m72-467w-94rh](https://github.com/advisories/GHSA-6m72-467w-94rh) (CVE-2020-28053) | MODERATE | Privilege Escalation in HashiCorp Consul | introduced 1.8.0, fixed 1.8.6 | 1.8.6 | 2024-01-31 |
| [GHSA-496g-fr33-whrf](https://github.com/advisories/GHSA-496g-fr33-whrf) (CVE-2020-25201) | HIGH | Denial of service in HashiCorp Consul | introduced 1.7.0, fixed 1.7.9 | 1.7.9 | 2024-01-31 |
| [GHSA-496g-fr33-whrf](https://github.com/advisories/GHSA-496g-fr33-whrf) (CVE-2020-25201) | HIGH | Denial of service in HashiCorp Consul | introduced 1.8.0, fixed 1.8.5 | 1.8.5 | 2024-01-31 |
| [GHSA-9rhf-q362-77mx](https://github.com/advisories/GHSA-9rhf-q362-77mx) (CVE-2023-3518) | HIGH | Consul JWT Auth in L7 Intentions Allow for Mismatched Service Identity and JWT Providers | introduced 1.16.0, fixed 1.16.1; versions 1.16.0 | 1.16.1 | 2023-08-09 |
| [GHSA-h65h-v7fw-4p38](https://github.com/advisories/GHSA-h65h-v7fw-4p38) (CVE-2019-12291) | HIGH | HashiCorp Consul Incorrect Access Control vulnerability | introduced 1.4.0, fixed 1.5.1 | 1.5.1 | 2023-06-09 |
| [GHSA-c57c-7hrj-6q6v](https://github.com/advisories/GHSA-c57c-7hrj-6q6v) (CVE-2023-1297) | MODERATE | Hashicorp Consul vulnerable to denial of service | introduced 0, fixed 1.14.5 | 1.14.5 | 2023-06-03 |
| [GHSA-c57c-7hrj-6q6v](https://github.com/advisories/GHSA-c57c-7hrj-6q6v) (CVE-2023-1297) | MODERATE | Hashicorp Consul vulnerable to denial of service | introduced 1.15.0, fixed 1.15.3 | 1.15.3 | 2023-06-03 |
| [GHSA-rqjq-ww83-wv5c](https://github.com/advisories/GHSA-rqjq-ww83-wv5c) (CVE-2023-2816) | HIGH | Hashicorp Consul allows user with service\:write permissions to patch remote proxy instances | introduced 1.15.0, fixed 1.15.3 | 1.15.3 | 2023-06-03 |
| [GHSA-wj6x-hcc2-f32j](https://github.com/advisories/GHSA-wj6x-hcc2-f32j) (CVE-2023-0845) | MODERATE | Consul Server Panic when Ingress and API Gateways Configured with Peering Connections | introduced 1.14.0, fixed 1.14.5 | 1.14.5 | 2023-03-09 |
| [GHSA-gw2g-hhc9-wgjh](https://github.com/advisories/GHSA-gw2g-hhc9-wgjh) (CVE-2022-3920) | HIGH | Missing Authorization in HashiCorp Consul | introduced 1.13.0, fixed 1.14.0 | 1.14.0 | 2022-11-16 |
| [GHSA-m69r-9g56-7mv8](https://github.com/advisories/GHSA-m69r-9g56-7mv8) (CVE-2022-40716) | MODERATE | HashiCorp Consul vulnerable to authorization bypass | introduced 0, fixed 1.11.9 | 1.11.9 | 2022-09-25 |
| [GHSA-m69r-9g56-7mv8](https://github.com/advisories/GHSA-m69r-9g56-7mv8) (CVE-2022-40716) | MODERATE | HashiCorp Consul vulnerable to authorization bypass | introduced 1.12.0, fixed 1.12.5 | 1.12.5 | 2022-09-25 |
| [GHSA-m69r-9g56-7mv8](https://github.com/advisories/GHSA-m69r-9g56-7mv8) (CVE-2022-40716) | MODERATE | HashiCorp Consul vulnerable to authorization bypass | introduced 1.13.0, fixed 1.13.2 | 1.13.2 | 2022-09-25 |
| [GHSA-hr3v-8cp3-68rf](https://github.com/advisories/GHSA-hr3v-8cp3-68rf) (CVE-2021-41803) | HIGH | HashiCorp Consul does not properly validate node or segment names prior to usage in JWT claim assertions | introduced 1.8.1, fixed 1.11.9 | 1.11.9 | 2022-09-25 |
| [GHSA-hr3v-8cp3-68rf](https://github.com/advisories/GHSA-hr3v-8cp3-68rf) (CVE-2021-41803) | HIGH | HashiCorp Consul does not properly validate node or segment names prior to usage in JWT claim assertions | introduced 1.12.0, fixed 1.12.5 | 1.12.5 | 2022-09-25 |
| [GHSA-hr3v-8cp3-68rf](https://github.com/advisories/GHSA-hr3v-8cp3-68rf) (CVE-2021-41803) | HIGH | HashiCorp Consul does not properly validate node or segment names prior to usage in JWT claim assertions | introduced 1.13.0, fixed 1.13.2 | 1.13.2 | 2022-09-25 |
| [GHSA-8xmx-h8rq-h94j](https://github.com/advisories/GHSA-8xmx-h8rq-h94j) (CVE-2020-25864) | MODERATE | HashiCorp Consul Cross-site Scripting vulnerability | introduced 1.9.0, fixed 1.9.5 | 1.9.5 | 2022-05-24 |
| [GHSA-8xmx-h8rq-h94j](https://github.com/advisories/GHSA-8xmx-h8rq-h94j) (CVE-2020-25864) | MODERATE | HashiCorp Consul Cross-site Scripting vulnerability | introduced 1.8.0, fixed 1.8.10 | 1.8.10 | 2022-05-24 |
| [GHSA-8xmx-h8rq-h94j](https://github.com/advisories/GHSA-8xmx-h8rq-h94j) (CVE-2020-25864) | MODERATE | HashiCorp Consul Cross-site Scripting vulnerability | introduced 0, fixed 1.7.14 | 1.7.14 | 2022-05-24 |
| [GHSA-4qvx-qq5w-695p](https://github.com/advisories/GHSA-4qvx-qq5w-695p) (CVE-2018-19653) | MODERATE | HashiCorp Consul can use cleartext agent-to-agent RPC communication | introduced 0.5.1, fixed 1.4.1 | 1.4.1 | 2022-05-14 |
| [GHSA-q7fx-wm2p-qfj8](https://github.com/advisories/GHSA-q7fx-wm2p-qfj8) (CVE-2019-9764) | HIGH | HashiCorp Consul vulnerable to Origin Validation Error | introduced 0, fixed 1.4.4 | 1.4.4 | 2022-05-13 |
| [GHSA-fhm8-cxcv-pwvc](https://github.com/advisories/GHSA-fhm8-cxcv-pwvc) (CVE-2019-8336) | HIGH | HashiCorp Consul Access Restriction Bypass | introduced 1.4.0, fixed 1.4.3 | 1.4.3 | 2022-05-13 |
| [GHSA-q6h7-4qgw-2j9p](https://github.com/advisories/GHSA-q6h7-4qgw-2j9p) (CVE-2022-29153) | HIGH | Hashicorp Consul HTTP health check endpoints returning an HTTP redirect may be abused as SSRF vector | introduced 0, fixed 1.9.17 | 1.9.17 | 2022-04-20 |
| [GHSA-q6h7-4qgw-2j9p](https://github.com/advisories/GHSA-q6h7-4qgw-2j9p) (CVE-2022-29153) | HIGH | Hashicorp Consul HTTP health check endpoints returning an HTTP redirect may be abused as SSRF vector | introduced 1.10.0, fixed 1.10.10 | 1.10.10 | 2022-04-20 |
| [GHSA-q6h7-4qgw-2j9p](https://github.com/advisories/GHSA-q6h7-4qgw-2j9p) (CVE-2022-29153) | HIGH | Hashicorp Consul HTTP health check endpoints returning an HTTP redirect may be abused as SSRF vector | introduced 1.11.0, fixed 1.11.5 | 1.11.5 | 2022-04-20 |
| [GHSA-hj93-5fg3-3chr](https://github.com/advisories/GHSA-hj93-5fg3-3chr) (CVE-2022-24687) | MODERATE | HashiCorp Consul Ingress Gateway Panic Can Shutdown Servers | introduced 1.8.0, fixed 1.9.15 | 1.9.15 | 2022-02-25 |
| [GHSA-hj93-5fg3-3chr](https://github.com/advisories/GHSA-hj93-5fg3-3chr) (CVE-2022-24687) | MODERATE | HashiCorp Consul Ingress Gateway Panic Can Shutdown Servers | introduced 1.10.0, fixed 1.10.8 | 1.10.8 | 2022-02-25 |
| [GHSA-hj93-5fg3-3chr](https://github.com/advisories/GHSA-hj93-5fg3-3chr) (CVE-2022-24687) | MODERATE | HashiCorp Consul Ingress Gateway Panic Can Shutdown Servers | introduced 1.11.0, fixed 1.11.3 | 1.11.3 | 2022-02-25 |
| [GHSA-q2qr-3c2p-9235](https://github.com/advisories/GHSA-q2qr-3c2p-9235) (CVE-2020-12758) | MODERATE | Denial of Service (DoS) in HashiCorp Consul | introduced 1.6.0-beta1, fixed 1.6.6 | 1.6.6 | 2022-02-15 |
| [GHSA-q2qr-3c2p-9235](https://github.com/advisories/GHSA-q2qr-3c2p-9235) (CVE-2020-12758) | MODERATE | Denial of Service (DoS) in HashiCorp Consul | introduced 1.7.0, fixed 1.7.4 | 1.7.4 | 2022-02-15 |
| [GHSA-6hw5-6gcx-phmw](https://github.com/advisories/GHSA-6hw5-6gcx-phmw) (CVE-2021-38698) | MODERATE | HashiCorp Consul and Consul Enterprise 1.10.1 Txn.Apply endpoint allowed services to register proxies for other services, enabling access to service traffic. | introduced 1.10.1, fixed 1.10.2; versions 1.10.1 | 1.10.2 | 2021-09-08 |
| [GHSA-6hw5-6gcx-phmw](https://github.com/advisories/GHSA-6hw5-6gcx-phmw) (CVE-2021-38698) | MODERATE | HashiCorp Consul and Consul Enterprise 1.10.1 Txn.Apply endpoint allowed services to register proxies for other services, enabling access to service traffic. | introduced 1.9.0, fixed 1.9.9 | 1.9.9 | 2021-09-08 |
| [GHSA-6hw5-6gcx-phmw](https://github.com/advisories/GHSA-6hw5-6gcx-phmw) (CVE-2021-38698) | MODERATE | HashiCorp Consul and Consul Enterprise 1.10.1 Txn.Apply endpoint allowed services to register proxies for other services, enabling access to service traffic. | introduced 0, fixed 1.8.15 | 1.8.15 | 2021-09-08 |
| [GHSA-ccw8-7688-vqx4](https://github.com/advisories/GHSA-ccw8-7688-vqx4) (CVE-2021-37219) | HIGH | HashiCorp Consul Privilege Escalation Vulnerability | introduced 1.10.1, fixed 1.10.2; versions 1.10.1 | 1.10.2 | 2021-09-08 |
| [GHSA-ccw8-7688-vqx4](https://github.com/advisories/GHSA-ccw8-7688-vqx4) (CVE-2021-37219) | HIGH | HashiCorp Consul Privilege Escalation Vulnerability | introduced 1.9.0, fixed 1.9.9 | 1.9.9 | 2021-09-08 |
| [GHSA-ccw8-7688-vqx4](https://github.com/advisories/GHSA-ccw8-7688-vqx4) (CVE-2021-37219) | HIGH | HashiCorp Consul Privilege Escalation Vulnerability | introduced 0, fixed 1.8.15 | 1.8.15 | 2021-09-08 |
| [GHSA-r9w6-rhh9-7v53](https://github.com/advisories/GHSA-r9w6-rhh9-7v53) (CVE-2020-7955) | MODERATE | Incorrect Authorization in HashiCorp Consul | introduced 1.4.1, fixed 1.6.3 | 1.6.3 | 2021-07-28 |
| [GHSA-8h2g-r292-j8xh](https://github.com/advisories/GHSA-8h2g-r292-j8xh) (CVE-2021-36213) | HIGH | HashiCorp Consul L7 deny intention results in an allow action | introduced 0, fixed 1.10.1 | 1.10.1 | 2021-07-19 |
| [GHSA-25gf-8qrr-g78r](https://github.com/advisories/GHSA-25gf-8qrr-g78r) (CVE-2021-32574) | HIGH | Hashicorp Consul Missing SSL Certificate Validation | introduced 0, fixed 1.10.1 | 1.10.1 | 2021-07-19 |
| [GHSA-hwqm-x785-qh8p](https://github.com/advisories/GHSA-hwqm-x785-qh8p) (CVE-2020-12797) | MODERATE | Incorrect Permission Assignment for Critical Resource in Hashicorp Consul | introduced 1.6.0, fixed 1.6.6 | 1.6.6 | 2021-06-23 |
| [GHSA-hwqm-x785-qh8p](https://github.com/advisories/GHSA-hwqm-x785-qh8p) (CVE-2020-12797) | MODERATE | Incorrect Permission Assignment for Critical Resource in Hashicorp Consul | introduced 1.7.0, fixed 1.7.4 | 1.7.4 | 2021-06-23 |
| [GHSA-rqjq-mrgx-85hp](https://github.com/advisories/GHSA-rqjq-mrgx-85hp) (CVE-2020-13250) | HIGH | Allocation of Resources Without Limits or Throttling in Hashicorp Consul | introduced 1.2.0, fixed 1.6.6 | 1.6.6 | 2021-05-18 |
| [GHSA-rqjq-mrgx-85hp](https://github.com/advisories/GHSA-rqjq-mrgx-85hp) (CVE-2020-13250) | HIGH | Allocation of Resources Without Limits or Throttling in Hashicorp Consul | introduced 1.7.0, fixed 1.7.4 | 1.7.4 | 2021-05-18 |
| [GHSA-p2j5-3f4c-224r](https://github.com/advisories/GHSA-p2j5-3f4c-224r) (CVE-2020-13170) | MODERATE | Improper Input Validation in HashiCorp Consul | introduced 1.6.0-beta1, fixed 1.6.6 | 1.6.6 | 2021-05-18 |
| [GHSA-p2j5-3f4c-224r](https://github.com/advisories/GHSA-p2j5-3f4c-224r) (CVE-2020-13170) | MODERATE | Improper Input Validation in HashiCorp Consul | introduced 1.7.0, fixed 1.7.4 | 1.7.4 | 2021-05-18 |
| [GHSA-23jv-v6qj-3fhh](https://github.com/advisories/GHSA-23jv-v6qj-3fhh) (CVE-2020-7219) | HIGH | Denial of Service (DoS) in HashiCorp Consul | introduced 0, fixed 1.6.3 | 1.6.3 | 2021-05-18 |
