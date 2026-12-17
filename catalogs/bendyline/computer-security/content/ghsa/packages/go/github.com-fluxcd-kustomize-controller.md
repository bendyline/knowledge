---
id: "ghsa-package-go-github.com-fluxcd-kustomize-controller"
title: "github.com/fluxcd/kustomize-controller"
aliases:
  - "Go/github.com/fluxcd/kustomize-controller"
  - "github.com/fluxcd/kustomize-controller (Go)"
  - "pkg:golang/github.com/fluxcd/kustomize-controller"
  - "kustomize-controller"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/fluxcd/kustomize-controller"
  advisories: 5
  moderate: 1
  high: 2
  critical: 2
  latest: "2022-10-19"
---

# github.com/fluxcd/kustomize-controller

Security advisories reviewed by GitHub for the Go package github.com/fluxcd/kustomize-controller: 5 advisories (2 critical, 2 high, 1 moderate), most recently published 2022-10-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffluxcd%2Fkustomize-controller>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f4p5-x4vc-mh4v](https://github.com/advisories/GHSA-f4p5-x4vc-mh4v) (CVE-2022-39272) | MODERATE | Improper use of metav1.Duration allows for Denial of Service | introduced 0.0.1-alpha-1, fixed 0.29.0 | 0.29.0 | 2022-10-19 |
| [GHSA-7pwf-jg34-hxwp](https://github.com/advisories/GHSA-7pwf-jg34-hxwp) (CVE-2022-24878) | HIGH | Improper path handling in Kustomization files allows for denial of service | introduced 0.16.0, fixed 0.24.0 | 0.24.0 | 2022-05-20 |
| [GHSA-vvmq-fwmg-2gjc](https://github.com/advisories/GHSA-vvmq-fwmg-2gjc) (CVE-2022-24817) | CRITICAL | Improper kubeconfig validation allows arbitrary code execution | introduced 0.1.0, fixed 0.23.0 | 0.23.0 | 2022-05-16 |
| [GHSA-j77r-2fxf-5jrw](https://github.com/advisories/GHSA-j77r-2fxf-5jrw) (CVE-2022-24877) | CRITICAL | Improper path handling in kustomization files allows path traversal | introduced 0, fixed 0.24.0 | 0.24.0 | 2022-05-04 |
| [GHSA-35rf-v2jv-gfg7](https://github.com/advisories/GHSA-35rf-v2jv-gfg7) (CVE-2021-41254) | HIGH | Privilege escalation to cluster admin on multi-tenant environments | introduced 0, fixed 0.15.0 | 0.15.0 | 2021-11-15 |
