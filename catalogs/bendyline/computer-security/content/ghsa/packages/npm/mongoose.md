---
id: "ghsa-package-npm-mongoose"
title: "mongoose"
aliases:
  - "npm/mongoose"
  - "mongoose (npm)"
  - "pkg:npm/mongoose"
ghsaPackage:
  ecosystem: "npm"
  name: "mongoose"
  advisories: 61
  moderate: 26
  high: 20
  low: 1
  critical: 14
  latest: "2026-12-30"
---

# mongoose

Security advisories reviewed by GitHub for the npm package mongoose: 61 advisories (14 critical, 20 high, 26 moderate, 1 low), most recently published 2026-12-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=mongoose>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5cx5-32j5-vrmm](https://github.com/advisories/GHSA-5cx5-32j5-vrmm) (CVE-2026-162116) | MODERATE | Mongoose: Own \`\_\_proto\_\_\` keys in query and aggregate options inject inherited options, bypassing application-side option filtering | introduced 6.0.0-0, fixed 6.13.15 | 6.13.15 | 2026-12-30 |
| [GHSA-5cx5-32j5-vrmm](https://github.com/advisories/GHSA-5cx5-32j5-vrmm) (CVE-2026-162116) | MODERATE | Mongoose: Own \`\_\_proto\_\_\` keys in query and aggregate options inject inherited options, bypassing application-side option filtering | introduced 7.0.0-0, fixed 7.8.17 | 7.8.17 | 2026-12-30 |
| [GHSA-5cx5-32j5-vrmm](https://github.com/advisories/GHSA-5cx5-32j5-vrmm) (CVE-2026-162116) | MODERATE | Mongoose: Own \`\_\_proto\_\_\` keys in query and aggregate options inject inherited options, bypassing application-side option filtering | introduced 8.0.0-0, fixed 8.24.14 | 8.24.14 | 2026-12-30 |
| [GHSA-5cx5-32j5-vrmm](https://github.com/advisories/GHSA-5cx5-32j5-vrmm) (CVE-2026-162116) | MODERATE | Mongoose: Own \`\_\_proto\_\_\` keys in query and aggregate options inject inherited options, bypassing application-side option filtering | introduced 9.0.0-0, fixed 9.13.5 | 9.13.5 | 2026-12-30 |
| [GHSA-5554-xpxf-j3jr](https://github.com/advisories/GHSA-5554-xpxf-j3jr) (CVE-2026-142597) | MODERATE | Mongoose: sanitizeProjection does not strip projection expressions, allowing field values to be read under other keys | introduced 0, fixed 6.13.13 | 6.13.13 | 2026-12-09 |
| [GHSA-5554-xpxf-j3jr](https://github.com/advisories/GHSA-5554-xpxf-j3jr) (CVE-2026-142597) | MODERATE | Mongoose: sanitizeProjection does not strip projection expressions, allowing field values to be read under other keys | introduced 7.0.0-rc0, fixed 7.8.14 | 7.8.14 | 2026-12-09 |
| [GHSA-5554-xpxf-j3jr](https://github.com/advisories/GHSA-5554-xpxf-j3jr) (CVE-2026-142597) | MODERATE | Mongoose: sanitizeProjection does not strip projection expressions, allowing field values to be read under other keys | introduced 8.0.0-rc0, fixed 8.24.10 | 8.24.10 | 2026-12-09 |
| [GHSA-5554-xpxf-j3jr](https://github.com/advisories/GHSA-5554-xpxf-j3jr) (CVE-2026-142597) | MODERATE | Mongoose: sanitizeProjection does not strip projection expressions, allowing field values to be read under other keys | introduced 9.0.0-rc0, fixed 9.12.2 | 9.12.2 | 2026-12-09 |
| [GHSA-25v4-hrwm-qj9f](https://github.com/advisories/GHSA-25v4-hrwm-qj9f) (CVE-2026-142595) | MODERATE | Mongoose: \`sanitizeFilter\` bypass via MongoDB internal top-level query operators such as \`\$\_internalSchemaXor\` | introduced 0, fixed 6.13.13 | 6.13.13 | 2026-12-04 |
| [GHSA-25v4-hrwm-qj9f](https://github.com/advisories/GHSA-25v4-hrwm-qj9f) (CVE-2026-142595) | MODERATE | Mongoose: \`sanitizeFilter\` bypass via MongoDB internal top-level query operators such as \`\$\_internalSchemaXor\` | introduced 7.0.0, fixed 7.8.14 | 7.8.14 | 2026-12-04 |
| [GHSA-25v4-hrwm-qj9f](https://github.com/advisories/GHSA-25v4-hrwm-qj9f) (CVE-2026-142595) | MODERATE | Mongoose: \`sanitizeFilter\` bypass via MongoDB internal top-level query operators such as \`\$\_internalSchemaXor\` | introduced 8.0.0, fixed 8.24.10 | 8.24.10 | 2026-12-04 |
| [GHSA-25v4-hrwm-qj9f](https://github.com/advisories/GHSA-25v4-hrwm-qj9f) (CVE-2026-142595) | MODERATE | Mongoose: \`sanitizeFilter\` bypass via MongoDB internal top-level query operators such as \`\$\_internalSchemaXor\` | introduced 9.0.0, fixed 9.12.2 | 9.12.2 | 2026-12-04 |
| [GHSA-xfcm-rmv3-crmq](../../2026/12/GHSA-xfcm-rmv3-crmq.md) (CVE-2026-142596) | HIGH | Mongoose: sanitizeProjection can be bypassed to include fields deselected with \`select: false\` | introduced 8.5.0, fixed 8.24.10 | 8.24.10 | 2026-12-04 |
| [GHSA-xfcm-rmv3-crmq](../../2026/12/GHSA-xfcm-rmv3-crmq.md) (CVE-2026-142596) | HIGH | Mongoose: sanitizeProjection can be bypassed to include fields deselected with \`select: false\` | introduced 9.0.0, fixed 9.12.2 | 9.12.2 | 2026-12-04 |
| [GHSA-rxm2-55pg-68q6](https://github.com/advisories/GHSA-rxm2-55pg-68q6) (CVE-2026-142608) | LOW | Mongoose: Plain objects with a forged \_bsontype bypass ObjectId and String casting, leaking and replaying data from other command | introduced 6.3.5, fixed 6.13.13 | 6.13.13 | 2026-12-03 |
| [GHSA-wr5m-5jph-8m96](https://github.com/advisories/GHSA-wr5m-5jph-8m96) (CVE-2026-125116) | MODERATE | Mongoose: Discriminator key values matching inherited properties (e.g. \_\_t: 'constructor') bypass schema casting and can poison collections | introduced 0, fixed 6.13.12 | 6.13.12 | 2026-11-10 |
| [GHSA-wr5m-5jph-8m96](https://github.com/advisories/GHSA-wr5m-5jph-8m96) (CVE-2026-125116) | MODERATE | Mongoose: Discriminator key values matching inherited properties (e.g. \_\_t: 'constructor') bypass schema casting and can poison collections | introduced 7.0.0, fixed 7.8.13 | 7.8.13 | 2026-11-10 |
| [GHSA-wr5m-5jph-8m96](https://github.com/advisories/GHSA-wr5m-5jph-8m96) (CVE-2026-125116) | MODERATE | Mongoose: Discriminator key values matching inherited properties (e.g. \_\_t: 'constructor') bypass schema casting and can poison collections | introduced 8.0.0, fixed 8.24.7 | 8.24.7 | 2026-11-10 |
| [GHSA-wr5m-5jph-8m96](https://github.com/advisories/GHSA-wr5m-5jph-8m96) (CVE-2026-125116) | MODERATE | Mongoose: Discriminator key values matching inherited properties (e.g. \_\_t: 'constructor') bypass schema casting and can poison collections | introduced 9.0.0, fixed 9.11.4 | 9.11.4 | 2026-11-10 |
| [GHSA-8332-j7wj-wjw4](../../2026/11/GHSA-8332-j7wj-wjw4.md) (CVE-2026-125117) | HIGH | Mongoose walks into inherited properties when hydrating, setting, and merging, allowing overwrites of built-in functions (denial of service) and shared schema state | introduced 0, fixed 6.13.12 | 6.13.12 | 2026-11-10 |
| [GHSA-8332-j7wj-wjw4](../../2026/11/GHSA-8332-j7wj-wjw4.md) (CVE-2026-125117) | HIGH | Mongoose walks into inherited properties when hydrating, setting, and merging, allowing overwrites of built-in functions (denial of service) and shared schema state | introduced 7.0.0, fixed 7.8.13 | 7.8.13 | 2026-11-10 |
| [GHSA-8332-j7wj-wjw4](../../2026/11/GHSA-8332-j7wj-wjw4.md) (CVE-2026-125117) | HIGH | Mongoose walks into inherited properties when hydrating, setting, and merging, allowing overwrites of built-in functions (denial of service) and shared schema state | introduced 8.0.0, fixed 8.24.7 | 8.24.7 | 2026-11-10 |
| [GHSA-8332-j7wj-wjw4](../../2026/11/GHSA-8332-j7wj-wjw4.md) (CVE-2026-125117) | HIGH | Mongoose walks into inherited properties when hydrating, setting, and merging, allowing overwrites of built-in functions (denial of service) and shared schema state | introduced 9.0.0, fixed 9.11.4 | 9.11.4 | 2026-11-10 |
| [GHSA-6972-9mcm-vhwj](https://github.com/advisories/GHSA-6972-9mcm-vhwj) (CVE-2026-125118) | MODERATE | Mongoose: Prototype pollution via Schema.prototype.virtual() | introduced 0, fixed 6.13.12 | 6.13.12 | 2026-11-10 |
| [GHSA-6972-9mcm-vhwj](https://github.com/advisories/GHSA-6972-9mcm-vhwj) (CVE-2026-125118) | MODERATE | Mongoose: Prototype pollution via Schema.prototype.virtual() | introduced 7.0.0, fixed 7.8.13 | 7.8.13 | 2026-11-10 |
| [GHSA-6972-9mcm-vhwj](https://github.com/advisories/GHSA-6972-9mcm-vhwj) (CVE-2026-125118) | MODERATE | Mongoose: Prototype pollution via Schema.prototype.virtual() | introduced 8.0.0, fixed 8.24.7 | 8.24.7 | 2026-11-10 |
| [GHSA-6972-9mcm-vhwj](https://github.com/advisories/GHSA-6972-9mcm-vhwj) (CVE-2026-125118) | MODERATE | Mongoose: Prototype pollution via Schema.prototype.virtual() | introduced 9.0.0, fixed 9.11.4 | 9.11.4 | 2026-11-10 |
| [GHSA-gg4r-jv3p-qx3c](../../2026/11/GHSA-gg4r-jv3p-qx3c.md) (CVE-2026-125119) | HIGH | Mongoose: Connection-level sanitizeFilter not applied | introduced 6.0.0, fixed 6.13.12 | 6.13.12 | 2026-11-10 |
| [GHSA-gg4r-jv3p-qx3c](../../2026/11/GHSA-gg4r-jv3p-qx3c.md) (CVE-2026-125119) | HIGH | Mongoose: Connection-level sanitizeFilter not applied | introduced 7.0.0, fixed 7.8.13 | 7.8.13 | 2026-11-10 |
| [GHSA-gg4r-jv3p-qx3c](../../2026/11/GHSA-gg4r-jv3p-qx3c.md) (CVE-2026-125119) | HIGH | Mongoose: Connection-level sanitizeFilter not applied | introduced 8.0.0, fixed 8.24.7 | 8.24.7 | 2026-11-10 |
| [GHSA-gg4r-jv3p-qx3c](../../2026/11/GHSA-gg4r-jv3p-qx3c.md) (CVE-2026-125119) | HIGH | Mongoose: Connection-level sanitizeFilter not applied | introduced 9.0.0, fixed 9.11.4 | 9.11.4 | 2026-11-10 |
| [GHSA-pcrw-h46h-c93h](../../2026/11/GHSA-pcrw-h46h-c93h.md) (CVE-2026-125120) | CRITICAL | Mongoose: sanitizeFilter not applied on countDocuments | introduced 0, fixed 6.13.11 | 6.13.11 | 2026-11-10 |
| [GHSA-pcrw-h46h-c93h](../../2026/11/GHSA-pcrw-h46h-c93h.md) (CVE-2026-125120) | CRITICAL | Mongoose: sanitizeFilter not applied on countDocuments | introduced 7.0.0, fixed 7.8.12 | 7.8.12 | 2026-11-10 |
| [GHSA-pcrw-h46h-c93h](../../2026/11/GHSA-pcrw-h46h-c93h.md) (CVE-2026-125120) | CRITICAL | Mongoose: sanitizeFilter not applied on countDocuments | introduced 8.0.0, fixed 8.24.3 | 8.24.3 | 2026-11-10 |
| [GHSA-pcrw-h46h-c93h](../../2026/11/GHSA-pcrw-h46h-c93h.md) (CVE-2026-125120) | CRITICAL | Mongoose: sanitizeFilter not applied on countDocuments | introduced 9.0.0, fixed 9.9.2 | 9.9.2 | 2026-11-10 |
| [GHSA-664h-wqgq-64gw](https://github.com/advisories/GHSA-664h-wqgq-64gw) (CVE-2026-73562) | MODERATE | Mongoose: Prototype pollution in mongoose update casting via \_\_proto\_\_-prefixed dotted path (Schema.\_getSchema/path getter) | introduced 0, fixed 6.13.10 | 6.13.10 | 2026-07-24 |
| [GHSA-664h-wqgq-64gw](https://github.com/advisories/GHSA-664h-wqgq-64gw) (CVE-2026-73562) | MODERATE | Mongoose: Prototype pollution in mongoose update casting via \_\_proto\_\_-prefixed dotted path (Schema.\_getSchema/path getter) | introduced 7.0.0, fixed 7.8.10 | 7.8.10 | 2026-07-24 |
| [GHSA-664h-wqgq-64gw](https://github.com/advisories/GHSA-664h-wqgq-64gw) (CVE-2026-73562) | MODERATE | Mongoose: Prototype pollution in mongoose update casting via \_\_proto\_\_-prefixed dotted path (Schema.\_getSchema/path getter) | introduced 8.0.0, fixed 8.24.1 | 8.24.1 | 2026-07-24 |
| [GHSA-664h-wqgq-64gw](https://github.com/advisories/GHSA-664h-wqgq-64gw) (CVE-2026-73562) | MODERATE | Mongoose: Prototype pollution in mongoose update casting via \_\_proto\_\_-prefixed dotted path (Schema.\_getSchema/path getter) | introduced 9.0.0, fixed 9.7.2 | 9.7.2 | 2026-07-24 |
| [GHSA-wpg9-53fq-2r8h](https://github.com/advisories/GHSA-wpg9-53fq-2r8h) (CVE-2026-42334) | HIGH | Mongoose's Improper Sanitization of \$nor in sanitizeFilter May Allow NoSQL Injection | introduced 0, fixed 6.13.9 | 6.13.9 | 2026-05-05 |
| [GHSA-wpg9-53fq-2r8h](https://github.com/advisories/GHSA-wpg9-53fq-2r8h) (CVE-2026-42334) | HIGH | Mongoose's Improper Sanitization of \$nor in sanitizeFilter May Allow NoSQL Injection | introduced 7.0.0, fixed 7.8.9 | 7.8.9 | 2026-05-05 |
| [GHSA-wpg9-53fq-2r8h](https://github.com/advisories/GHSA-wpg9-53fq-2r8h) (CVE-2026-42334) | HIGH | Mongoose's Improper Sanitization of \$nor in sanitizeFilter May Allow NoSQL Injection | introduced 8.0.0, fixed 8.22.1 | 8.22.1 | 2026-05-05 |
| [GHSA-wpg9-53fq-2r8h](https://github.com/advisories/GHSA-wpg9-53fq-2r8h) (CVE-2026-42334) | HIGH | Mongoose's Improper Sanitization of \$nor in sanitizeFilter May Allow NoSQL Injection | introduced 9.0.0, fixed 9.1.6 | 9.1.6 | 2026-05-05 |
| [GHSA-vg7j-7cwx-8wgw](https://github.com/advisories/GHSA-vg7j-7cwx-8wgw) (CVE-2025-23061) | CRITICAL | Mongoose search injection vulnerability | introduced 8.0.0-rc0, fixed 8.9.5 | 8.9.5 | 2025-01-15 |
| [GHSA-vg7j-7cwx-8wgw](https://github.com/advisories/GHSA-vg7j-7cwx-8wgw) (CVE-2025-23061) | CRITICAL | Mongoose search injection vulnerability | introduced 7.0.0-rc0, fixed 7.8.4 | 7.8.4 | 2025-01-15 |
| [GHSA-vg7j-7cwx-8wgw](https://github.com/advisories/GHSA-vg7j-7cwx-8wgw) (CVE-2025-23061) | CRITICAL | Mongoose search injection vulnerability | introduced 0, fixed 6.13.6 | 6.13.6 | 2025-01-15 |
| [GHSA-m7xq-9374-9rvx](https://github.com/advisories/GHSA-m7xq-9374-9rvx) (CVE-2024-53900) | HIGH | Mongoose search injection vulnerability | introduced 8.0.0-rc0, fixed 8.8.3 | 8.8.3 | 2024-12-02 |
| [GHSA-m7xq-9374-9rvx](https://github.com/advisories/GHSA-m7xq-9374-9rvx) (CVE-2024-53900) | HIGH | Mongoose search injection vulnerability | introduced 7.0.0-rc0, fixed 7.8.3 | 7.8.3 | 2024-12-02 |
| [GHSA-m7xq-9374-9rvx](https://github.com/advisories/GHSA-m7xq-9374-9rvx) (CVE-2024-53900) | HIGH | Mongoose search injection vulnerability | introduced 6.0.0-rc0, fixed 6.13.5 | 6.13.5 | 2024-12-02 |
| [GHSA-m7xq-9374-9rvx](https://github.com/advisories/GHSA-m7xq-9374-9rvx) (CVE-2024-53900) | HIGH | Mongoose search injection vulnerability | introduced 3.6.0-rc0, fixed 5.13.23 | 5.13.23 | 2024-12-02 |
| [GHSA-9m93-w8w6-76hh](https://github.com/advisories/GHSA-9m93-w8w6-76hh) (CVE-2023-3696) | CRITICAL | Mongoose Prototype Pollution vulnerability | introduced 7.0.0, fixed 7.3.3 | 7.3.3 | 2023-07-17 |
| [GHSA-9m93-w8w6-76hh](https://github.com/advisories/GHSA-9m93-w8w6-76hh) (CVE-2023-3696) | CRITICAL | Mongoose Prototype Pollution vulnerability | introduced 6.0.0, fixed 6.11.3 | 6.11.3 | 2023-07-17 |
| [GHSA-9m93-w8w6-76hh](https://github.com/advisories/GHSA-9m93-w8w6-76hh) (CVE-2023-3696) | CRITICAL | Mongoose Prototype Pollution vulnerability | introduced 0, fixed 5.13.20 | 5.13.20 | 2023-07-17 |
| [GHSA-h8hf-x3f4-xwgp](https://github.com/advisories/GHSA-h8hf-x3f4-xwgp) (CVE-2022-24304) | CRITICAL | Mongoose Vulnerable to Prototype Pollution in Schema Object | introduced 6.0.0, fixed 6.4.6 | 6.4.6 | 2022-08-27 |
| [GHSA-h8hf-x3f4-xwgp](https://github.com/advisories/GHSA-h8hf-x3f4-xwgp) (CVE-2022-24304) | CRITICAL | Mongoose Vulnerable to Prototype Pollution in Schema Object | introduced 0, fixed 5.13.15 | 5.13.15 | 2022-08-27 |
| [GHSA-f825-f98c-gj3g](https://github.com/advisories/GHSA-f825-f98c-gj3g) (CVE-2022-2564) | HIGH | automattic/mongoose vulnerable to Prototype pollution via Schema.path | introduced 6.0.0, fixed 6.4.6 | 6.4.6 | 2022-07-29 |
| [GHSA-f825-f98c-gj3g](https://github.com/advisories/GHSA-f825-f98c-gj3g) (CVE-2022-2564) | HIGH | automattic/mongoose vulnerable to Prototype pollution via Schema.path | introduced 0, fixed 5.13.15 | 5.13.15 | 2022-07-29 |
| [GHSA-r5xw-q988-826m](https://github.com/advisories/GHSA-r5xw-q988-826m) | MODERATE | Remote Memory Exposure in mongoose | introduced 3.5.5, fixed 3.8.39 | 3.8.39 | 2020-09-01 |
| [GHSA-r5xw-q988-826m](https://github.com/advisories/GHSA-r5xw-q988-826m) | MODERATE | Remote Memory Exposure in mongoose | introduced 4.0.0, fixed 4.3.6 | 4.3.6 | 2020-09-01 |
| [GHSA-8687-vv9j-hgph](https://github.com/advisories/GHSA-8687-vv9j-hgph) (CVE-2019-17426) | CRITICAL | Improper Input Validation in Automattic Mongoose | introduced 5.0.0, fixed 5.7.5 | 5.7.5 | 2019-10-22 |
| [GHSA-8687-vv9j-hgph](https://github.com/advisories/GHSA-8687-vv9j-hgph) (CVE-2019-17426) | CRITICAL | Improper Input Validation in Automattic Mongoose | introduced 0, fixed 4.13.21 | 4.13.21 | 2019-10-22 |
