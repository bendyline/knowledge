---
id: "ghsa-package-go-github.com-argoproj-argo-workflows-v4"
title: "github.com/argoproj/argo-workflows/v4"
aliases:
  - "Go/github.com/argoproj/argo-workflows/v4"
  - "github.com/argoproj/argo-workflows/v4 (Go)"
  - "pkg:golang/github.com/argoproj/argo-workflows/v4"
  - "argo-workflows"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/argoproj/argo-workflows/v4"
  advisories: 9
  high: 8
  low: 1
  latest: "2026-08-13"
---

# github.com/argoproj/argo-workflows/v4

Security advisories reviewed by GitHub for the Go package github.com/argoproj/argo-workflows/v4: 9 advisories (8 high, 1 low), most recently published 2026-08-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fargoproj%2Fargo-workflows%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-48p8-g2fx-3wwm](https://github.com/advisories/GHSA-48p8-g2fx-3wwm) (CVE-2026-54526) | HIGH | Argo Workflows: ArtifactGC.PodSpecPatch bypasses Strict/Secure template reference allow-list (Incomplete fix for CVE-2026-31892) | introduced 4.0.0, fixed 4.0.6 | 4.0.6 | 2026-08-13 |
| [GHSA-7vf8-2cr6-54mf](https://github.com/advisories/GHSA-7vf8-2cr6-54mf) (CVE-2026-42295) | HIGH | Argo vulnerable to exposure of artifact repository credentials | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2026-05-04 |
| [GHSA-3775-99mw-8rp4](https://github.com/advisories/GHSA-3775-99mw-8rp4) (CVE-2026-42296) | HIGH | Argo has incomplete fix for CVE-2026-31892: hostNetwork, securityContext, serviceAccountName bypass templateReferencing Strict/Secure | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2026-05-04 |
| [GHSA-jcc8-g2q4-9fxq](https://github.com/advisories/GHSA-jcc8-g2q4-9fxq) (CVE-2026-42294) | HIGH | Argo Vulnerable to Unauthenticated Memory Exhaustion (DoS) in Webhook Interceptor | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2026-05-04 |
| [GHSA-p4gq-3vxj-f4jq](https://github.com/advisories/GHSA-p4gq-3vxj-f4jq) (CVE-2026-42183) | LOW | Argo Affected by SSO RBAC Delegation Nil Pointer Dereference DoS (gatekeeper.go) | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2026-05-04 |
| [GHSA-xchc-cqwg-g76q](https://github.com/advisories/GHSA-xchc-cqwg-g76q) (CVE-2026-42297) | HIGH | Argo has Missing Authorization in its Sync ConfigMap Provider | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2026-05-04 |
| [GHSA-5jv8-h7qh-rf5p](https://github.com/advisories/GHSA-5jv8-h7qh-rf5p) (CVE-2026-40886) | HIGH | Argo Workflows: Unchecked annotation parsing in pod informer crashes Argo Workflows Controller | introduced 4.0.0, fixed 4.0.5 | 4.0.5 | 2026-04-23 |
| [GHSA-3wf5-g532-rcrr](https://github.com/advisories/GHSA-3wf5-g532-rcrr) (CVE-2026-31892) | HIGH | Argo Workflows: WorkflowTemplate Security Bypass via podSpecPatch in Strict/Secure Reference Mode | introduced 0, fixed 4.0.2 | 4.0.2 | 2026-03-11 |
| [GHSA-56px-hm34-xqj5](https://github.com/advisories/GHSA-56px-hm34-xqj5) (CVE-2026-28229) | HIGH | Unauthorized access to Argo Workflows Template | introduced 0, fixed 4.0.2 | 4.0.2 | 2026-03-11 |
