---
id: "ghsa-package-go-github.com-free5gc-ausf"
title: "github.com/free5gc/ausf"
aliases:
  - "Go/github.com/free5gc/ausf"
  - "github.com/free5gc/ausf (Go)"
  - "pkg:golang/github.com/free5gc/ausf"
  - "ausf"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/free5gc/ausf"
  advisories: 4
  low: 1
  high: 2
  moderate: 1
  latest: "2026-08-28"
---

# github.com/free5gc/ausf

Security advisories reviewed by GitHub for the Go package github.com/free5gc/ausf: 4 advisories (2 high, 1 moderate, 1 low), most recently published 2026-08-28. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffree5gc%2Fausf>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fp46-6vfw-gc9c](https://github.com/advisories/GHSA-fp46-6vfw-gc9c) (CVE-2026-55785) | LOW | free5GC AUSF uses non-constant-time authentication comparisons and logs XRES\* in 5G-AKA | introduced 0, fixed 1.4.5 | 1.4.5 | 2026-08-28 |
| [GHSA-334q-h5g3-fpxv](https://github.com/advisories/GHSA-334q-h5g3-fpxv) (CVE-2026-55784) | HIGH | free5GC AUSF authentication contexts can be overwritten by concurrent requests for the same SUPI | introduced 0, last_affected 1.4.4 |  | 2026-08-28 |
| [GHSA-qj55-47fp-p62j](https://github.com/advisories/GHSA-qj55-47fp-p62j) (CVE-2026-53551) | MODERATE | free5GC AUSF: null byte injection in supiOrSuci causes HTTP 500 internal service failure | introduced 0, fixed 1.4.5 | 1.4.5 | 2026-07-31 |
| [GHSA-4jrw-92fg-4jwx](https://github.com/advisories/GHSA-4jrw-92fg-4jwx) (CVE-2026-33063) | HIGH | free5GC AUSF UE Authentication Panic on Nil SuciSupiMap Interface Conversion | introduced 0, fixed 1.4.2 | 1.4.2 | 2026-03-18 |
