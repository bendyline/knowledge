---
id: "ghsa-package-crates-io-zip"
title: "zip"
aliases:
  - "crates.io/zip"
  - "zip (crates.io)"
  - "pkg:cargo/zip"
ghsaPackage:
  ecosystem: "crates.io"
  name: "zip"
  advisories: 6
  high: 4
  moderate: 1
  critical: 1
  latest: "2026-10-29"
---

# zip

Security advisories reviewed by GitHub for the crates.io package zip: 6 advisories (1 critical, 4 high, 1 moderate), most recently published 2026-10-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=zip>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9hj8-73fh-9963](../../2026/10/GHSA-9hj8-73fh-9963.md) (CVE-2026-115907) | HIGH | zip: legacy Shrink/Reduce/Implode decoder: denial of service from attacker-controlled ZIP64 uncompressed size | introduced 5.1.0, fixed 9.0.0 | 9.0.0 | 2026-10-29 |
| [GHSA-hjqx-j4rw-g7xv](../../2026/10/GHSA-hjqx-j4rw-g7xv.md) (CVE-2026-115908) | HIGH | zip: Arbitrary file write outside the extraction directory, because ZipArchive:\:extract validates symlink targets lexically. | introduced 7.2.0, fixed 9.0.0 | 9.0.0 | 2026-10-29 |
| [GHSA-8hxf-qr8p-62x4](https://github.com/advisories/GHSA-8hxf-qr8p-62x4) (CVE-2026-115906) | MODERATE | zip: AES Entry HMAC Authentication Bypass on Premature EOF | introduced 0.6.0, fixed 9.0.0 | 9.0.0 | 2026-10-29 |
| [GHSA-q7v9-x93c-xqv3](../../2026/10/GHSA-q7v9-x93c-xqv3.md) (CVE-2026-115909) | HIGH | zip: Unbounded Symlink-Target Handling Can Abort Or Exhaust Memory During Extraction | introduced 1.3.0, fixed 9.0.0 | 9.0.0 | 2026-10-29 |
| [GHSA-m665-v7pm-7grj](../../2026/10/GHSA-m665-v7pm-7grj.md) (CVE-2026-115905) | CRITICAL | zip: Critical Parser Differential & Security Control Bypass via Dual-Header Inconsistencies (Zip Cloaking) Leading to Arbitrary File Overwrite & RCE | introduced 0, fixed 9.0.5 | 9.0.5 | 2026-10-28 |
| [GHSA-94vh-gphv-8pm8](https://github.com/advisories/GHSA-94vh-gphv-8pm8) (CVE-2025-29787) | HIGH | zip Incorrectly Canonicalizes Paths during Archive Extraction Leading to Arbitrary File Write | introduced 1.3.0, fixed 2.3.0 | 2.3.0 | 2025-03-17 |
