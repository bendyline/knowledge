---
id: "ghsa-package-npm-js-toml"
title: "js-toml"
aliases:
  - "npm/js-toml"
  - "js-toml (npm)"
  - "pkg:npm/js-toml"
ghsaPackage:
  ecosystem: "npm"
  name: "js-toml"
  advisories: 4
  moderate: 2
  high: 2
  latest: "2026-11-20"
---

# js-toml

Security advisories reviewed by GitHub for the npm package js-toml: 4 advisories (2 high, 2 moderate), most recently published 2026-11-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=js-toml>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3g82-77xr-68x5](https://github.com/advisories/GHSA-3g82-77xr-68x5) (CVE-2026-63386) | MODERATE | js-toml allows uncontrolled recursion in \`load()\` leading \`RangeError\` (stack exhaustion) on deeply nested input | introduced 0, fixed 1.1.3 | 1.1.3 | 2026-11-20 |
| [GHSA-m34p-749j-x6m6](https://github.com/advisories/GHSA-m34p-749j-x6m6) (CVE-2026-50029) | MODERATE | js-toml has silent type confusion via falsy-primitive duplicate-key bypass | introduced 0, fixed 1.1.2 | 1.1.2 | 2026-06-26 |
| [GHSA-wp3c-266w-4qfq](https://github.com/advisories/GHSA-wp3c-266w-4qfq) (CVE-2026-49293) | HIGH | js-toml vulnerable to CPU exhaustion via O(n^2) BigInt construction on radix-prefixed integer literals | introduced 0, fixed 1.1.2 | 1.1.2 | 2026-06-26 |
| [GHSA-65fc-cr5f-v7r2](https://github.com/advisories/GHSA-65fc-cr5f-v7r2) (CVE-2025-54803) | HIGH | js-toml Prototype Pollution Vulnerability | introduced 0, fixed 1.0.2 | 1.0.2 | 2025-08-04 |
