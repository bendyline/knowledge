---
id: "ghsa-package-npm-kysely"
title: "kysely"
aliases:
  - "npm/kysely"
  - "kysely (npm)"
  - "pkg:npm/kysely"
ghsaPackage:
  ecosystem: "npm"
  name: "kysely"
  advisories: 4
  high: 4
  latest: "2026-05-11"
---

# kysely

Security advisories reviewed by GitHub for the npm package kysely: 4 advisories (4 high), most recently published 2026-05-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=kysely>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pv5w-4p9q-p3v2](https://github.com/advisories/GHSA-pv5w-4p9q-p3v2) (CVE-2026-44635) | HIGH | Kysely: JSON-path traversal injection via unsanitized path-leg metacharacters in \`JSONPathBuilder.key()\` / \`.at()\` | introduced 0.26.0, fixed 0.28.17 | 0.28.17 | 2026-05-11 |
| [GHSA-8cpq-38p9-67gx](https://github.com/advisories/GHSA-8cpq-38p9-67gx) (CVE-2026-33468) | HIGH | Kysely has a MySQL SQL Injection via Insufficient Backslash Escaping in \`sql.lit(string)\` usage or similar methods that append string literal values into the compiled SQL strings | introduced 0, fixed 0.28.14 | 0.28.14 | 2026-03-20 |
| [GHSA-fr9j-6mvq-frcv](https://github.com/advisories/GHSA-fr9j-6mvq-frcv) (CVE-2026-33442) | HIGH | Kysely has a MySQL SQL Injection via Backslash Escape Bypass in non-type-safe usage of JSON path keys. | introduced 0.28.12, fixed 0.28.14 | 0.28.14 | 2026-03-20 |
| [GHSA-wmrf-hv6w-mr66](https://github.com/advisories/GHSA-wmrf-hv6w-mr66) (CVE-2026-32763) | HIGH | SQL Injection via unsanitized JSON path keys when ignoring/silencing compilation errors or using \`Kysely\<any\>\`. | introduced 0.26.0, fixed 0.28.12 | 0.28.12 | 2026-03-18 |
