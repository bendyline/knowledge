---
id: "ghsa-package-go-github.com-refraction-networking-utls"
title: "github.com/refraction-networking/utls"
aliases:
  - "Go/github.com/refraction-networking/utls"
  - "github.com/refraction-networking/utls (Go)"
  - "pkg:golang/github.com/refraction-networking/utls"
  - "utls"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/refraction-networking/utls"
  advisories: 3
  low: 2
  moderate: 1
  latest: "2026-02-18"
---

# github.com/refraction-networking/utls

Security advisories reviewed by GitHub for the Go package github.com/refraction-networking/utls: 3 advisories (1 moderate, 2 low), most recently published 2026-02-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Frefraction-networking%2Futls>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rrxv-pmq9-x67r](https://github.com/advisories/GHSA-rrxv-pmq9-x67r) (CVE-2026-26995) | LOW | uTLS has a fingerprint vulnerability from missing padding extension for Chrome 120 | introduced 1.6.0, fixed 1.8.2 | 1.8.2 | 2026-02-18 |
| [GHSA-7m29-f4hw-g2vx](https://github.com/advisories/GHSA-7m29-f4hw-g2vx) (CVE-2026-27017) | LOW | uTLS has a fingerprint vulnerability from GREASE ECH mismatch for Chrome parrots | introduced 1.6.0, fixed 1.8.1 | 1.8.1 | 2026-02-18 |
| [GHSA-pmc3-p9hx-jq96](https://github.com/advisories/GHSA-pmc3-p9hx-jq96) (CVE-2026-26994) | MODERATE | uTLS ServerHellos are accepted without checking TLS 1.3 downgrade canaries | introduced 0, fixed 1.7.0 | 1.7.0 | 2025-04-23 |
