---
id: "ghsa-package-maven-com.squareup.wire-wire-runtime"
title: "com.squareup.wire:wire-runtime"
aliases:
  - "Maven/com.squareup.wire:wire-runtime"
  - "com.squareup.wire:wire-runtime (Maven)"
  - "pkg:maven/com.squareup.wire/wire-runtime"
  - "wire-runtime"
ghsaPackage:
  ecosystem: "Maven"
  name: "com.squareup.wire:wire-runtime"
  advisories: 5
  high: 4
  moderate: 1
  latest: "2026-09-17"
---

# com.squareup.wire\:wire-runtime

Security advisories reviewed by GitHub for the Maven package com.squareup.wire\:wire-runtime: 5 advisories (4 high, 1 moderate), most recently published 2026-09-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=com.squareup.wire%3Awire-runtime>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9rm7-3qhh-h2mc](https://github.com/advisories/GHSA-9rm7-3qhh-h2mc) (CVE-2026-63126) | HIGH | Wire: Unauthenticated decoder crash via 32-bit length integer overflow in ByteArrayProtoReader32 (incomplete fix of CVE-2026-45799) | introduced 0, fixed 6.4.5 | 6.4.5 | 2026-09-17 |
| [GHSA-9rm7-3qhh-h2mc](https://github.com/advisories/GHSA-9rm7-3qhh-h2mc) (CVE-2026-63126) | HIGH | Wire: Unauthenticated decoder crash via 32-bit length integer overflow in ByteArrayProtoReader32 (incomplete fix of CVE-2026-45799) | introduced 7.0.0-alpha01, fixed 7.0.0-alpha04 | 7.0.0-alpha04 | 2026-09-17 |
| [GHSA-7xpr-hc2w-34m9](https://github.com/advisories/GHSA-7xpr-hc2w-34m9) (CVE-2026-45799) | HIGH | Wire: skipGroup() missing negative-length check allows 10-byte payload to crash any Wire-decoding service | introduced 0, fixed 6.3.0 | 6.3.0 | 2026-05-19 |
| [GHSA-7xpr-hc2w-34m9](https://github.com/advisories/GHSA-7xpr-hc2w-34m9) (CVE-2026-45799) | HIGH | Wire: skipGroup() missing negative-length check allows 10-byte payload to crash any Wire-decoding service | introduced 7.0.0-alpha01, fixed 7.0.0-alpha03 | 7.0.0-alpha03 | 2026-05-19 |
| [GHSA-pwf9-q62p-v7wc](https://github.com/advisories/GHSA-pwf9-q62p-v7wc) (CVE-2024-58103) | MODERATE | Wire has Uncontrolled Recursion on Nested Groups | introduced 0, fixed 5.2.0 | 5.2.0 | 2025-03-16 |
