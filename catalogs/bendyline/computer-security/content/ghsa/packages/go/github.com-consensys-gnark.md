---
id: "ghsa-package-go-github.com-consensys-gnark"
title: "github.com/consensys/gnark"
aliases:
  - "Go/github.com/consensys/gnark"
  - "github.com/consensys/gnark (Go)"
  - "pkg:golang/github.com/consensys/gnark"
  - "gnark"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/consensys/gnark"
  advisories: 9
  high: 4
  moderate: 3
  low: 1
  critical: 1
  latest: "2025-08-29"
---

# github.com/consensys/gnark

Security advisories reviewed by GitHub for the Go package github.com/consensys/gnark: 9 advisories (1 critical, 4 high, 3 moderate, 1 low), most recently published 2025-08-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fconsensys%2Fgnark>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9fvj-xqr2-xwg8](https://github.com/advisories/GHSA-9fvj-xqr2-xwg8) (CVE-2025-58157) | HIGH | gnark affected by denial of service when computing scalar multiplication using fake-GLV algorithm | introduced 0.12.0, fixed 0.13.0; versions 0.12.0 | 0.13.0 | 2025-08-29 |
| [GHSA-95v9-hv42-pwrj](https://github.com/advisories/GHSA-95v9-hv42-pwrj) (CVE-2025-57801) | HIGH | gnark is vulnerable to signature malleability in EdDSA and ECDSA due to missing scalar checks | introduced 0, fixed 0.14.0 | 0.14.0 | 2025-08-22 |
| [GHSA-cph5-3pgr-c82g](https://github.com/advisories/GHSA-cph5-3pgr-c82g) (CVE-2024-50354) | MODERATE | Gnark out-of-memory during deserialization with crafted inputs | introduced 0, fixed 0.11.1 | 0.11.1 | 2024-10-31 |
| [GHSA-q3hw-3gm4-w5cr](https://github.com/advisories/GHSA-q3hw-3gm4-w5cr) (CVE-2024-45039) | MODERATE | gnark's Groth16 commitment extension unsound for more than one commitment | introduced 0, fixed 0.11.0 | 0.11.0 | 2024-09-06 |
| [GHSA-9xcg-3q8v-7fq6](https://github.com/advisories/GHSA-9xcg-3q8v-7fq6) (CVE-2024-45040) | HIGH | gnark commitments to private witnesses in Groth16 as implemented break zero-knowledge property | introduced 0, fixed 0.11.0 | 0.11.0 | 2024-09-06 |
| [GHSA-9xcg-3q8v-7fq6](https://github.com/advisories/GHSA-9xcg-3q8v-7fq6) (CVE-2024-45040) | HIGH | gnark commitments to private witnesses in Groth16 as implemented break zero-knowledge property | introduced 0, fixed 0.11.0 | 0.11.0 | 2024-09-06 |
| [GHSA-rjjm-x32p-m3f7](https://github.com/advisories/GHSA-rjjm-x32p-m3f7) | LOW | gnark's range checker gadget allows wider inputs up to word alignment | introduced 0, fixed 0.9.2 | 0.9.2 | 2023-11-12 |
| [GHSA-7p92-x423-vwj6](https://github.com/advisories/GHSA-7p92-x423-vwj6) | CRITICAL | Plonk verifier KZG multi point verification | introduced 0, fixed 0.9.1 | 0.9.1 | 2023-10-17 |
| [GHSA-498w-5j49-vqjg](https://github.com/advisories/GHSA-498w-5j49-vqjg) (CVE-2023-44378) | MODERATE | gnark unsoundness in variable comparison / non-unique binary decomposition | introduced 0, fixed 0.9.0 | 0.9.0 | 2023-10-04 |
