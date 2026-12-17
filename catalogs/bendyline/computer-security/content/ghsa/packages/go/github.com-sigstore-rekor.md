---
id: "ghsa-package-go-github.com-sigstore-rekor"
title: "github.com/sigstore/rekor"
aliases:
  - "Go/github.com/sigstore/rekor"
  - "github.com/sigstore/rekor (Go)"
  - "pkg:golang/github.com/sigstore/rekor"
  - "rekor"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/sigstore/rekor"
  advisories: 5
  high: 2
  moderate: 3
  latest: "2026-06-25"
---

# github.com/sigstore/rekor

Security advisories reviewed by GitHub for the Go package github.com/sigstore/rekor: 5 advisories (2 high, 3 moderate), most recently published 2026-06-25. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fsigstore%2Frekor>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-47q9-m4ww-924m](https://github.com/advisories/GHSA-47q9-m4ww-924m) (CVE-2026-48702) | HIGH | Rekor has an OOM Condition due to Unbounded gzip Decompression in Alpine APK Parsing Logic | introduced 0.3.0, fixed 1.5.2 | 1.5.2 | 2026-06-25 |
| [GHSA-4c4x-jm2x-pf9j](https://github.com/advisories/GHSA-4c4x-jm2x-pf9j) (CVE-2026-24117) | MODERATE | Rekor affected by Server-Side Request Forgery (SSRF) via provided public key URL | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-01-22 |
| [GHSA-273p-m2cw-6833](https://github.com/advisories/GHSA-273p-m2cw-6833) (CVE-2026-23831) | MODERATE | Rekor's COSE v0.0.1 entry type nil pointer dereference in Canonicalize via empty Message | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-01-22 |
| [GHSA-frqx-jfcm-6jjr](https://github.com/advisories/GHSA-frqx-jfcm-6jjr) (CVE-2023-33199) | MODERATE | malformed proposed intoto entries can cause a panic | introduced 0, fixed 1.2.0 | 1.2.0 | 2023-05-26 |
| [GHSA-2h5h-59f5-c5x9](https://github.com/advisories/GHSA-2h5h-59f5-c5x9) (CVE-2023-30551) | HIGH | Rekor's compressed archives can result in OOM conditions | introduced 0, fixed 1.1.1 | 1.1.1 | 2023-05-03 |
