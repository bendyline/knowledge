---
id: "ghsa-package-npm-tiny-secp256k1"
title: "tiny-secp256k1"
aliases:
  - "npm/tiny-secp256k1"
  - "tiny-secp256k1 (npm)"
  - "pkg:npm/tiny-secp256k1"
ghsaPackage:
  ecosystem: "npm"
  name: "tiny-secp256k1"
  advisories: 3
  moderate: 1
  high: 2
  latest: "2026-11-19"
---

# tiny-secp256k1

Security advisories reviewed by GitHub for the npm package tiny-secp256k1: 3 advisories (2 high, 1 moderate), most recently published 2026-11-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=tiny-secp256k1>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hj9c-qx2w-g7mh](https://github.com/advisories/GHSA-hj9c-qx2w-g7mh) (CVE-2026-107853) | MODERATE | tiny-secp256k1: Stale buffer after ignored wasm failure accepts invalid infinity tweak | introduced 2.1.0, fixed 2.2.5 | 2.2.5 | 2026-11-19 |
| [GHSA-5vhg-9xg4-cv9m](https://github.com/advisories/GHSA-5vhg-9xg4-cv9m) (CVE-2024-49365) | HIGH | tiny-secp256k1 allows for verify() bypass when running in bundled environment | introduced 0, fixed 1.1.7 | 1.1.7 | 2025-06-30 |
| [GHSA-7mc2-6phr-23xc](https://github.com/advisories/GHSA-7mc2-6phr-23xc) (CVE-2024-49364) | HIGH | tiny-secp256k1 vulnerable to private key extraction when signing a malicious JSON-stringifyable message in bundled environment | introduced 0, fixed 1.1.7 | 1.1.7 | 2025-06-30 |
