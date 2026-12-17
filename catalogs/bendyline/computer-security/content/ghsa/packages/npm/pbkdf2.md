---
id: "ghsa-package-npm-pbkdf2"
title: "pbkdf2"
aliases:
  - "npm/pbkdf2"
  - "pbkdf2 (npm)"
  - "pkg:npm/pbkdf2"
ghsaPackage:
  ecosystem: "npm"
  name: "pbkdf2"
  advisories: 3
  moderate: 1
  critical: 2
  latest: "2026-10-06"
---

# pbkdf2

Security advisories reviewed by GitHub for the npm package pbkdf2: 3 advisories (2 critical, 1 moderate), most recently published 2026-10-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=pbkdf2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-477h-4r7f-fvrx](https://github.com/advisories/GHSA-477h-4r7f-fvrx) (CVE-2026-102414) | MODERATE | pbkdf2 rehashes long passwords on every iteration, enabling denial of service | introduced 0, fixed 3.1.7 | 3.1.7 | 2026-10-06 |
| [GHSA-v62p-rq8g-8h59](https://github.com/advisories/GHSA-v62p-rq8g-8h59) (CVE-2025-6547) | CRITICAL | pbkdf2 silently disregards Uint8Array input, returning static keys | introduced 1.0.0, fixed 3.1.3 | 3.1.3 | 2025-06-23 |
| [GHSA-h7cp-r72f-jxh6](https://github.com/advisories/GHSA-h7cp-r72f-jxh6) (CVE-2025-6545) | CRITICAL | pbkdf2 returns predictable uninitialized/zero-filled memory for non-normalized or unimplemented algos | introduced 3.0.10, fixed 3.1.3 | 3.1.3 | 2025-06-23 |
