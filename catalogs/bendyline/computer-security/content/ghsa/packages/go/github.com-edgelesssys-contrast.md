---
id: "ghsa-package-go-github.com-edgelesssys-contrast"
title: "github.com/edgelesssys/contrast"
aliases:
  - "Go/github.com/edgelesssys/contrast"
  - "github.com/edgelesssys/contrast (Go)"
  - "pkg:golang/github.com/edgelesssys/contrast"
  - "contrast"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/edgelesssys/contrast"
  advisories: 9
  moderate: 2
  low: 2
  high: 5
  latest: "2026-07-01"
---

# github.com/edgelesssys/contrast

Security advisories reviewed by GitHub for the Go package github.com/edgelesssys/contrast: 9 advisories (5 high, 2 moderate, 2 low), most recently published 2026-07-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fedgelesssys%2Fcontrast>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3ccm-4qq2-5wrp](https://github.com/advisories/GHSA-3ccm-4qq2-5wrp) | MODERATE | Constrata's coordinator transit engine \`ciphertextContainer.UnmarshalJSON\` panics on attacker-controlled short ciphertexts | introduced 0, fixed 1.21.0 | 1.21.0 | 2026-07-01 |
| [GHSA-6c87-g9pw-78fx](https://github.com/advisories/GHSA-6c87-g9pw-78fx) | LOW | Contrast's Imagepuller registryFor uses unanchored suffix matching, leaking auth credentials and trusted CA configuration to sibling-domain registries | introduced 0, fixed 1.21.0 | 1.21.0 | 2026-07-01 |
| [GHSA-rh99-wc69-c255](https://github.com/advisories/GHSA-rh99-wc69-c255) | HIGH | Contras Affected by CopyFile Policy Subversion via Symlinks | introduced 0, fixed 1.19.1 | 1.19.1 | 2026-04-30 |
| [GHSA-g9ww-x58f-9g6m](https://github.com/advisories/GHSA-g9ww-x58f-9g6m) | HIGH | Contrast BadAML injection allows arbitrary code execution | introduced 0, fixed 1.18.0 | 1.18.0 | 2026-03-26 |
| [GHSA-f5p4-p5q5-jv3h](https://github.com/advisories/GHSA-f5p4-p5q5-jv3h) | MODERATE | Contrast has insecure LUKS2 persistent storage partitions may be opened and used | introduced 0, fixed 1.12.1 | 1.12.1 | 2025-10-28 |
| [GHSA-vxg3-w9rv-rhr2](https://github.com/advisories/GHSA-vxg3-w9rv-rhr2) | HIGH | Contrast leaks workload secrets to logs on INFO level | introduced 1.9.0, fixed 1.12.2 | 1.12.2 | 2025-08-28 |
| [GHSA-phhq-63jg-fp7r](https://github.com/advisories/GHSA-phhq-63jg-fp7r) | LOW | Contrast vulnerability allows arbitrary host data Injection into container VOLUME mount points | introduced 0, fixed 1.9.1 | 1.9.1 | 2025-07-09 |
| [GHSA-h5f8-crrq-4pw8](https://github.com/advisories/GHSA-h5f8-crrq-4pw8) | HIGH | Contrast workload secrets leak to logs on INFO level | introduced 0, fixed 1.8.1 | 1.8.1 | 2025-05-28 |
| [GHSA-vqv5-385r-2hf8](https://github.com/advisories/GHSA-vqv5-385r-2hf8) | HIGH | Contrast's unauthenticated recovery allows Coordinator impersonation | introduced 0, fixed 1.4.1 | 1.4.1 | 2025-02-05 |
