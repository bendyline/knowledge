---
id: "ghsa-package-go-github.com-sigstore-gitsign"
title: "github.com/sigstore/gitsign"
aliases:
  - "Go/github.com/sigstore/gitsign"
  - "github.com/sigstore/gitsign (Go)"
  - "pkg:golang/github.com/sigstore/gitsign"
  - "gitsign"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/sigstore/gitsign"
  advisories: 4
  moderate: 3
  low: 1
  latest: "2026-05-08"
---

# github.com/sigstore/gitsign

Security advisories reviewed by GitHub for the Go package github.com/sigstore/gitsign: 4 advisories (3 moderate, 1 low), most recently published 2026-05-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fsigstore%2Fgitsign>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7rmh-48mx-2vwc](https://github.com/advisories/GHSA-7rmh-48mx-2vwc) (CVE-2026-44309) | MODERATE | gitsign verify accepts signatures over go-git-normalized bytes, enabling trust confusion on malformed commits | introduced 0, fixed 0.16.0 | 0.16.0 | 2026-05-08 |
| [GHSA-7c37-gx6w-8vc5](https://github.com/advisories/GHSA-7c37-gx6w-8vc5) (CVE-2026-44310) | MODERATE | gitsign --verify panics on empty-certificate PKCS7 and exits 0, bypassing exit-code callers | introduced 0.4.0, fixed 0.15.0 | 0.15.0 | 2026-05-08 |
| [GHSA-8pmp-678w-c8xx](https://github.com/advisories/GHSA-8pmp-678w-c8xx) (CVE-2024-51746) | LOW | gitsign may use incorrect Rekor entries during verification | introduced 0, fixed 0.11.0 | 0.11.0 | 2024-11-05 |
| [GHSA-xvrc-2wvh-49vc](https://github.com/advisories/GHSA-xvrc-2wvh-49vc) (CVE-2023-47122) | MODERATE | Gitsign's Rekor public keys fetched from upstream API instead of local TUF client. | introduced 0.6.0, fixed 0.8.0 | 0.8.0 | 2023-11-14 |
