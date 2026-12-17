---
id: "ghsa-package-rubygems-json"
title: "json"
aliases:
  - "RubyGems/json"
  - "json (RubyGems)"
  - "pkg:gem/json"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "json"
  advisories: 13
  moderate: 2
  low: 2
  high: 9
  latest: "2026-12-01"
---

# json

Security advisories reviewed by GitHub for the RubyGems package json: 13 advisories (9 high, 2 moderate, 2 low), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=json>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cjpr-jw2g-fw99](https://github.com/advisories/GHSA-cjpr-jw2g-fw99) (CVE-2026-141523) | MODERATE | Ruby JSON: Out of Bound Write in parser when \`allow_control_characters: true\` is enabled | introduced 2.18.0, fixed 2.18.2 | 2.18.2 | 2026-12-01 |
| [GHSA-cjpr-jw2g-fw99](https://github.com/advisories/GHSA-cjpr-jw2g-fw99) (CVE-2026-141523) | MODERATE | Ruby JSON: Out of Bound Write in parser when \`allow_control_characters: true\` is enabled | introduced 2.19.0, fixed 2.19.3 | 2.19.3 | 2026-12-01 |
| [GHSA-9hj4-r449-hfvc](https://github.com/advisories/GHSA-9hj4-r449-hfvc) (CVE-2026-71847) | LOW | Ruby JSON: JSON:\:ResumableParser#partial_value dereferences a freed input buffer and crashes on truncated duplicate-key streams | introduced 2.20.0, fixed 2.21.2 | 2.21.2 | 2026-08-07 |
| [GHSA-x2f5-4prf-w687](https://github.com/advisories/GHSA-x2f5-4prf-w687) (CVE-2026-54696) | LOW | Ruby json: JSON generator heap buffer overflow when streaming to an IO | introduced 2.9.0, fixed 2.19.9 | 2.19.9 | 2026-07-23 |
| [GHSA-3m6g-2423-7cp3](https://github.com/advisories/GHSA-3m6g-2423-7cp3) (CVE-2026-33210) | HIGH | Ruby JSON has a format string injection vulnerability | introduced 2.19.0, fixed 2.19.2 | 2.19.2 | 2026-03-19 |
| [GHSA-3m6g-2423-7cp3](https://github.com/advisories/GHSA-3m6g-2423-7cp3) (CVE-2026-33210) | HIGH | Ruby JSON has a format string injection vulnerability | introduced 2.16.0, fixed 2.17.1.2 | 2.17.1.2 | 2026-03-19 |
| [GHSA-3m6g-2423-7cp3](https://github.com/advisories/GHSA-3m6g-2423-7cp3) (CVE-2026-33210) | HIGH | Ruby JSON has a format string injection vulnerability | introduced 2.14.0, fixed 2.15.2.1 | 2.15.2.1 | 2026-03-19 |
| [GHSA-3m6g-2423-7cp3](https://github.com/advisories/GHSA-3m6g-2423-7cp3) (CVE-2026-33210) | HIGH | Ruby JSON has a format string injection vulnerability | introduced 2.18.0, fixed 2.18.3 | 2.18.3 | 2026-03-19 |
| [GHSA-9m3q-rhmv-5q44](https://github.com/advisories/GHSA-9m3q-rhmv-5q44) (CVE-2025-27788) | HIGH | Out-of-bounds Read in Ruby JSON Parser | introduced 2.10.0, fixed 2.10.2 | 2.10.2 | 2025-03-12 |
| [GHSA-jphg-qwrw-7w9g](https://github.com/advisories/GHSA-jphg-qwrw-7w9g) (CVE-2020-10663) | HIGH | Unsafe object creation in json RubyGem | introduced 0, fixed 2.3.0 | 2.3.0 | 2020-07-27 |
| [GHSA-x457-cw4h-hq5f](https://github.com/advisories/GHSA-x457-cw4h-hq5f) (CVE-2013-0269) | HIGH | JSON gem has Improper Input Validation vulnerability | introduced 0, fixed 1.5.5 | 1.5.5 | 2017-10-24 |
| [GHSA-x457-cw4h-hq5f](https://github.com/advisories/GHSA-x457-cw4h-hq5f) (CVE-2013-0269) | HIGH | JSON gem has Improper Input Validation vulnerability | introduced 1.6.0, fixed 1.6.8 | 1.6.8 | 2017-10-24 |
| [GHSA-x457-cw4h-hq5f](https://github.com/advisories/GHSA-x457-cw4h-hq5f) (CVE-2013-0269) | HIGH | JSON gem has Improper Input Validation vulnerability | introduced 1.7.0, fixed 1.7.7 | 1.7.7 | 2017-10-24 |
