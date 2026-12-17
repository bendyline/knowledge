---
id: "ghsa-package-npm-fast-xml-parser"
title: "fast-xml-parser"
aliases:
  - "npm/fast-xml-parser"
  - "fast-xml-parser (npm)"
  - "pkg:npm/fast-xml-parser"
ghsaPackage:
  ecosystem: "npm"
  name: "fast-xml-parser"
  advisories: 20
  moderate: 6
  low: 4
  high: 8
  critical: 2
  latest: "2026-12-01"
---

# fast-xml-parser

Security advisories reviewed by GitHub for the npm package fast-xml-parser: 20 advisories (2 critical, 8 high, 6 moderate, 4 low), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=fast-xml-parser>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7cfw-w2rf-f3jc](https://github.com/advisories/GHSA-7cfw-w2rf-f3jc) (CVE-2026-141469) | MODERATE | fast-xml-parser: Quadratic-time (ReDoS-class) denial of service in XMLValidator attribute scanner, default options | introduced 0, fixed 5.12.1 | 5.12.1 | 2026-12-01 |
| [GHSA-474x-hrwr-fgx4](https://github.com/advisories/GHSA-474x-hrwr-fgx4) (CVE-2026-126066) | LOW | fast-xml-parser: Quadratic CPU consumption scanning unterminated stop-node tags | introduced 0, fixed 5.12.0 | 5.12.0 | 2026-11-10 |
| [GHSA-8r6m-32jq-jx6q](https://github.com/advisories/GHSA-8r6m-32jq-jx6q) (CVE-2026-73569) | HIGH | fast-xml-parser: Repeated DOCTYPE declarations reset entity expansion limits | introduced 5.9.3, fixed 5.10.1 | 5.10.1 | 2026-07-21 |
| [GHSA-gh4j-gqv2-49f6](https://github.com/advisories/GHSA-gh4j-gqv2-49f6) (CVE-2026-41650) | MODERATE | fast-xml-parser XMLBuilder: XML Comment and CDATA Injection via Unescaped Delimiters | introduced 5.0.0, fixed 5.7.0 | 5.7.0 | 2026-04-22 |
| [GHSA-gh4j-gqv2-49f6](https://github.com/advisories/GHSA-gh4j-gqv2-49f6) (CVE-2026-41650) | MODERATE | fast-xml-parser XMLBuilder: XML Comment and CDATA Injection via Unescaped Delimiters | introduced 0, fixed 4.5.7 | 4.5.7 | 2026-04-22 |
| [GHSA-jp2q-39xq-3w4g](https://github.com/advisories/GHSA-jp2q-39xq-3w4g) (CVE-2026-33349) | MODERATE | Entity Expansion Limits Bypassed When Set to Zero Due to JavaScript Falsy Evaluation in fast-xml-parser | introduced 4.0.0-beta.3, fixed 4.5.5 | 4.5.5 | 2026-03-19 |
| [GHSA-jp2q-39xq-3w4g](https://github.com/advisories/GHSA-jp2q-39xq-3w4g) (CVE-2026-33349) | MODERATE | Entity Expansion Limits Bypassed When Set to Zero Due to JavaScript Falsy Evaluation in fast-xml-parser | introduced 5.0.0, fixed 5.5.7 | 5.5.7 | 2026-03-19 |
| [GHSA-8gc5-j5rx-235r](https://github.com/advisories/GHSA-8gc5-j5rx-235r) (CVE-2026-33036) | HIGH | fast-xml-parser affected by numeric entity expansion bypassing all entity expansion limits (incomplete fix for CVE-2026-26278) | introduced 5.0.0, fixed 5.5.6 | 5.5.6 | 2026-03-17 |
| [GHSA-8gc5-j5rx-235r](https://github.com/advisories/GHSA-8gc5-j5rx-235r) (CVE-2026-33036) | HIGH | fast-xml-parser affected by numeric entity expansion bypassing all entity expansion limits (incomplete fix for CVE-2026-26278) | introduced 4.0.0-beta.3, fixed 4.5.5 | 4.5.5 | 2026-03-17 |
| [GHSA-fj3w-jwp8-x2g3](https://github.com/advisories/GHSA-fj3w-jwp8-x2g3) (CVE-2026-27942) | LOW | fast-xml-parser has stack overflow in XMLBuilder with preserveOrder | introduced 5.0.0, fixed 5.3.8 | 5.3.8 | 2026-02-26 |
| [GHSA-fj3w-jwp8-x2g3](https://github.com/advisories/GHSA-fj3w-jwp8-x2g3) (CVE-2026-27942) | LOW | fast-xml-parser has stack overflow in XMLBuilder with preserveOrder | introduced 4.0.0-beta.0, fixed 4.5.4 | 4.5.4 | 2026-02-26 |
| [GHSA-m7jm-9gc2-mpf2](https://github.com/advisories/GHSA-m7jm-9gc2-mpf2) (CVE-2026-25896) | CRITICAL | fast-xml-parser has an entity encoding bypass via regex injection in DOCTYPE entity names | introduced 5.0.0, fixed 5.3.5 | 5.3.5 | 2026-02-20 |
| [GHSA-m7jm-9gc2-mpf2](https://github.com/advisories/GHSA-m7jm-9gc2-mpf2) (CVE-2026-25896) | CRITICAL | fast-xml-parser has an entity encoding bypass via regex injection in DOCTYPE entity names | introduced 4.1.3, fixed 4.5.4 | 4.5.4 | 2026-02-20 |
| [GHSA-jmr7-xgp7-cmfj](https://github.com/advisories/GHSA-jmr7-xgp7-cmfj) (CVE-2026-26278) | HIGH | fast-xml-parser affected by DoS through entity expansion in DOCTYPE (no expansion limit) | introduced 4.1.3, fixed 4.5.4 | 4.5.4 | 2026-02-17 |
| [GHSA-jmr7-xgp7-cmfj](https://github.com/advisories/GHSA-jmr7-xgp7-cmfj) (CVE-2026-26278) | HIGH | fast-xml-parser affected by DoS through entity expansion in DOCTYPE (no expansion limit) | introduced 5.0.0, fixed 5.3.6 | 5.3.6 | 2026-02-17 |
| [GHSA-37qj-frw5-hhjh](https://github.com/advisories/GHSA-37qj-frw5-hhjh) (CVE-2026-25128) | HIGH | fast-xml-parser has RangeError DoS Numeric Entities Bug | introduced 5.0.9, fixed 5.3.4 | 5.3.4 | 2026-01-30 |
| [GHSA-mpg4-rc92-vx8v](https://github.com/advisories/GHSA-mpg4-rc92-vx8v) (CVE-2024-41818) | HIGH | fast-xml-parser vulnerable to ReDOS at currency parsing | introduced 4.3.5, fixed 4.4.1 | 4.4.1 | 2024-07-29 |
| [GHSA-gpv5-7x3g-ghjv](https://github.com/advisories/GHSA-gpv5-7x3g-ghjv) | LOW | fast-xml-parser regex vulnerability patch could be improved from a safety perspective | introduced 4.2.4, fixed 4.2.5; versions 4.2.4 | 4.2.5 | 2023-06-15 |
| [GHSA-x3cc-x39p-42qx](https://github.com/advisories/GHSA-x3cc-x39p-42qx) (CVE-2023-26920) | MODERATE | fast-xml-parser vulnerable to Prototype Pollution through tag or attribute name | introduced 0, fixed 4.1.2 | 4.1.2 | 2023-06-13 |
| [GHSA-6w63-h3fj-q4vw](https://github.com/advisories/GHSA-6w63-h3fj-q4vw) (CVE-2023-34104) | HIGH | fast-xml-parser vulnerable to Regex Injection via Doctype Entities | introduced 4.1.3, fixed 4.2.4 | 4.2.4 | 2023-06-06 |
