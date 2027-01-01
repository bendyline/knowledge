---
id: "ghsa-package-pypi-sqlparse"
title: "sqlparse"
aliases:
  - "PyPI/sqlparse"
  - "sqlparse (PyPI)"
  - "pkg:pypi/sqlparse"
ghsaPackage:
  ecosystem: "PyPI"
  name: "sqlparse"
  advisories: 12
  moderate: 5
  high: 7
  latest: "2026-12-22"
---

# sqlparse

Security advisories reviewed by GitHub for the PyPI package sqlparse: 12 advisories (7 high, 5 moderate), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=sqlparse>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xmww-55xg-h3vc](https://github.com/advisories/GHSA-xmww-55xg-h3vc) (CVE-2026-112307) | MODERATE | sqlparse: Generated PHP snippets allow code injection through unescaped \`\$\` interpolation | introduced 0, fixed 0.6.1 | 0.6.1 | 2026-12-22 |
| [GHSA-457h-p88w-wq8p](../../2026/10/GHSA-457h-p88w-wq8p.md) (withdrawn) | HIGH | Duplicate Advisory: Generated PHP snippets allow code injection through unescaped \$ interpolation | introduced 0 |  | 2026-10-19 |
| [GHSA-cfqr-cjx5-5jcm](https://github.com/advisories/GHSA-cfqr-cjx5-5jcm) (CVE-2026-84305) | MODERATE | sqlparse: Reindentation of tuple lists causes near-cap quadratic CPU consumption | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-09-01 |
| [GHSA-prg7-hcfm-mfcr](https://github.com/advisories/GHSA-prg7-hcfm-mfcr) (CVE-2026-59893) | HIGH | sqlparse: Inefficient Regex Handling of Dollar-Quoted SQL Literals Leads to ReDoS (Denial of Service) | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-08-17 |
| [GHSA-pwgv-4x5q-6m9f](https://github.com/advisories/GHSA-pwgv-4x5q-6m9f) (CVE-2026-54284) | HIGH | sqlparse: TokenList.\_\_init\_\_ materializes O(subtree) value per group, causing CPU DoS before depth/token caps trigger | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-08-17 |
| [GHSA-f2ff-p2ww-7p4p](https://github.com/advisories/GHSA-f2ff-p2ww-7p4p) (CVE-2026-71491) | HIGH | sqlparse: Quadratic O(n²) DoS in group_comments | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-08-17 |
| [GHSA-3496-9g83-7v6x](https://github.com/advisories/GHSA-3496-9g83-7v6x) (CVE-2026-59894) | MODERATE | sqlparse: Generated Python and PHP snippets allow SQL string breakout through unescaped backslashes | introduced 0, fixed 0.6.0 | 0.6.0 | 2026-08-17 |
| [GHSA-27jp-wm6q-gp25](https://github.com/advisories/GHSA-27jp-wm6q-gp25) | MODERATE | sqlparse: formatting list of tuples leads to denial of service | introduced 0, fixed 0.5.4 | 0.5.4 | 2026-02-13 |
| [GHSA-62qf-jcq8-8gxw](https://github.com/advisories/GHSA-62qf-jcq8-8gxw) (withdrawn) | HIGH | Duplicate Advisory: sqlparse parsing heavily nested list leads to Denial of Service | introduced 0, fixed 0.5.0 | 0.5.0 | 2024-04-30 |
| [GHSA-2m57-hf25-phgg](https://github.com/advisories/GHSA-2m57-hf25-phgg) (CVE-2024-4340) | HIGH | sqlparse parsing heavily nested list leads to Denial of Service | introduced 0, fixed 0.5.0 | 0.5.0 | 2024-04-15 |
| [GHSA-rrm6-wvj7-cwh2](https://github.com/advisories/GHSA-rrm6-wvj7-cwh2) (CVE-2023-30608) | MODERATE | sqlparse contains a regular expression that is vulnerable to Regular Expression Denial of Service | introduced 0.1.15, fixed 0.4.4 | 0.4.4 | 2023-04-21 |
| [GHSA-p5w8-wqhj-9hhf](https://github.com/advisories/GHSA-p5w8-wqhj-9hhf) (CVE-2021-32839) | HIGH | StripComments filter contains a regular expression that is vulnerable to ReDOS (Regular Expression Denial of Service) | introduced 0.4.0, fixed 0.4.2 | 0.4.2 | 2021-09-10 |
