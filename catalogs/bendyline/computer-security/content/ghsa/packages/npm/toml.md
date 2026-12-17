---
id: "ghsa-package-npm-toml"
title: "toml"
aliases:
  - "npm/toml"
  - "toml (npm)"
  - "pkg:npm/toml"
ghsaPackage:
  ecosystem: "npm"
  name: "toml"
  advisories: 6
  high: 6
  latest: "2026-10-22"
---

# toml

Security advisories reviewed by GitHub for the npm package toml: 6 advisories (6 high), most recently published 2026-10-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=toml>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-h895-cgqg-jf52](../../2026/10/GHSA-h895-cgqg-jf52.md) (CVE-2026-114142) | HIGH | toml-node: Prototype pollution: parsing a TOML document can write to Object.prototype | introduced 0, fixed 5.0.1 | 5.0.1 | 2026-10-22 |
| [GHSA-4qx8-w7c3-pj3p](../../2026/10/GHSA-4qx8-w7c3-pj3p.md) (CVE-2026-114141) | HIGH | toml-node: Quadratic-complexity DoS via many array-of-tables headers in toml.parse() | introduced 0, fixed 5.0.1 | 5.0.1 | 2026-10-22 |
| [GHSA-9j65-hcg3-gc64](../../2026/10/GHSA-9j65-hcg3-gc64.md) (CVE-2026-114143) | HIGH | toml-node: Quadratic-complexity DoS via long dotted keys or table paths in toml.parse() | introduced 0, fixed 5.0.1 | 5.0.1 | 2026-10-22 |
| [GHSA-9qmh-m7c6-f92p](../../2026/10/GHSA-9qmh-m7c6-f92p.md) (CVE-2026-114144) | HIGH | toml-node: Uncontrolled resource consumption (CPU DoS) via unbounded-length integer literals in toml.parse() | introduced 0, fixed 5.0.1 | 5.0.1 | 2026-10-22 |
| [GHSA-82x6-q7mm-w9cf](https://github.com/advisories/GHSA-82x6-q7mm-w9cf) (CVE-2026-77465) | HIGH | toml-node: Uncontrolled Recursion | introduced 0, fixed 4.2.0 | 4.2.0 | 2026-09-03 |
| [GHSA-v5mp-jgw5-2x6j](https://github.com/advisories/GHSA-v5mp-jgw5-2x6j) (CVE-2026-63376) | HIGH | toml-node: Prototype Pollution Leads to \`Object.prototype\` Corruption via \`\_\_proto\_\_\` Key-Path Desynchronization | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-09-03 |
