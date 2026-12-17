---
id: "ghsa-package-crates-io-qdrant"
title: "qdrant"
aliases:
  - "crates.io/qdrant"
  - "qdrant (crates.io)"
  - "pkg:cargo/qdrant"
ghsaPackage:
  ecosystem: "crates.io"
  name: "qdrant"
  advisories: 2
  high: 1
  critical: 1
  latest: "2026-02-05"
---

# qdrant

Security advisories reviewed by GitHub for the crates.io package qdrant: 2 advisories (1 critical, 1 high), most recently published 2026-02-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=qdrant>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f632-vm87-2m2f](https://github.com/advisories/GHSA-f632-vm87-2m2f) (CVE-2026-25628) | HIGH | qdrant has arbitrary file write via \`/logger\` endpoint | introduced 1.9.3, fixed 1.15.6 | 1.15.6 | 2026-02-05 |
| [GHSA-xcr2-h8hv-6227](https://github.com/advisories/GHSA-xcr2-h8hv-6227) (CVE-2024-3584) | CRITICAL | qdrant is vulnerable to path traversal due to improper input validation in the \`/collections/\{name\}/snapshots/upload\` endpoint | introduced 1.9.0-dev, fixed 1.9.0; versions 1.9.0-dev | 1.9.0 | 2024-06-02 |
