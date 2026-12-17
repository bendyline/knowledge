---
id: "ghsa-package-npm-unhead"
title: "unhead"
aliases:
  - "npm/unhead"
  - "unhead (npm)"
  - "pkg:npm/unhead"
ghsaPackage:
  ecosystem: "npm"
  name: "unhead"
  advisories: 4
  low: 2
  moderate: 2
  latest: "2026-04-10"
---

# unhead

Security advisories reviewed by GitHub for the npm package unhead: 4 advisories (2 moderate, 2 low), most recently published 2026-04-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=unhead>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-x7mm-9vvv-64w8](https://github.com/advisories/GHSA-x7mm-9vvv-64w8) | LOW | unhead: Streaming SSR \`streamKey\` injected into inline script without identifier validation | introduced 3.0.0-beta.5, fixed 3.0.1 | 3.0.1 | 2026-04-10 |
| [GHSA-95h2-gj7x-gx9w](https://github.com/advisories/GHSA-95h2-gj7x-gx9w) (CVE-2026-39315) | MODERATE | Unhead has a hasDangerousProtocol() bypass via leading-zero padded HTML entities in useHeadSafe() | introduced 0, fixed 2.1.13 | 2.1.13 | 2026-04-09 |
| [GHSA-5339-hvwr-7582](https://github.com/advisories/GHSA-5339-hvwr-7582) (CVE-2026-31873) | LOW | Unhead Vulnerable to Bypass of URI Scheme Sanitization in makeTagSafe via Case-Sensitivity | introduced 0, fixed 2.1.11 | 2.1.11 | 2026-03-12 |
| [GHSA-g5xx-pwrp-g3fv](https://github.com/advisories/GHSA-g5xx-pwrp-g3fv) (CVE-2026-31860) | MODERATE | Unhead has XSS bypass in \`useHeadSafe\` via attribute name injection and case-sensitive protocol check | introduced 0, fixed 2.1.11 | 2.1.11 | 2026-03-12 |
