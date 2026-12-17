---
id: "ghsa-package-go-github.com-hashicorp-nomad"
title: "github.com/hashicorp/nomad"
aliases:
  - "Go/github.com/hashicorp/nomad"
  - "github.com/hashicorp/nomad (Go)"
  - "pkg:golang/github.com/hashicorp/nomad"
  - "nomad"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/hashicorp/nomad"
  advisories: 64
  moderate: 31
  high: 23
  low: 3
  critical: 7
  latest: "2026-05-12"
---

# github.com/hashicorp/nomad

Security advisories reviewed by GitHub for the Go package github.com/hashicorp/nomad: 64 advisories (7 critical, 23 high, 31 moderate, 3 low), most recently published 2026-05-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fhashicorp%2Fnomad>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3934-423w-4jq3](https://github.com/advisories/GHSA-3934-423w-4jq3) (CVE-2026-6959) | MODERATE | HashiCorp Nomad vulnerable to symlink attack | introduced 0, fixed 1.11.0-rc.1.0.20260512123500-2a09fd62c238 | 1.11.0-rc.1.0.20260512123500-2a09fd62c238 | 2026-05-12 |
| [GHSA-hx53-77qj-8663](https://github.com/advisories/GHSA-hx53-77qj-8663) (CVE-2026-7474) | HIGH | HashiCorp Nomad vulnerable to a path traversal | introduced 0, fixed 1.11.0-rc.1.0.20260511152149-cd7240c4099a | 1.11.0-rc.1.0.20260511152149-cd7240c4099a | 2026-05-12 |
| [GHSA-rx97-6c62-55mf](https://github.com/advisories/GHSA-rx97-6c62-55mf) (CVE-2025-4922) | HIGH | Hashicorp Nomad Incorrect Privilege Assignment vulnerability | introduced 0, fixed 1.10.2 | 1.10.2 | 2025-06-11 |
| [GHSA-c3q9-q986-vrwh](https://github.com/advisories/GHSA-c3q9-q986-vrwh) (CVE-2025-1296) | MODERATE | Nomad is vulnerable to unintentional exposure of the workload identity token and client secret token in audit logs | introduced 0, last_affected 1.9.6 |  | 2025-03-10 |
| [GHSA-hr68-hvgv-xxqf](https://github.com/advisories/GHSA-hr68-hvgv-xxqf) (CVE-2024-12678) | MODERATE | Hashicorp Nomad Incorrect Privilege Assignment vulnerability | introduced 0, fixed 1.9.4 | 1.9.4 | 2024-12-20 |
| [GHSA-2w5v-x29g-jw7j](https://github.com/advisories/GHSA-2w5v-x29g-jw7j) (CVE-2024-10975) | MODERATE | Hashicorp Nomad Incorrect Authorization vulnerability | introduced 0, last_affected 1.9.1 |  | 2024-11-07 |
| [GHSA-25qx-vfw2-fw8r](https://github.com/advisories/GHSA-25qx-vfw2-fw8r) (CVE-2024-7625) | MODERATE | Nomad Vulnerable to Allocation Directory Escape On Non-Existing File Paths Through Archive Unpacking | introduced 0.6.1, fixed 1.6.14 | 1.6.14 | 2024-08-15 |
| [GHSA-25qx-vfw2-fw8r](https://github.com/advisories/GHSA-25qx-vfw2-fw8r) (CVE-2024-7625) | MODERATE | Nomad Vulnerable to Allocation Directory Escape On Non-Existing File Paths Through Archive Unpacking | introduced 1.7.0, fixed 1.7.11 | 1.7.11 | 2024-08-15 |
| [GHSA-25qx-vfw2-fw8r](https://github.com/advisories/GHSA-25qx-vfw2-fw8r) (CVE-2024-7625) | MODERATE | Nomad Vulnerable to Allocation Directory Escape On Non-Existing File Paths Through Archive Unpacking | introduced 1.8.0, fixed 1.8.3 | 1.8.3 | 2024-08-15 |
| [GHSA-5mqx-rpxv-mvxj](https://github.com/advisories/GHSA-5mqx-rpxv-mvxj) (CVE-2024-6717) | HIGH | HashiCorp Nomad is vulnerable to path escape through archive unpacking during migration | introduced 0, fixed 1.8.2 | 1.8.2 | 2024-07-23 |
| [GHSA-c866-8gpw-p3mv](https://github.com/advisories/GHSA-c866-8gpw-p3mv) (CVE-2024-1329) | HIGH | HashiCorp Nomad vulnerable to symlink attacks | introduced 1.5.13, fixed 1.5.14; versions 1.5.13 | 1.5.14 | 2024-02-08 |
| [GHSA-c866-8gpw-p3mv](https://github.com/advisories/GHSA-c866-8gpw-p3mv) (CVE-2024-1329) | HIGH | HashiCorp Nomad vulnerable to symlink attacks | introduced 1.6.0, fixed 1.6.7 | 1.6.7 | 2024-02-08 |
| [GHSA-c866-8gpw-p3mv](https://github.com/advisories/GHSA-c866-8gpw-p3mv) (CVE-2024-1329) | HIGH | HashiCorp Nomad vulnerable to symlink attacks | introduced 1.7.3, fixed 1.7.4; versions 1.7.3 | 1.7.4 | 2024-02-08 |
| [GHSA-v5fm-hr72-27hx](https://github.com/advisories/GHSA-v5fm-hr72-27hx) (CVE-2023-3300) | MODERATE | Nomad Search API Leaks Information About CSI Plugins | introduced 0.11.0, fixed 1.4.11 | 1.4.11 | 2023-07-20 |
| [GHSA-v5fm-hr72-27hx](https://github.com/advisories/GHSA-v5fm-hr72-27hx) (CVE-2023-3300) | MODERATE | Nomad Search API Leaks Information About CSI Plugins | introduced 1.5.0, fixed 1.5.7 | 1.5.7 | 2023-07-20 |
| [GHSA-9jfx-84v9-2rr2](https://github.com/advisories/GHSA-9jfx-84v9-2rr2) (CVE-2023-3299) | LOW | Nomad Caller ACL Token’s Secret ID is Exposed to Sentinel | introduced 1.2.11, fixed 1.4.11 | 1.4.11 | 2023-07-20 |
| [GHSA-9jfx-84v9-2rr2](https://github.com/advisories/GHSA-9jfx-84v9-2rr2) (CVE-2023-3299) | LOW | Nomad Caller ACL Token’s Secret ID is Exposed to Sentinel | introduced 1.5.0, fixed 1.5.7 | 1.5.7 | 2023-07-20 |
| [GHSA-rpvr-38xv-xvxq](https://github.com/advisories/GHSA-rpvr-38xv-xvxq) (CVE-2023-3072) | MODERATE | Nomad ACL Policies without Label are Applied to Unexpected Resources | introduced 0.7.0, fixed 1.4.11 | 1.4.11 | 2023-07-20 |
| [GHSA-rpvr-38xv-xvxq](https://github.com/advisories/GHSA-rpvr-38xv-xvxq) (CVE-2023-3072) | MODERATE | Nomad ACL Policies without Label are Applied to Unexpected Resources | introduced 1.5.0, fixed 1.5.6 | 1.5.6 | 2023-07-20 |
| [GHSA-hhvx-8755-4cvw](https://github.com/advisories/GHSA-hhvx-8755-4cvw) (CVE-2023-1296) | MODERATE | Hashicorp Nomad ACLs Cannot Deny Access to Workload’s Own Variables | introduced 1.4.0, fixed 1.4.6 | 1.4.6 | 2023-07-06 |
| [GHSA-hhvx-8755-4cvw](https://github.com/advisories/GHSA-hhvx-8755-4cvw) (CVE-2023-1296) | MODERATE | Hashicorp Nomad ACLs Cannot Deny Access to Workload’s Own Variables | introduced 1.5.0, fixed 1.5.1; versions 1.5.0 | 1.5.1 | 2023-07-06 |
| [GHSA-f8r8-h93m-mj77](https://github.com/advisories/GHSA-f8r8-h93m-mj77) (CVE-2023-1782) | HIGH | HashiCorp Nomad vulnerable to unauthenticated client agent HTTP request privilege escalation | introduced 1.5.0, fixed 1.5.3 | 1.5.3 | 2023-04-05 |
| [GHSA-rqm8-q8j9-662f](https://github.com/advisories/GHSA-rqm8-q8j9-662f) (CVE-2023-1299) | HIGH | Nomad Job Submitter Privilege Escalation Using Workload Identity | introduced 1.5.0, fixed 1.5.1; versions 1.5.0 | 1.5.1 | 2023-03-14 |
| [GHSA-w479-w22g-cffh](https://github.com/advisories/GHSA-w479-w22g-cffh) (CVE-2023-0821) | MODERATE | Uncontrolled Resource Consumption in Hashicorp Nomad | introduced 1.2.15, fixed 1.2.16 | 1.2.16 | 2023-02-17 |
| [GHSA-w479-w22g-cffh](https://github.com/advisories/GHSA-w479-w22g-cffh) (CVE-2023-0821) | MODERATE | Uncontrolled Resource Consumption in Hashicorp Nomad | introduced 1.3.0, fixed 1.3.9 | 1.3.9 | 2023-02-17 |
| [GHSA-w479-w22g-cffh](https://github.com/advisories/GHSA-w479-w22g-cffh) (CVE-2023-0821) | MODERATE | Uncontrolled Resource Consumption in Hashicorp Nomad | introduced 1.4.0, fixed 1.4.4 | 1.4.4 | 2023-02-17 |
| [GHSA-7wg4-8m5p-hrfg](https://github.com/advisories/GHSA-7wg4-8m5p-hrfg) (CVE-2022-3866) | MODERATE | HashiCorp Nomad vulnerable to non-sensitive metadata exposure | introduced 1.4.0, fixed 1.4.2 | 1.4.2 | 2022-11-10 |
| [GHSA-9fmc-5fq4-5jwh](https://github.com/advisories/GHSA-9fmc-5fq4-5jwh) (CVE-2022-3867) | LOW | HashiCorp Nomad vulnerable to Insufficient Session Expiration | introduced 1.4.0, fixed 1.4.2 | 1.4.2 | 2022-11-10 |
| [GHSA-7v3g-4878-5qrf](https://github.com/advisories/GHSA-7v3g-4878-5qrf) (CVE-2022-41606) | MODERATE | Nomad Panics On Job Submission With Bad Artifact Stanza Source URL | introduced 0, fixed 1.2.13 | 1.2.13 | 2022-10-12 |
| [GHSA-7v3g-4878-5qrf](https://github.com/advisories/GHSA-7v3g-4878-5qrf) (CVE-2022-41606) | MODERATE | Nomad Panics On Job Submission With Bad Artifact Stanza Source URL | introduced 1.3.0, fixed 1.3.6 | 1.3.6 | 2022-10-12 |
| [GHSA-526x-rm7j-v389](https://github.com/advisories/GHSA-526x-rm7j-v389) (CVE-2022-30324) | CRITICAL | Privilege escalation in Hashicorp Nomad | introduced 0.2.0, fixed 1.1.14 | 1.1.14 | 2022-06-03 |
| [GHSA-526x-rm7j-v389](https://github.com/advisories/GHSA-526x-rm7j-v389) (CVE-2022-30324) | CRITICAL | Privilege escalation in Hashicorp Nomad | introduced 1.2.0, fixed 1.2.8 | 1.2.8 | 2022-06-03 |
| [GHSA-526x-rm7j-v389](https://github.com/advisories/GHSA-526x-rm7j-v389) (CVE-2022-30324) | CRITICAL | Privilege escalation in Hashicorp Nomad | introduced 1.3.0, fixed 1.3.1 | 1.3.1 | 2022-06-03 |
| [GHSA-2w2v-xcr9-mj4m](https://github.com/advisories/GHSA-2w2v-xcr9-mj4m) (CVE-2019-12618) | CRITICAL | Hashicorp Nomad Access Control Issues | introduced 0.9.0, fixed 0.9.2 | 0.9.2 | 2022-05-24 |
| [GHSA-3382-r9q8-4hfg](https://github.com/advisories/GHSA-3382-r9q8-4hfg) (CVE-2022-24685) | HIGH | HashiCorp Nomad vulnerable to Allocation of Resources Without Limits or Throttling | introduced 1.0.0, fixed 1.0.17 | 1.0.17 | 2022-03-01 |
| [GHSA-3382-r9q8-4hfg](https://github.com/advisories/GHSA-3382-r9q8-4hfg) (CVE-2022-24685) | HIGH | HashiCorp Nomad vulnerable to Allocation of Resources Without Limits or Throttling | introduced 1.1.0, fixed 1.1.12 | 1.1.12 | 2022-03-01 |
| [GHSA-3382-r9q8-4hfg](https://github.com/advisories/GHSA-3382-r9q8-4hfg) (CVE-2022-24685) | HIGH | HashiCorp Nomad vulnerable to Allocation of Resources Without Limits or Throttling | introduced 1.2.0, fixed 1.2.6 | 1.2.6 | 2022-03-01 |
| [GHSA-wmrx-57hm-mw7r](https://github.com/advisories/GHSA-wmrx-57hm-mw7r) (CVE-2022-24683) | HIGH | Arbitrary file reads in HashiCorp Nomad | introduced 0.9.2, fixed 1.0.18 | 1.0.18 | 2022-02-18 |
| [GHSA-wmrx-57hm-mw7r](https://github.com/advisories/GHSA-wmrx-57hm-mw7r) (CVE-2022-24683) | HIGH | Arbitrary file reads in HashiCorp Nomad | introduced 1.1.0, fixed 1.1.12 | 1.1.12 | 2022-02-18 |
| [GHSA-wmrx-57hm-mw7r](https://github.com/advisories/GHSA-wmrx-57hm-mw7r) (CVE-2022-24683) | HIGH | Arbitrary file reads in HashiCorp Nomad | introduced 1.2.0, fixed 1.2.6 | 1.2.6 | 2022-02-18 |
| [GHSA-6jm6-cmcp-fqjq](https://github.com/advisories/GHSA-6jm6-cmcp-fqjq) (CVE-2022-24684) | MODERATE | Nomad Spread Job Stanza May Trigger Panic in Servers | introduced 0.9.0, fixed 1.0.18 | 1.0.18 | 2022-02-16 |
| [GHSA-6jm6-cmcp-fqjq](https://github.com/advisories/GHSA-6jm6-cmcp-fqjq) (CVE-2022-24684) | MODERATE | Nomad Spread Job Stanza May Trigger Panic in Servers | introduced 1.1.0, fixed 1.1.12 | 1.1.12 | 2022-02-16 |
| [GHSA-6jm6-cmcp-fqjq](https://github.com/advisories/GHSA-6jm6-cmcp-fqjq) (CVE-2022-24684) | MODERATE | Nomad Spread Job Stanza May Trigger Panic in Servers | introduced 1.2.0, fixed 1.2.6 | 1.2.6 | 2022-02-16 |
| [GHSA-5x92-p4p5-33c4](https://github.com/advisories/GHSA-5x92-p4p5-33c4) (CVE-2020-28348) | MODERATE | Path Traversal in HashiCorp Nomad | introduced 0.9.0, fixed 0.10.8 | 0.10.8 | 2022-02-15 |
| [GHSA-5x92-p4p5-33c4](https://github.com/advisories/GHSA-5x92-p4p5-33c4) (CVE-2020-28348) | MODERATE | Path Traversal in HashiCorp Nomad | introduced 0.11.0-beta1, fixed 0.11.7 | 0.11.7 | 2022-02-15 |
| [GHSA-5x92-p4p5-33c4](https://github.com/advisories/GHSA-5x92-p4p5-33c4) (CVE-2020-28348) | MODERATE | Path Traversal in HashiCorp Nomad | introduced 0.12.0-beta1, fixed 0.12.8 | 0.12.8 | 2022-02-15 |
| [GHSA-6hv3-7c34-4hx8](https://github.com/advisories/GHSA-6hv3-7c34-4hx8) (CVE-2019-14802) | MODERATE | Hashicorp Nomad Information Exposure Through Environmental Variables | introduced 0, fixed 0.9.5 | 0.9.5 | 2022-02-15 |
| [GHSA-77cr-6gr8-7rr9](https://github.com/advisories/GHSA-77cr-6gr8-7rr9) (CVE-2020-27195) | CRITICAL | Use After Free in HashiCorp Nomad | introduced 0.9.0, fixed 0.10.6 | 0.10.6 | 2022-02-15 |
| [GHSA-77cr-6gr8-7rr9](https://github.com/advisories/GHSA-77cr-6gr8-7rr9) (CVE-2020-27195) | CRITICAL | Use After Free in HashiCorp Nomad | introduced 0.11.0, fixed 0.11.5 | 0.11.5 | 2022-02-15 |
| [GHSA-77cr-6gr8-7rr9](https://github.com/advisories/GHSA-77cr-6gr8-7rr9) (CVE-2020-27195) | CRITICAL | Use After Free in HashiCorp Nomad | introduced 0.12.0, fixed 0.12.6 | 0.12.6 | 2022-02-15 |
| [GHSA-gwmc-6795-qghj](https://github.com/advisories/GHSA-gwmc-6795-qghj) (CVE-2022-24686) | MODERATE | HashiCorp Nomad Artifact Download Race Condition | introduced 0.3.0, fixed 1.0.18 | 1.0.18 | 2022-02-15 |
| [GHSA-gwmc-6795-qghj](https://github.com/advisories/GHSA-gwmc-6795-qghj) (CVE-2022-24686) | MODERATE | HashiCorp Nomad Artifact Download Race Condition | introduced 1.1.0, fixed 1.1.12 | 1.1.12 | 2022-02-15 |
| [GHSA-gwmc-6795-qghj](https://github.com/advisories/GHSA-gwmc-6795-qghj) (CVE-2022-24686) | MODERATE | HashiCorp Nomad Artifact Download Race Condition | introduced 1.2.0, fixed 1.2.6 | 1.2.6 | 2022-02-15 |
| [GHSA-2jhh-5xm2-j4gf](https://github.com/advisories/GHSA-2jhh-5xm2-j4gf) (CVE-2021-43415) | HIGH | Improper Authentication in HashiCorp Nomad | introduced 0, fixed 1.0.14 | 1.0.14 | 2021-12-10 |
| [GHSA-2jhh-5xm2-j4gf](https://github.com/advisories/GHSA-2jhh-5xm2-j4gf) (CVE-2021-43415) | HIGH | Improper Authentication in HashiCorp Nomad | introduced 1.1.0, fixed 1.1.8 | 1.1.8 | 2021-12-10 |
| [GHSA-2jhh-5xm2-j4gf](https://github.com/advisories/GHSA-2jhh-5xm2-j4gf) (CVE-2021-43415) | HIGH | Improper Authentication in HashiCorp Nomad | introduced 1.2.0, fixed 1.2.1 | 1.2.1 | 2021-12-10 |
| [GHSA-c8x3-rg72-fwwg](https://github.com/advisories/GHSA-c8x3-rg72-fwwg) (CVE-2021-37218) | HIGH | Privilege escalation in Hashicorp Nomad | introduced 0, fixed 1.0.10 | 1.0.10 | 2021-09-08 |
| [GHSA-c8x3-rg72-fwwg](https://github.com/advisories/GHSA-c8x3-rg72-fwwg) (CVE-2021-37218) | HIGH | Privilege escalation in Hashicorp Nomad | introduced 1.1.0, fixed 1.1.4 | 1.1.4 | 2021-09-08 |
| [GHSA-35qp-xq9f-2rjx](https://github.com/advisories/GHSA-35qp-xq9f-2rjx) (CVE-2021-3283) | HIGH | Improper Privilege Management in HashiCorp Nomad | introduced 1.0.0, fixed 1.0.3 | 1.0.3 | 2021-06-24 |
| [GHSA-35qp-xq9f-2rjx](https://github.com/advisories/GHSA-35qp-xq9f-2rjx) (CVE-2021-3283) | HIGH | Improper Privilege Management in HashiCorp Nomad | introduced 0, fixed 0.12.10 | 0.12.10 | 2021-06-24 |
| [GHSA-vf6q-9f2f-mwhv](https://github.com/advisories/GHSA-vf6q-9f2f-mwhv) (CVE-2021-32575) | MODERATE | Improper network isolation in Hashicorp Nomad | introduced 1.0.0, fixed 1.0.5 | 1.0.5 | 2021-06-24 |
| [GHSA-vf6q-9f2f-mwhv](https://github.com/advisories/GHSA-vf6q-9f2f-mwhv) (CVE-2021-32575) | MODERATE | Improper network isolation in Hashicorp Nomad | introduced 0, fixed 0.12.12 | 0.12.12 | 2021-06-24 |
| [GHSA-cj2h-ww36-v932](https://github.com/advisories/GHSA-cj2h-ww36-v932) (CVE-2020-7956) | HIGH | Improper Certificate Validation in HashiCorp Nomad | introduced 0, fixed 0.10.3 | 0.10.3 | 2021-05-18 |
| [GHSA-h43v-26r7-7j4c](https://github.com/advisories/GHSA-h43v-26r7-7j4c) (CVE-2020-7218) | HIGH | Allocation of Resources Without Limits or Throttling in HashiCorp Nomad | introduced 0, fixed 0.10.3 | 0.10.3 | 2021-05-18 |
