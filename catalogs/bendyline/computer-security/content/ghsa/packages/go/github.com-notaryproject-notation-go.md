---
id: "ghsa-package-go-github.com-notaryproject-notation-go"
title: "github.com/notaryproject/notation-go"
aliases:
  - "Go/github.com/notaryproject/notation-go"
  - "github.com/notaryproject/notation-go (Go)"
  - "pkg:golang/github.com/notaryproject/notation-go"
  - "notation-go"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/notaryproject/notation-go"
  advisories: 4
  moderate: 1
  low: 1
  high: 2
  latest: "2025-01-13"
---

# github.com/notaryproject/notation-go

Security advisories reviewed by GitHub for the Go package github.com/notaryproject/notation-go: 4 advisories (2 high, 1 moderate, 1 low), most recently published 2025-01-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fnotaryproject%2Fnotation-go>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-45v3-38pc-874v](https://github.com/advisories/GHSA-45v3-38pc-874v) (CVE-2024-56138) | MODERATE | notation-go's timestamp signature generation lacks certificate revocation check | introduced 1.2.0-beta.1, fixed 1.3.0-rc.2 | 1.3.0-rc.2 | 2025-01-13 |
| [GHSA-qjh3-4j3h-vmwp](https://github.com/advisories/GHSA-qjh3-4j3h-vmwp) (CVE-2024-51491) | LOW | notation-go has an OS error when setting CRL cache leads to denial of signature verification | introduced 1.3.0-rc.1, fixed 1.3.0-rc.2; versions 1.3.0-rc.1 | 1.3.0-rc.2 | 2025-01-13 |
| [GHSA-xhg5-42rf-296r](https://github.com/advisories/GHSA-xhg5-42rf-296r) (CVE-2023-33959) | HIGH | notation-go's verification bypass can cause users to verify the wrong artifact | introduced 0, fixed 1.0.0-rc.6 | 1.0.0-rc.6 | 2023-06-06 |
| [GHSA-87x9-7grx-m28v](https://github.com/advisories/GHSA-87x9-7grx-m28v) (CVE-2023-25656) | HIGH | notation-go has excessive memory allocation on verification | introduced 0, fixed 1.0.0-rc.3 | 1.0.0-rc.3 | 2023-02-22 |
