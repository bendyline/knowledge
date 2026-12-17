---
id: "ghsa-package-go-kubevirt.io-kubevirt"
title: "kubevirt.io/kubevirt"
aliases:
  - "Go/kubevirt.io/kubevirt"
  - "kubevirt.io/kubevirt (Go)"
  - "pkg:golang/kubevirt.io/kubevirt"
  - "kubevirt"
ghsaPackage:
  ecosystem: "Go"
  name: "kubevirt.io/kubevirt"
  advisories: 28
  moderate: 19
  high: 5
  critical: 4
  latest: "2026-06-26"
---

# kubevirt.io/kubevirt

Security advisories reviewed by GitHub for the Go package kubevirt.io/kubevirt: 28 advisories (4 critical, 5 high, 19 moderate), most recently published 2026-06-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=kubevirt.io%2Fkubevirt>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cgm6-wvp9-4g5h](https://github.com/advisories/GHSA-cgm6-wvp9-4g5h) (CVE-2026-13318) | MODERATE | KubeVirt virt-api port-forward handler vulnerable to SSRF via guest-controlled VMI IP address | introduced 0, fixed 1.10.0-rc.0 | 1.10.0-rc.0 | 2026-06-26 |
| [GHSA-q3jc-42cq-33fj](https://github.com/advisories/GHSA-q3jc-42cq-33fj) (CVE-2026-13218) | MODERATE | KubeVirt virt-handler network cache symlink vulnerability allows arbitrary host file overwrite | introduced 0, last_affected 1.10.0-rc.0 |  | 2026-06-26 |
| [GHSA-mpmf-3w4r-qfpf](https://github.com/advisories/GHSA-mpmf-3w4r-qfpf) (CVE-2026-9804) | HIGH | KubeVirt has a Link Following issue | introduced 0, last_affected 1.9.0-beta.0 |  | 2026-05-28 |
| [GHSA-7jcp-v9w4-wjmg](https://github.com/advisories/GHSA-7jcp-v9w4-wjmg) (CVE-2026-7374) | CRITICAL | KubeVirt has a Link Following vulnerability | introduced 1.8.0-alpha.0, fixed 1.8.3 | 1.8.3 | 2026-05-26 |
| [GHSA-7jcp-v9w4-wjmg](https://github.com/advisories/GHSA-7jcp-v9w4-wjmg) (CVE-2026-7374) | CRITICAL | KubeVirt has a Link Following vulnerability | introduced 1.7.0-alpha.0, fixed 1.7.4 | 1.7.4 | 2026-05-26 |
| [GHSA-7jcp-v9w4-wjmg](https://github.com/advisories/GHSA-7jcp-v9w4-wjmg) (CVE-2026-7374) | CRITICAL | KubeVirt has a Link Following vulnerability | introduced 0, fixed 1.6.6 | 1.6.6 | 2026-05-26 |
| [GHSA-j6cv-3w8p-vrg8](https://github.com/advisories/GHSA-j6cv-3w8p-vrg8) (CVE-2026-6383) | MODERATE | KubeVirt's authorization mechanism improperly truncates subresource names | introduced 0, last_affected 1.8.1 |  | 2026-04-15 |
| [GHSA-25mh-hp8x-cgrv](https://github.com/advisories/GHSA-25mh-hp8x-cgrv) (CVE-2025-14525) | MODERATE | KubeVirt Guest Agent DoS via Excessive Network Interface Reports | introduced 0, last_affected 1.7.0 |  | 2026-01-26 |
| [GHSA-46xp-26xh-hpqh](https://github.com/advisories/GHSA-46xp-26xh-hpqh) (CVE-2025-64324) | HIGH | KubeVirt Vulnerable to Arbitrary Host File Read and Write | introduced 0, fixed 1.6.1 | 1.6.1 | 2025-11-07 |
| [GHSA-46xp-26xh-hpqh](https://github.com/advisories/GHSA-46xp-26xh-hpqh) (CVE-2025-64324) | HIGH | KubeVirt Vulnerable to Arbitrary Host File Read and Write | introduced 1.7.0-alpha.0, fixed 1.7.0-rc.0 | 1.7.0-rc.0 | 2025-11-07 |
| [GHSA-2r4r-5x78-mvqf](https://github.com/advisories/GHSA-2r4r-5x78-mvqf) (CVE-2025-64437) | MODERATE | KubeVirt Isolation Detection Flaw Allows Arbitrary File Permission Changes | introduced 0, fixed 1.5.3 | 1.5.3 | 2025-11-06 |
| [GHSA-2r4r-5x78-mvqf](https://github.com/advisories/GHSA-2r4r-5x78-mvqf) (CVE-2025-64437) | MODERATE | KubeVirt Isolation Detection Flaw Allows Arbitrary File Permission Changes | introduced 1.6.0-alpha.0, fixed 1.6.1 | 1.6.1 | 2025-11-06 |
| [GHSA-7xgm-5prm-v5gc](https://github.com/advisories/GHSA-7xgm-5prm-v5gc) (CVE-2025-64436) | MODERATE | KubeVirt Excessive Role Permissions Could Enable Unauthorized VMI Migrations Between Nodes | introduced 0, fixed 1.7.0 | 1.7.0 | 2025-11-06 |
| [GHSA-9m94-w2vq-hcf9](https://github.com/advisories/GHSA-9m94-w2vq-hcf9) (CVE-2025-64435) | MODERATE | KubeVirt VMI Denial-of-Service (DoS) Using Pod Impersonation | introduced 0, fixed 1.7.0-beta.0 | 1.7.0-beta.0 | 2025-11-06 |
| [GHSA-ggp9-c99x-54gp](https://github.com/advisories/GHSA-ggp9-c99x-54gp) (CVE-2025-64434) | MODERATE | KubeVirt's Improper TLS Certificate Management Handling Allows API Identity Spoofing | introduced 0, fixed 1.5.3 | 1.5.3 | 2025-11-06 |
| [GHSA-ggp9-c99x-54gp](https://github.com/advisories/GHSA-ggp9-c99x-54gp) (CVE-2025-64434) | MODERATE | KubeVirt's Improper TLS Certificate Management Handling Allows API Identity Spoofing | introduced 1.6.0-alpha.0, fixed 1.6.1 | 1.6.1 | 2025-11-06 |
| [GHSA-qw6q-3pgr-5cwq](https://github.com/advisories/GHSA-qw6q-3pgr-5cwq) (CVE-2025-64433) | MODERATE | KubeVirt Arbitrary Container File Read | introduced 0, fixed 1.5.3 | 1.5.3 | 2025-11-06 |
| [GHSA-qw6q-3pgr-5cwq](https://github.com/advisories/GHSA-qw6q-3pgr-5cwq) (CVE-2025-64433) | MODERATE | KubeVirt Arbitrary Container File Read | introduced 1.6.0-alpha.0, fixed 1.6.1 | 1.6.1 | 2025-11-06 |
| [GHSA-38jw-g2qx-4286](https://github.com/advisories/GHSA-38jw-g2qx-4286) (CVE-2025-64432) | MODERATE | KubeVirt Affected by an Authentication Bypass in Kubernetes Aggregation Layer | introduced 0, fixed 1.5.3 | 1.5.3 | 2025-11-06 |
| [GHSA-38jw-g2qx-4286](https://github.com/advisories/GHSA-38jw-g2qx-4286) (CVE-2025-64432) | MODERATE | KubeVirt Affected by an Authentication Bypass in Kubernetes Aggregation Layer | introduced 1.6.0-alpha.0, fixed 1.6.1 | 1.6.1 | 2025-11-06 |
| [GHSA-38jw-g2qx-4286](https://github.com/advisories/GHSA-38jw-g2qx-4286) (CVE-2025-64432) | MODERATE | KubeVirt Affected by an Authentication Bypass in Kubernetes Aggregation Layer | introduced 1.7.0-alpha.0, fixed 1.7.0-rc.0 | 1.7.0-rc.0 | 2025-11-06 |
| [GHSA-4q63-mr2m-57hf](https://github.com/advisories/GHSA-4q63-mr2m-57hf) (CVE-2024-33394) | MODERATE | kubevirt allows a local attacker to execute arbitrary code via a crafted command | introduced 0, last_affected 1.2.0 |  | 2024-05-02 |
| [GHSA-828r-r2c8-rfw3](https://github.com/advisories/GHSA-828r-r2c8-rfw3) (CVE-2020-14316) | CRITICAL | Privilege Escalation in kubevirt | introduced 0, fixed 0.30.0 | 0.30.0 | 2024-04-24 |
| [GHSA-vjhf-6xfr-5p9g](https://github.com/advisories/GHSA-vjhf-6xfr-5p9g) (CVE-2024-31420) | MODERATE | KubeVirt NULL pointer dereference flaw | introduced 0, last_affected 1.2.0 |  | 2024-04-03 |
| [GHSA-cp96-jpmq-xrr2](https://github.com/advisories/GHSA-cp96-jpmq-xrr2) (CVE-2023-26484) | HIGH | On a compromised node, the virt-handler service account can be used to modify all node specs | introduced 0, last_affected 0.59.0 |  | 2023-03-16 |
| [GHSA-qv98-3369-g364](https://github.com/advisories/GHSA-qv98-3369-g364) | HIGH | KubeVirt vulnerable to arbitrary file read on host | introduced 0.20.0, fixed 0.55.1 | 0.55.1 | 2022-09-15 |
| [GHSA-cvx8-ppmc-78hm](https://github.com/advisories/GHSA-cvx8-ppmc-78hm) (CVE-2022-1798) (withdrawn) | MODERATE | Duplicate Advisory: KubeVirt arbitrary host file read from the VM | introduced 0.20.0, fixed 0.55.1 | 0.55.1 | 2022-08-18 |
| [GHSA-849r-8wvp-4wwg](https://github.com/advisories/GHSA-849r-8wvp-4wwg) (CVE-2020-1701) | MODERATE | Permissions bypass in KubeVirt | introduced 0, fixed 0.26.0 | 0.26.0 | 2021-06-01 |
