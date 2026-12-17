---
id: "ghsa-package-crates-io-rustfs"
title: "rustfs"
aliases:
  - "crates.io/rustfs"
  - "rustfs (crates.io)"
  - "pkg:cargo/rustfs"
ghsaPackage:
  ecosystem: "crates.io"
  name: "rustfs"
  advisories: 13
  high: 5
  moderate: 5
  critical: 2
  low: 1
  latest: "2026-05-05"
---

# rustfs

Security advisories reviewed by GitHub for the crates.io package rustfs: 13 advisories (2 critical, 5 high, 5 moderate, 1 low), most recently published 2026-05-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=rustfs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mm2q-qcmx-gw4w](https://github.com/advisories/GHSA-mm2q-qcmx-gw4w) | HIGH | RustFS: ListServiceAccount authorizes against wrong admin action, enabling cross-user enumeration and root service account takeover | introduced 0, fixed 1.0.0-alpha.98 | 1.0.0-alpha.98 | 2026-05-05 |
| [GHSA-pfcq-4gjr-6gjm](https://github.com/advisories/GHSA-pfcq-4gjr-6gjm) (CVE-2026-40937) | HIGH | RustFS: Missing admin authorization on notification target endpoints allows unauthenticated configuration of event webhooks | introduced 0, last_affected 0.0.2 |  | 2026-04-22 |
| [GHSA-mx42-j6wv-px98](https://github.com/advisories/GHSA-mx42-j6wv-px98) (CVE-2026-39360) | MODERATE | RustFS has an authorization bypass in multipart UploadPartCopy enables cross-bucket object exfiltration | introduced 0, last_affected 0.0.2 |  | 2026-04-08 |
| [GHSA-v9fg-3cr2-277j](https://github.com/advisories/GHSA-v9fg-3cr2-277j) (CVE-2026-27822) | CRITICAL | Rust has Critical Stored XSS in Preview Modal, leading to Administrative Account Takeover | introduced 0, fixed 1.0.0-alpha.83 | 1.0.0-alpha.83 | 2026-02-25 |
| [GHSA-w5fh-f8xh-5x3p](https://github.com/advisories/GHSA-w5fh-f8xh-5x3p) (CVE-2026-27607) | HIGH | RustFS: Missing Post Policy Validation leads to Arbitrary Object Write | introduced 1.0.0-alpha.56, fixed 1.0.0-alpha.83 | 1.0.0-alpha.83 | 2026-02-25 |
| [GHSA-r54g-49rx-98cr](https://github.com/advisories/GHSA-r54g-49rx-98cr) (CVE-2026-24762) | MODERATE | RustFS Logs Sensitive Credentials in Plaintext | introduced 1.0.0-alpha.13, fixed 1.0.0-alpha.82 | 1.0.0-alpha.82 | 2026-02-03 |
| [GHSA-fc6g-2gcp-2qrq](https://github.com/advisories/GHSA-fc6g-2gcp-2qrq) (CVE-2026-21862) | HIGH | RustFS has SourceIp bypass via spoofed X-Forwarded-For/Real-IP headers | introduced 0, fixed 1.0.0-alpha.78 | 1.0.0-alpha.78 | 2026-02-03 |
| [GHSA-333v-68xh-8mmq](https://github.com/advisories/GHSA-333v-68xh-8mmq) (CVE-2026-22782) | LOW | RustFS's RPC signature verification logs shared secret | introduced 1.0.0-alpha.1, fixed 1.0.0-alpha.80 | 1.0.0-alpha.80 | 2026-01-16 |
| [GHSA-xgr5-qc6w-vcg9](https://github.com/advisories/GHSA-xgr5-qc6w-vcg9) (CVE-2026-22043) | MODERATE | RustFS has IAM deny_only Short-Circuit that Allows Privilege Escalation via Service Account Minting | introduced 1.0.0-alpha.13, fixed 1.0.0-alpha.79 | 1.0.0-alpha.79 | 2026-01-08 |
| [GHSA-vcwh-pff9-64cc](https://github.com/advisories/GHSA-vcwh-pff9-64cc) (CVE-2026-22042) | MODERATE | RustFS has IAM Incorrect Authorization in ImportIam that Allows Privilege Escalation | introduced 0, fixed 1.0.0-alpha.79 | 1.0.0-alpha.79 | 2026-01-08 |
| [GHSA-gw2x-q739-qhcr](https://github.com/advisories/GHSA-gw2x-q739-qhcr) (CVE-2025-69255) | MODERATE | RustFS gRPC GetMetrics deserialization panic enables remote DoS | introduced 1.0.0-alpha.13, fixed 1.0.0-alpha.78 | 1.0.0-alpha.78 | 2026-01-07 |
| [GHSA-pq29-69jg-9mxc](https://github.com/advisories/GHSA-pq29-69jg-9mxc) (CVE-2025-68705) | HIGH | RustFS Path Traversal Vulnerability | introduced 1.0.0-alpha.13, fixed 1.0.0-alpha.79 | 1.0.0-alpha.79 | 2026-01-07 |
| [GHSA-h956-rh7x-ppgj](https://github.com/advisories/GHSA-h956-rh7x-ppgj) (CVE-2025-68926) | CRITICAL | RustFS has a gRPC Hardcoded Token Authentication Bypass | introduced 1.0.0-alpha.13, fixed 1.0.0-alpha.78 | 1.0.0-alpha.78 | 2025-12-30 |
