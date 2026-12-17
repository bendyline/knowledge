---
id: "ghsa-package-go-github.com-argoproj-argo-workflows"
title: "github.com/argoproj/argo-workflows"
aliases:
  - "Go/github.com/argoproj/argo-workflows"
  - "github.com/argoproj/argo-workflows (Go)"
  - "pkg:golang/github.com/argoproj/argo-workflows"
  - "argo-workflows"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/argoproj/argo-workflows"
  advisories: 5
  high: 4
  moderate: 1
  latest: "2026-08-13"
---

# github.com/argoproj/argo-workflows

Security advisories reviewed by GitHub for the Go package github.com/argoproj/argo-workflows: 5 advisories (4 high, 1 moderate), most recently published 2026-08-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fargoproj%2Fargo-workflows>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-48p8-g2fx-3wwm](https://github.com/advisories/GHSA-48p8-g2fx-3wwm) (CVE-2026-54526) | HIGH | Argo Workflows: ArtifactGC.PodSpecPatch bypasses Strict/Secure template reference allow-list (Incomplete fix for CVE-2026-31892) | introduced 0, last_affected 2.5.3-rc4 |  | 2026-08-13 |
| [GHSA-3wf5-g532-rcrr](https://github.com/advisories/GHSA-3wf5-g532-rcrr) (CVE-2026-31892) | HIGH | Argo Workflows: WorkflowTemplate Security Bypass via podSpecPatch in Strict/Secure Reference Mode | introduced 2.9.0 |  | 2026-03-11 |
| [GHSA-cv78-6m8q-ph82](https://github.com/advisories/GHSA-cv78-6m8q-ph82) (CVE-2026-23960) | HIGH | Argo Workflows affected by stored XSS in the artifact directory listing | introduced 0, last_affected 2.5.3-rc4 |  | 2026-01-21 |
| [GHSA-xrqc-7xgx-c9vh](https://github.com/advisories/GHSA-xrqc-7xgx-c9vh) (CVE-2025-66626) | HIGH | RCE via ZipSlip and symbolic links in argoproj/argo-workflows | introduced 0, last_affected 2.5.3-rc4 |  | 2025-12-09 |
| [GHSA-rc7p-gmvh-xfx2](https://github.com/advisories/GHSA-rc7p-gmvh-xfx2) | MODERATE | Attack on Kubernetes via Misconfigured Argo Workflows | introduced 0 |  | 2021-08-02 |
