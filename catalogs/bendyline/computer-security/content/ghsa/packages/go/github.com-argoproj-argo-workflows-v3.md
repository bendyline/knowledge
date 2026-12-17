---
id: "ghsa-package-go-github.com-argoproj-argo-workflows-v3"
title: "github.com/argoproj/argo-workflows/v3"
aliases:
  - "Go/github.com/argoproj/argo-workflows/v3"
  - "github.com/argoproj/argo-workflows/v3 (Go)"
  - "pkg:golang/github.com/argoproj/argo-workflows/v3"
  - "argo-workflows"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/argoproj/argo-workflows/v3"
  advisories: 25
  high: 17
  moderate: 6
  low: 2
  latest: "2026-08-13"
---

# github.com/argoproj/argo-workflows/v3

Security advisories reviewed by GitHub for the Go package github.com/argoproj/argo-workflows/v3: 25 advisories (17 high, 6 moderate, 2 low), most recently published 2026-08-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fargoproj%2Fargo-workflows%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-48p8-g2fx-3wwm](https://github.com/advisories/GHSA-48p8-g2fx-3wwm) (CVE-2026-54526) | HIGH | Argo Workflows: ArtifactGC.PodSpecPatch bypasses Strict/Secure template reference allow-list (Incomplete fix for CVE-2026-31892) | introduced 0, fixed 3.7.15 | 3.7.15 | 2026-08-13 |
| [GHSA-3775-99mw-8rp4](https://github.com/advisories/GHSA-3775-99mw-8rp4) (CVE-2026-42296) | HIGH | Argo has incomplete fix for CVE-2026-31892: hostNetwork, securityContext, serviceAccountName bypass templateReferencing Strict/Secure | introduced 0, fixed 3.7.14 | 3.7.14 | 2026-05-04 |
| [GHSA-jcc8-g2q4-9fxq](https://github.com/advisories/GHSA-jcc8-g2q4-9fxq) (CVE-2026-42294) | HIGH | Argo Vulnerable to Unauthenticated Memory Exhaustion (DoS) in Webhook Interceptor | introduced 0, fixed 3.7.14 | 3.7.14 | 2026-05-04 |
| [GHSA-5jv8-h7qh-rf5p](https://github.com/advisories/GHSA-5jv8-h7qh-rf5p) (CVE-2026-40886) | HIGH | Argo Workflows: Unchecked annotation parsing in pod informer crashes Argo Workflows Controller | introduced 3.7.0, fixed 3.7.14 | 3.7.14 | 2026-04-23 |
| [GHSA-5jv8-h7qh-rf5p](https://github.com/advisories/GHSA-5jv8-h7qh-rf5p) (CVE-2026-40886) | HIGH | Argo Workflows: Unchecked annotation parsing in pod informer crashes Argo Workflows Controller | introduced 3.6.5, last_affected 3.6.19 |  | 2026-04-23 |
| [GHSA-3wf5-g532-rcrr](https://github.com/advisories/GHSA-3wf5-g532-rcrr) (CVE-2026-31892) | HIGH | Argo Workflows: WorkflowTemplate Security Bypass via podSpecPatch in Strict/Secure Reference Mode | introduced 0, fixed 3.7.11 | 3.7.11 | 2026-03-11 |
| [GHSA-56px-hm34-xqj5](https://github.com/advisories/GHSA-56px-hm34-xqj5) (CVE-2026-28229) | HIGH | Unauthorized access to Argo Workflows Template | introduced 3.7.0, fixed 3.7.11 | 3.7.11 | 2026-03-11 |
| [GHSA-cv78-6m8q-ph82](https://github.com/advisories/GHSA-cv78-6m8q-ph82) (CVE-2026-23960) | HIGH | Argo Workflows affected by stored XSS in the artifact directory listing | introduced 0, fixed 3.6.17 | 3.6.17 | 2026-01-21 |
| [GHSA-cv78-6m8q-ph82](https://github.com/advisories/GHSA-cv78-6m8q-ph82) (CVE-2026-23960) | HIGH | Argo Workflows affected by stored XSS in the artifact directory listing | introduced 3.7.0, fixed 3.7.8 | 3.7.8 | 2026-01-21 |
| [GHSA-xrqc-7xgx-c9vh](https://github.com/advisories/GHSA-xrqc-7xgx-c9vh) (CVE-2025-66626) | HIGH | RCE via ZipSlip and symbolic links in argoproj/argo-workflows | introduced 3.7.0, fixed 3.7.5 | 3.7.5 | 2025-12-09 |
| [GHSA-xrqc-7xgx-c9vh](https://github.com/advisories/GHSA-xrqc-7xgx-c9vh) (CVE-2025-66626) | HIGH | RCE via ZipSlip and symbolic links in argoproj/argo-workflows | introduced 0, fixed 3.6.14 | 3.6.14 | 2025-12-09 |
| [GHSA-c2hv-4pfj-mm2r](https://github.com/advisories/GHSA-c2hv-4pfj-mm2r) (CVE-2025-62157) | HIGH | Argo Workflow may expose artifact repository credentials | introduced 3.7.0, fixed 3.7.3 | 3.7.3 | 2025-10-14 |
| [GHSA-c2hv-4pfj-mm2r](https://github.com/advisories/GHSA-c2hv-4pfj-mm2r) (CVE-2025-62157) | HIGH | Argo Workflow may expose artifact repository credentials | introduced 0, fixed 3.6.12 | 3.6.12 | 2025-10-14 |
| [GHSA-p84v-gxvw-73pf](https://github.com/advisories/GHSA-p84v-gxvw-73pf) (CVE-2025-62156) | HIGH | Argo Workflow has a Zipslip Vulnerability | introduced 0, fixed 3.6.12 | 3.6.12 | 2025-10-14 |
| [GHSA-p84v-gxvw-73pf](https://github.com/advisories/GHSA-p84v-gxvw-73pf) (CVE-2025-62156) | HIGH | Argo Workflow has a Zipslip Vulnerability | introduced 3.7.0, fixed 3.7.3 | 3.7.3 | 2025-10-14 |
| [GHSA-h36c-m3rf-34h9](https://github.com/advisories/GHSA-h36c-m3rf-34h9) (CVE-2024-53862) | MODERATE | Access to Archived Argo Workflows with Fake Token in \`client\` mode | introduced 3.5.7, fixed 3.5.13 | 3.5.13 | 2024-12-02 |
| [GHSA-h36c-m3rf-34h9](https://github.com/advisories/GHSA-h36c-m3rf-34h9) (CVE-2024-53862) | MODERATE | Access to Archived Argo Workflows with Fake Token in \`client\` mode | introduced 3.6.0, fixed 3.6.2 | 3.6.2 | 2024-12-02 |
| [GHSA-ghjw-32xw-ffwr](https://github.com/advisories/GHSA-ghjw-32xw-ffwr) (CVE-2024-47827) | MODERATE | Argo Workflows Controller: Denial of Service via malicious daemon Workflows | introduced 3.6.0-rc1, fixed 3.6.0-rc2; versions 3.6.0-rc1 | 3.6.0-rc2 | 2024-10-28 |
| [GHSA-cmv8-6362-r5w9](https://github.com/advisories/GHSA-cmv8-6362-r5w9) (CVE-2022-29164) | HIGH | Malicious HTML+XHR Artifact Privilege Escalation in Argo Workflows | introduced 2.6.0, fixed 3.2.11 | 3.2.11 | 2022-05-23 |
| [GHSA-cmv8-6362-r5w9](https://github.com/advisories/GHSA-cmv8-6362-r5w9) (CVE-2022-29164) | HIGH | Malicious HTML+XHR Artifact Privilege Escalation in Argo Workflows | introduced 3.3.0, fixed 3.3.5 | 3.3.5 | 2022-05-23 |
| [GHSA-prqf-xr2j-xf65](https://github.com/advisories/GHSA-prqf-xr2j-xf65) | LOW | Potential privilege escalation on Kubernetes \>= v1.19 when the Argo Sever is run with \`--auth-mode=client\` | introduced 3.0.0, fixed 3.0.9 | 3.0.9 | 2021-08-23 |
| [GHSA-prqf-xr2j-xf65](https://github.com/advisories/GHSA-prqf-xr2j-xf65) | LOW | Potential privilege escalation on Kubernetes \>= v1.19 when the Argo Sever is run with \`--auth-mode=client\` | introduced 3.1.0, fixed 3.1.6 | 3.1.6 | 2021-08-23 |
| [GHSA-6c73-2v8x-qpvm](https://github.com/advisories/GHSA-6c73-2v8x-qpvm) | MODERATE | Argo Server TLS requests could be forged by attacker with network access | introduced 3.0.0, fixed 3.0.9 | 3.0.9 | 2021-08-23 |
| [GHSA-6c73-2v8x-qpvm](https://github.com/advisories/GHSA-6c73-2v8x-qpvm) | MODERATE | Argo Server TLS requests could be forged by attacker with network access | introduced 3.1.0, fixed 3.1.6 | 3.1.6 | 2021-08-23 |
| [GHSA-h563-xh25-x54q](https://github.com/advisories/GHSA-h563-xh25-x54q) (CVE-2021-37914) | MODERATE | Workflow re-write vulnerability using input parameter | introduced 3.1.0, fixed 3.1.6 | 3.1.6 | 2021-08-09 |
