---
id: "ghsa-package-go-github.com-consensys-gnark-crypto"
title: "github.com/consensys/gnark-crypto"
aliases:
  - "Go/github.com/consensys/gnark-crypto"
  - "github.com/consensys/gnark-crypto (Go)"
  - "pkg:golang/github.com/consensys/gnark-crypto"
  - "gnark-crypto"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/consensys/gnark-crypto"
  advisories: 5
  high: 2
  moderate: 1
  low: 1
  critical: 1
  latest: "2025-10-30"
---

# github.com/consensys/gnark-crypto

Security advisories reviewed by GitHub for the Go package github.com/consensys/gnark-crypto: 5 advisories (1 critical, 2 high, 1 moderate, 1 low), most recently published 2025-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fconsensys%2Fgnark-crypto>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fj2x-735w-74vq](https://github.com/advisories/GHSA-fj2x-735w-74vq) | HIGH | gnark-crypto allows unchecked memory allocation during vector deserialization | introduced 0.9.1, fixed 0.18.1 | 0.18.1 | 2025-10-30 |
| [GHSA-fj2x-735w-74vq](https://github.com/advisories/GHSA-fj2x-735w-74vq) | HIGH | gnark-crypto allows unchecked memory allocation during vector deserialization | introduced 0.19.0, fixed 0.19.2; versions 0.19.0 | 0.19.2 | 2025-10-30 |
| [GHSA-fr8m-434r-g3xp](https://github.com/advisories/GHSA-fr8m-434r-g3xp) (CVE-2023-44273) | MODERATE | gnark-crypto doesn't range check input values during ECDSA and EdDSA signature deserialization | introduced 0, fixed 0.12.0 | 0.12.0 | 2025-10-15 |
| [GHSA-pffg-92cg-xf5c](https://github.com/advisories/GHSA-pffg-92cg-xf5c) | LOW | gnark-crypto's exponentiation in the pairing target group GT using GLV can give incorrect results | introduced 0, fixed 0.12.1 | 0.12.1 | 2023-10-05 |
| [GHSA-9xfq-8j3r-xp5g](https://github.com/advisories/GHSA-9xfq-8j3r-xp5g) (withdrawn) | CRITICAL | Duplicate Advisory: Consensys gnark-crypto allows Signature Malleability | introduced 0, fixed 0.12.0 | 0.12.0 | 2023-09-28 |
