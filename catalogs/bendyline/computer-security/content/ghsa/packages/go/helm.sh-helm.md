---
id: "ghsa-package-go-helm.sh-helm"
title: "helm.sh/helm"
aliases:
  - "Go/helm.sh/helm"
  - "helm.sh/helm (Go)"
  - "pkg:golang/helm.sh/helm"
  - "helm"
ghsaPackage:
  ecosystem: "Go"
  name: "helm.sh/helm"
  advisories: 7
  critical: 2
  moderate: 1
  low: 4
  latest: "2022-05-24"
---

# helm.sh/helm

Security advisories reviewed by GitHub for the Go package helm.sh/helm: 7 advisories (2 critical, 1 moderate, 4 low), most recently published 2022-05-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=helm.sh%2Fhelm>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p5pc-m4q7-7qm9](https://github.com/advisories/GHSA-p5pc-m4q7-7qm9) (CVE-2019-18658) | CRITICAL | Helm Unsafe Link Following | introduced 2.0.0, fixed 2.15.2 | 2.15.2 | 2022-05-24 |
| [GHSA-x6r5-vxfg-gq3v](https://github.com/advisories/GHSA-x6r5-vxfg-gq3v) (CVE-2019-1010275) | CRITICAL | Helm Improper Certificate Validation | introduced 0, fixed 2.7.2 | 2.7.2 | 2022-05-24 |
| [GHSA-xrxm-mvqm-r553](https://github.com/advisories/GHSA-xrxm-mvqm-r553) (CVE-2019-1000008) | MODERATE | Helm Path Traversal | introduced 2.0.0, fixed 2.12.2 | 2.12.2 | 2022-05-14 |
| [GHSA-c52f-pq47-2r9j](https://github.com/advisories/GHSA-c52f-pq47-2r9j) (CVE-2020-15187) | LOW | plugin.yaml file allows for duplicate entries in helm | introduced 2.0.0, fixed 2.16.11 | 2.16.11 | 2021-05-24 |
| [GHSA-m54r-vrmv-hw33](https://github.com/advisories/GHSA-m54r-vrmv-hw33) (CVE-2020-15186) | LOW | Improper Sanitizing of plugin names in helm | introduced 0, fixed 2.16.11 | 2.16.11 | 2021-05-24 |
| [GHSA-jm56-5h66-w453](https://github.com/advisories/GHSA-jm56-5h66-w453) (CVE-2020-15185) | LOW | Repository index file allows for duplicates of the same chart entry in helm | introduced 0, fixed 2.16.11 | 2.16.11 | 2021-05-24 |
| [GHSA-9vp5-m38w-j776](https://github.com/advisories/GHSA-9vp5-m38w-j776) (CVE-2020-15184) | LOW | Aliases are never checked in helm | introduced 0, fixed 2.16.11 | 2.16.11 | 2021-05-24 |
