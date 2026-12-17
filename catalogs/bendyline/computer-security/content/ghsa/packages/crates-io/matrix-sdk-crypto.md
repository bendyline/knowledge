---
id: "ghsa-package-crates-io-matrix-sdk-crypto"
title: "matrix-sdk-crypto"
aliases:
  - "crates.io/matrix-sdk-crypto"
  - "matrix-sdk-crypto (crates.io)"
  - "pkg:cargo/matrix-sdk-crypto"
ghsaPackage:
  ecosystem: "crates.io"
  name: "matrix-sdk-crypto"
  advisories: 6
  moderate: 6
  latest: "2026-06-04"
---

# matrix-sdk-crypto

Security advisories reviewed by GitHub for the crates.io package matrix-sdk-crypto: 6 advisories (6 moderate), most recently published 2026-06-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=matrix-sdk-crypto>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wfq4-36m3-9g42](https://github.com/advisories/GHSA-wfq4-36m3-9g42) (CVE-2026-45056) | MODERATE | Matrix Rust SDK: Sender-binding gaps in to-device and room-key attribution | introduced 0.12.0, fixed 0.16.1 | 0.16.1 | 2026-06-04 |
| [GHSA-x958-rvg6-956w](https://github.com/advisories/GHSA-x958-rvg6-956w) (CVE-2025-48937) | MODERATE | matrix-sdk-crypto vulnerable to sender of encrypted events being spoofed by homeserver administrator | introduced 0.8.0, fixed 0.11.1 | 0.11.1 | 2025-06-10 |
| [GHSA-r5vf-wf4h-82gg](https://github.com/advisories/GHSA-r5vf-wf4h-82gg) (CVE-2024-52813) | MODERATE | matrix-sdk-crypto missing facility to signal rotation of a verified cryptographic identity | introduced 0, fixed 0.8.0 | 0.8.0 | 2025-01-07 |
| [GHSA-4qg4-cvh2-crgg](https://github.com/advisories/GHSA-4qg4-cvh2-crgg) (CVE-2024-40648) | MODERATE | matrix-sdk-crypto's \`UserIdentity:\:is_verified\` not checking verification status of own user identity while performing the check | introduced 0, fixed 0.7.2 | 0.7.2 | 2024-07-18 |
| [GHSA-9ggc-845v-gcgv](https://github.com/advisories/GHSA-9ggc-845v-gcgv) (CVE-2024-34353) | MODERATE | matrix-sdk-crypto contains a log exposure of private key of the server-side key backup | introduced 0.7.0, fixed 0.7.1; versions 0.7.0 | 0.7.1 | 2024-05-13 |
| [GHSA-vp68-2wrm-69qm](https://github.com/advisories/GHSA-vp68-2wrm-69qm) (CVE-2022-39252) | MODERATE | matrix-sdk-crypto contains potential impersonation via room key forward responses | introduced 0, fixed 0.6.0 | 0.6.0 | 2022-09-30 |
