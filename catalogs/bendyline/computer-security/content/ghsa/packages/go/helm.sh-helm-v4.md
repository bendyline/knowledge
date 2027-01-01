---
id: "ghsa-package-go-helm.sh-helm-v4"
title: "helm.sh/helm/v4"
aliases:
  - "Go/helm.sh/helm/v4"
  - "helm.sh/helm/v4 (Go)"
  - "pkg:golang/helm.sh/helm/v4"
  - "helm"
ghsaPackage:
  ecosystem: "Go"
  name: "helm.sh/helm/v4"
  advisories: 4
  moderate: 2
  high: 2
  latest: "2026-07-17"
---

# helm.sh/helm/v4

Security advisories reviewed by GitHub for the Go package helm.sh/helm/v4: 4 advisories (2 high, 2 moderate), most recently published 2026-07-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=helm.sh%2Fhelm%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5gjx-96wq-c8r2](https://github.com/advisories/GHSA-5gjx-96wq-c8r2) (CVE-2026-63308) | MODERATE | Helm Files.Lines can fail chart rendering when a chart file is empty | introduced 4.0.0-alpha.1, fixed 4.3.0 | 4.3.0 | 2026-07-17 |
| [GHSA-hr2v-4r36-88hr](https://github.com/advisories/GHSA-hr2v-4r36-88hr) (CVE-2026-35206) | MODERATE | Helm Chart extraction output directory collapse via \`Chart.yaml\` name dot-segment | introduced 0, fixed 4.1.4 | 4.1.4 | 2026-04-10 |
| [GHSA-q5jf-9vfq-h4h7](https://github.com/advisories/GHSA-q5jf-9vfq-h4h7) (CVE-2026-35205) | HIGH | Helm's plugin verification fails open when .prov is missing, allowing unsigned plugin install | introduced 4.0.0, fixed 4.1.4 | 4.1.4 | 2026-04-10 |
| [GHSA-vmx8-mqv2-9gmg](https://github.com/advisories/GHSA-vmx8-mqv2-9gmg) (CVE-2026-35204) | HIGH | Helm has a path traversal in plugin metadata version enables arbitrary file write outside Helm plugin directory | introduced 4.0.0, fixed 4.1.4 | 4.1.4 | 2026-04-10 |
