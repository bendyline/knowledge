---
id: "ghsa-package-pypi-soupsieve"
title: "soupsieve"
aliases:
  - "PyPI/soupsieve"
  - "soupsieve (PyPI)"
  - "pkg:pypi/soupsieve"
ghsaPackage:
  ecosystem: "PyPI"
  name: "soupsieve"
  advisories: 8
  high: 4
  moderate: 4
  latest: "2026-11-13"
---

# soupsieve

Security advisories reviewed by GitHub for the PyPI package soupsieve: 8 advisories (4 high, 4 moderate), most recently published 2026-11-13. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=soupsieve>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6655-6qjp-jx7x](../../2026/11/GHSA-6655-6qjp-jx7x.md) (CVE-2026-126191) | HIGH | Soup Sieve: Exponential ReDoS in selector compilation via \\9-run in CSS_ESCAPES/IDENTIFIER | introduced 0, fixed 3.0.2 | 3.0.2 | 2026-11-13 |
| [GHSA-7g44-g9rc-x53w](https://github.com/advisories/GHSA-7g44-g9rc-x53w) (CVE-2026-126193) | MODERATE | Soup Sieve: Uncontrolled recursion in CSS parser lets nested pseudo-class selectors exhaust the Python call stack | introduced 0.4, fixed 3.0.2 | 3.0.2 | 2026-11-13 |
| [GHSA-mmhr-3c5m-f64f](../../2026/11/GHSA-mmhr-3c5m-f64f.md) (CVE-2026-126190) | HIGH | Soup Sieve: Polynomial-time denial of service in the descendant combinator | introduced 0, fixed 4.0.0 | 4.0.0 | 2026-11-13 |
| [GHSA-4j63-6c4x-wfg4](https://github.com/advisories/GHSA-4j63-6c4x-wfg4) (CVE-2026-126192) | MODERATE | Soup Sieve: General sibling combinator inside \:has() matches untrusted HTML in quadratic time | introduced 0, fixed 2.10.0 | 2.10.0 | 2026-11-13 |
| [GHSA-gjv8-xp57-g29c](https://github.com/advisories/GHSA-gjv8-xp57-g29c) (CVE-2026-86000) | MODERATE | Soup Sieve: Polynomial-time ReDoS (O(n²)) in the \`IDENTIFIER\` / \`VALUE\` selector sub-patterns | introduced 0, fixed 2.9.0 | 2.9.0 | 2026-09-17 |
| [GHSA-j934-xhv5-fg8f](https://github.com/advisories/GHSA-j934-xhv5-fg8f) (CVE-2026-85999) | MODERATE | Soup Sieve: Polynomial-time ReDoS (O(n²)) in the whitespace/comment trimming regex \`RE_WS_END\` (triggers on VALID selectors) | introduced 0, fixed 2.9.0 | 2.9.0 | 2026-09-17 |
| [GHSA-836r-79rf-4m37](https://github.com/advisories/GHSA-836r-79rf-4m37) (CVE-2026-49477) | HIGH | Soup Sieve: Regular Expression Denial of Service (ReDoS) via Selector Parser | introduced 0, fixed 2.8.4 | 2.8.4 | 2026-07-09 |
| [GHSA-2wc2-fm75-p42x](https://github.com/advisories/GHSA-2wc2-fm75-p42x) (CVE-2026-49476) | HIGH | Soup Sieve has Memory Exhaustion via Large Comma-Separated Selector Lists | introduced 0, fixed 2.8.4 | 2.8.4 | 2026-07-09 |
