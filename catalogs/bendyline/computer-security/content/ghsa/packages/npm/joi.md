---
id: "ghsa-package-npm-joi"
title: "joi"
aliases:
  - "npm/joi"
  - "joi (npm)"
  - "pkg:npm/joi"
ghsaPackage:
  ecosystem: "npm"
  name: "joi"
  advisories: 13
  high: 5
  moderate: 4
  low: 4
  latest: "2026-10-30"
---

# joi

Security advisories reviewed by GitHub for the npm package joi: 13 advisories (5 high, 4 moderate, 4 low), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=joi>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4528-x5fx-h6hg](../../2026/10/GHSA-4528-x5fx-h6hg.md) (CVE-2026-118772) | HIGH | joi: quadratic-time split in \`string().email(\{ multiple: true \})\` allows denial of service | introduced 17.1.1, fixed 17.13.9 | 17.13.9 | 2026-10-30 |
| [GHSA-4528-x5fx-h6hg](../../2026/10/GHSA-4528-x5fx-h6hg.md) (CVE-2026-118772) | HIGH | joi: quadratic-time split in \`string().email(\{ multiple: true \})\` allows denial of service | introduced 18.0.0, fixed 18.3.1 | 18.3.1 | 2026-10-30 |
| [GHSA-6h2x-m376-mqjq](https://github.com/advisories/GHSA-6h2x-m376-mqjq) (CVE-2026-92599) | HIGH | joi: Quadratic regular-expression backtracking in \`Joi.string().isoDate()\` | introduced 17.2.0, fixed 17.13.7 | 17.13.7 | 2026-09-29 |
| [GHSA-6h2x-m376-mqjq](https://github.com/advisories/GHSA-6h2x-m376-mqjq) (CVE-2026-92599) | HIGH | joi: Quadratic regular-expression backtracking in \`Joi.string().isoDate()\` | introduced 18.0.0, fixed 18.2.6 | 18.2.6 | 2026-09-29 |
| [GHSA-mrx9-2rrp-rhpx](https://github.com/advisories/GHSA-mrx9-2rrp-rhpx) (withdrawn) | HIGH | Duplicate Advisory: joi: Quadratic regular-expression backtracking in \`Joi.string().isoDate()\` | introduced 18.0.0 |  | 2026-09-17 |
| [GHSA-wr44-6hxh-3jwq](https://github.com/advisories/GHSA-wr44-6hxh-3jwq) (CVE-2026-90771) | MODERATE | joi messages compilation allows prototype replacement through \_\_proto\_\_ error codes | introduced 0, fixed 17.13.8 | 17.13.8 | 2026-09-13 |
| [GHSA-wr44-6hxh-3jwq](https://github.com/advisories/GHSA-wr44-6hxh-3jwq) (CVE-2026-90771) | MODERATE | joi messages compilation allows prototype replacement through \_\_proto\_\_ error codes | introduced 18.0.0, fixed 18.2.9 | 18.2.9 | 2026-09-13 |
| [GHSA-6w3j-5fw6-r9vr](https://github.com/advisories/GHSA-6w3j-5fw6-r9vr) (CVE-2026-84368) | LOW | joi: Prototype pollution via a \`\_\_proto\_\_\` language key in custom messages | introduced 17.1.1, fixed 17.13.6 | 17.13.6 | 2026-09-08 |
| [GHSA-6w3j-5fw6-r9vr](https://github.com/advisories/GHSA-6w3j-5fw6-r9vr) (CVE-2026-84368) | LOW | joi: Prototype pollution via a \`\_\_proto\_\_\` language key in custom messages | introduced 18.0.0, fixed 18.2.5 | 18.2.5 | 2026-09-08 |
| [GHSA-gg4h-3hg2-grpc](https://github.com/advisories/GHSA-gg4h-3hg2-grpc) (CVE-2026-84367) | LOW | joi: object().rename() with a template target can set the validated object's prototype | introduced 16.0.0, fixed 17.13.5 | 17.13.5 | 2026-09-08 |
| [GHSA-gg4h-3hg2-grpc](https://github.com/advisories/GHSA-gg4h-3hg2-grpc) (CVE-2026-84367) | LOW | joi: object().rename() with a template target can set the validated object's prototype | introduced 18.0.0, fixed 18.2.4 | 18.2.4 | 2026-09-08 |
| [GHSA-q7cg-457f-vx79](https://github.com/advisories/GHSA-q7cg-457f-vx79) (CVE-2026-48038) | MODERATE | joi has an uncaught RangeError on deeply nested input through recursive \`link()\` schemas | introduced 18.0.0, fixed 18.2.1 | 18.2.1 | 2026-06-11 |
| [GHSA-q7cg-457f-vx79](https://github.com/advisories/GHSA-q7cg-457f-vx79) (CVE-2026-48038) | MODERATE | joi has an uncaught RangeError on deeply nested input through recursive \`link()\` schemas | introduced 0, fixed 17.13.4 | 17.13.4 | 2026-06-11 |
