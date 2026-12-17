---
id: "ghsa-package-crates-io-surrealdb"
title: "surrealdb"
aliases:
  - "crates.io/surrealdb"
  - "surrealdb (crates.io)"
  - "pkg:cargo/surrealdb"
ghsaPackage:
  ecosystem: "crates.io"
  name: "surrealdb"
  advisories: 99
  high: 35
  moderate: 52
  low: 8
  critical: 4
  latest: "2026-09-04"
---

# surrealdb

Security advisories reviewed by GitHub for the crates.io package surrealdb: 99 advisories (4 critical, 35 high, 52 moderate, 8 low), most recently published 2026-09-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=surrealdb>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-848m-r628-vrxw](https://github.com/advisories/GHSA-848m-r628-vrxw) (CVE-2026-63735) | HIGH | SurrealDB: Custom API route lets authenticated callers override namespace/database scope via URL path | introduced 0, fixed 3.2.0 | 3.2.0 | 2026-09-04 |
| [GHSA-8rw6-p7m8-63jp](https://github.com/advisories/GHSA-8rw6-p7m8-63jp) (CVE-2026-63740) | MODERATE | SurrealDB: Array element-level (field.\*) SELECT permissions leak denied elements to record users | introduced 0, fixed 3.1.4 | 3.1.4 | 2026-08-14 |
| [GHSA-gw59-x2xr-wwvr](https://github.com/advisories/GHSA-gw59-x2xr-wwvr) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB: ES512 silently downgraded to ES384 due to jsonwebtoken crate limitation | introduced 0 |  | 2026-07-20 |
| [GHSA-m464-hj36-96vx](https://github.com/advisories/GHSA-m464-hj36-96vx) (withdrawn) | HIGH | Duplicate Advisory: SurrealDB has Denial of Service in JSON parser due to nested objects | introduced 0 |  | 2026-07-20 |
| [GHSA-4f9v-jpx9-mjvw](https://github.com/advisories/GHSA-4f9v-jpx9-mjvw) (withdrawn) | HIGH | Duplicate Advisory: SurrealDB: Scraping a TABLE with no available PERMISSIONS to current auth level | introduced 0 |  | 2026-07-20 |
| [GHSA-mf42-3c8q-x7x8](https://github.com/advisories/GHSA-mf42-3c8q-x7x8) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB: Authorization Bypass in KILL Statement Allows Termination of Other Users' Live Queries | introduced 0 |  | 2026-07-20 |
| [GHSA-4q5r-gwcx-24m9](https://github.com/advisories/GHSA-4q5r-gwcx-24m9) (withdrawn) | HIGH | Duplicate Advisory: SurrealDB: Graph traversal bypasses table SELECT permissions | introduced 0 |  | 2026-07-20 |
| [GHSA-8pr5-wpg9-2h74](https://github.com/advisories/GHSA-8pr5-wpg9-2h74) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB has bypass of field-level SELECT permissions through JSON Patch \`copy\` and \`move\` with empty \`from\` | introduced 0 |  | 2026-07-20 |
| [GHSA-p7hp-79jj-q923](https://github.com/advisories/GHSA-p7hp-79jj-q923) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB: Authenticated callers can read fields hidden by field-level SELECT permissions via error messages | introduced 0 |  | 2026-07-20 |
| [GHSA-vq7c-3hc9-m5hr](https://github.com/advisories/GHSA-vq7c-3hc9-m5hr) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB: Port-specific --deny-net rules silently bypassed on HTTP redirect | introduced 0 |  | 2026-07-20 |
| [GHSA-3f6w-45q9-v69m](https://github.com/advisories/GHSA-3f6w-45q9-v69m) (withdrawn) | HIGH | Duplicate Advisory: Custom API route lets authenticated callers override namespace/database scope via URL path | introduced 0 |  | 2026-07-20 |
| [GHSA-6g69-7xmf-h2x7](https://github.com/advisories/GHSA-6g69-7xmf-h2x7) (withdrawn) | MODERATE | Duplicate Advisory: Writes in a PERMISSIONS clause bypass table permissions | introduced 0 |  | 2026-07-20 |
| [GHSA-9c3h-q3pp-fw5x](https://github.com/advisories/GHSA-9c3h-q3pp-fw5x) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB: Field-level SELECT permissions bypassed via graph and reference traversals | introduced 3.1.0 |  | 2026-07-20 |
| [GHSA-j6mj-v752-pp4x](https://github.com/advisories/GHSA-j6mj-v752-pp4x) (withdrawn) | HIGH | Duplicate Advisory: SurrealDB: Array element-level (field.\*) SELECT permissions leak denied elements to record users | introduced 0, last_affected 3.1.3 |  | 2026-07-20 |
| [GHSA-6g9r-xqrf-34xh](https://github.com/advisories/GHSA-6g9r-xqrf-34xh) (withdrawn) | LOW | Duplicate Advisory: SurrealDB no JavaScript script function default timeout could facilitate DoS | introduced 0 |  | 2026-07-18 |
| [GHSA-f7q6-7rq9-3phx](https://github.com/advisories/GHSA-f7q6-7rq9-3phx) (withdrawn) | HIGH | Duplicate Advisory: Uncaught Exception processing HTTP Headers in SurrealDB | introduced 0 |  | 2026-07-18 |
| [GHSA-h5q3-3v5q-v5j8](https://github.com/advisories/GHSA-h5q3-3v5q-v5j8) (withdrawn) | CRITICAL | Duplicate Advisory: SurrealDB server-takeover via SurrealQL injection on backup import | introduced 0 |  | 2026-07-18 |
| [GHSA-j9rh-f527-3x87](https://github.com/advisories/GHSA-j9rh-f527-3x87) (withdrawn) | HIGH | Duplicate Advisory: Improper Authorization in Select Permissions | introduced 0 |  | 2026-07-18 |
| [GHSA-vp9r-94xg-q7q8](https://github.com/advisories/GHSA-vp9r-94xg-q7q8) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB allows bypass of deny-net flags via DNS resolution | introduced 2.1.0, last_affected 2.1.7 |  | 2026-07-18 |
| [GHSA-xhwm-9486-8rgr](https://github.com/advisories/GHSA-xhwm-9486-8rgr) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB bypass of deny-net flags via redirect results in server-side request forgery (SSRF) | introduced 0 |  | 2026-07-18 |
| [GHSA-9qjc-q7hw-vw5r](https://github.com/advisories/GHSA-9qjc-q7hw-vw5r) (withdrawn) | HIGH | Duplicate Advisory: Uncaught Exception in Macro Expecting Native Function to Exist | introduced 0, last_affected 1.1.1 |  | 2026-07-18 |
| [GHSA-9qrf-6whp-92w3](https://github.com/advisories/GHSA-9qrf-6whp-92w3) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB has an Uncaught Exception Handling Nonexistent Role | introduced 0 |  | 2026-07-18 |
| [GHSA-hgp5-pm7v-q8vg](https://github.com/advisories/GHSA-hgp5-pm7v-q8vg) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB vulnerable to Improper Authentication when Changing Databases as Scope User | introduced 0, last_affected 1.5.3 |  | 2026-07-18 |
| [GHSA-xw2c-hrr9-4xwr](https://github.com/advisories/GHSA-xw2c-hrr9-4xwr) (CVE-2024-58362) (withdrawn) | HIGH | Duplicate Advisory: Untrusted Query Object Evaluation in RPC API | introduced 0 |  | 2026-07-18 |
| [GHSA-m8pp-qc66-6pgp](https://github.com/advisories/GHSA-m8pp-qc66-6pgp) (withdrawn) | HIGH | Duplicate Advisory: Full Table Permissions by Default | introduced 0 |  | 2026-07-18 |
| [GHSA-vmg6-53r4-jhpw](https://github.com/advisories/GHSA-vmg6-53r4-jhpw) (withdrawn) | LOW | Duplicate Advisory: SurrealDB has Silent Failure to Overwrite Table Definition of Relation Type | introduced 2.0.0 |  | 2026-07-18 |
| [GHSA-2f98-6626-h2p2](https://github.com/advisories/GHSA-2f98-6626-h2p2) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB: Indexed ORDER BY leaks the value ordering of a SELECT-restricted field | introduced 3.0.0 |  | 2026-07-17 |
| [GHSA-whwg-vh4f-pmmf](https://github.com/advisories/GHSA-whwg-vh4f-pmmf) (CVE-2026-49997) | MODERATE | SurrealDB: Edge PERMISSIONS FOR delete bypassed when a connected node is deleted | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-fwg2-gr34-q3w8](https://github.com/advisories/GHSA-fwg2-gr34-q3w8) (CVE-2026-63761) | MODERATE | SurrealDB: ES512 silently downgraded to ES384 due to jsonwebtoken crate limitation | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-c8jx-96c9-8xrp](https://github.com/advisories/GHSA-c8jx-96c9-8xrp) | MODERATE | SurrealDB: Field-level SELECT permissions bypassed via indexed COUNT fast paths | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-wp87-mgvq-5j93](https://github.com/advisories/GHSA-wp87-mgvq-5j93) | MODERATE | SurrealDB: USE NS/DB implicit creation bypasses DEFINE authorization | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-97vg-427p-8hx5](https://github.com/advisories/GHSA-97vg-427p-8hx5) (CVE-2026-63743) | MODERATE | SurrealDB: Port-specific --deny-net rules silently bypassed on HTTP redirect | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-6wqw-vhfr-9999](https://github.com/advisories/GHSA-6wqw-vhfr-9999) | MODERATE | SurrealDB: Authenticated subscribers can read records hidden by SELECT permissions via LIVE subscriptions | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-f82j-v89j-mf86](https://github.com/advisories/GHSA-f82j-v89j-mf86) | MODERATE | SurrealDB: \`RELATE\` overwrites existing edge records without \`UPDATE\` permission | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-fpxg-5xmv-922m](https://github.com/advisories/GHSA-fpxg-5xmv-922m) (CVE-2026-63751) | MODERATE | SurrealDB has bypass of field-level SELECT permissions through JSON Patch \`copy\` and \`move\` with empty \`from\` | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-6g9v-7gq3-p2c6](https://github.com/advisories/GHSA-6g9v-7gq3-p2c6) (CVE-2026-63748) | MODERATE | SurrealDB: Authenticated callers can read fields hidden by field-level SELECT permissions via error messages | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-4m82-p8cx-f94j](https://github.com/advisories/GHSA-4m82-p8cx-f94j) | MODERATE | SurrealDB: LIVE query subscriptions survive session state changes, bypassing access controls | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-65rj-r9fh-jp2v](https://github.com/advisories/GHSA-65rj-r9fh-jp2v) | MODERATE | SurrealDB vulnerable to pre-auth memory amplification via unbounded \`/sql\` WebSocket frames | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-gcwr-5mrf-fvch](https://github.com/advisories/GHSA-gcwr-5mrf-fvch) (CVE-2026-63758) | MODERATE | SurrealDB: Authorization Bypass in KILL Statement Allows Termination of Other Users' Live Queries | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-4v76-cw68-4vc9](https://github.com/advisories/GHSA-4v76-cw68-4vc9) | MODERATE | SurrealDB: Crafting malicious LIVE queries writes to the database, resulting in DoS, without permission to the table required | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-6vg3-hgrw-p5gf](https://github.com/advisories/GHSA-6vg3-hgrw-p5gf) | MODERATE | SurrealDB has an Authorization Bypass via Composite Record-id Paths | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-vjjx-rfw4-rmfc](https://github.com/advisories/GHSA-vjjx-rfw4-rmfc) (CVE-2026-63746) | MODERATE | SurrealDB: Graph traversal bypasses table SELECT permissions | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-98fx-66cf-fc7c](https://github.com/advisories/GHSA-98fx-66cf-fc7c) (CVE-2026-63755) | MODERATE | SurrealDB: Scraping a TABLE with no available PERMISSIONS to current auth level | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-q8qp-67f9-wr3f](https://github.com/advisories/GHSA-q8qp-67f9-wr3f) | MODERATE | SurrealDB vulnerable to Denial of Service due to nested types annotations | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-wjjj-24cx-f28g](https://github.com/advisories/GHSA-wjjj-24cx-f28g) | HIGH | SurrealDB has unauthenticated remote DoS via malformed RPC \`use\` call | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-q729-696q-g9pq](https://github.com/advisories/GHSA-q729-696q-g9pq) (CVE-2026-63760) | HIGH | SurrealDB has Denial of Service in JSON parser due to nested objects | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-4vgr-h27g-cf9p](https://github.com/advisories/GHSA-4vgr-h27g-cf9p) | HIGH | SurrealDB: HTTP RPC Session Race Condition Allows Privilege Escalation | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-5qfp-32cf-69jh](https://github.com/advisories/GHSA-5qfp-32cf-69jh) | HIGH | SurrealDB: HTTP /rpc \`sessions\` method leaks attached session UUIDs, enabling full session hijack by anonymous callers | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-01 |
| [GHSA-jv2j-mqmw-xvv5](https://github.com/advisories/GHSA-jv2j-mqmw-xvv5) | MODERATE | SurrealDB: Denial of Service via deep operator chains | introduced 3.0.0, fixed 3.1.5 | 3.1.5 | 2026-06-19 |
| [GHSA-hv6h-hc26-q48p](https://github.com/advisories/GHSA-hv6h-hc26-q48p) (CVE-2026-63738) | MODERATE | SurrealDB: Field-level SELECT permissions bypassed via graph and reference traversals | introduced 3.1.0, fixed 3.1.5 | 3.1.5 | 2026-06-19 |
| [GHSA-h4h3-3rfj-x6fq](https://github.com/advisories/GHSA-h4h3-3rfj-x6fq) | MODERATE | SurrealDB: Indexed ORDER BY leaks the value ordering of a SELECT-restricted field | introduced 3.0.0, fixed 3.1.5 | 3.1.5 | 2026-06-19 |
| [GHSA-cc8f-fcx3-gpjr](https://github.com/advisories/GHSA-cc8f-fcx3-gpjr) | HIGH | SurrealDB: Arbitrary file read via DEFINE ANALYZER mapper() filter | introduced 0, fixed 3.1.5 | 3.1.5 | 2026-06-19 |
| [GHSA-h5rg-8p7f-47g2](https://github.com/advisories/GHSA-h5rg-8p7f-47g2) | MODERATE | SurrealDB: SSRF via JWKS URL — Redirect Following in JWT Key Fetch | introduced 0, fixed 3.1.5 | 3.1.5 | 2026-06-19 |
| [GHSA-xx7m-69ff-9crp](https://github.com/advisories/GHSA-xx7m-69ff-9crp) | MODERATE | SurrealDB vulnerable to Denial of Service through scripting function memory edge case | introduced 0, fixed 2.6.1 | 2.6.1 | 2026-02-12 |
| [GHSA-xx7m-69ff-9crp](https://github.com/advisories/GHSA-xx7m-69ff-9crp) | MODERATE | SurrealDB vulnerable to Denial of Service through scripting function memory edge case | introduced 3.0.0-alpha.8, fixed 3.0.0-beta.3 | 3.0.0-beta.3 | 2026-02-12 |
| [GHSA-3v2x-9xcv-2v2v](https://github.com/advisories/GHSA-3v2x-9xcv-2v2v) | HIGH | SurrealDB Affected by Confused Deputy Privilege Escalation through Future Fields and Functions | introduced 0, fixed 2.5.0 | 2.5.0 | 2026-01-22 |
| [GHSA-3v2x-9xcv-2v2v](https://github.com/advisories/GHSA-3v2x-9xcv-2v2v) | HIGH | SurrealDB Affected by Confused Deputy Privilege Escalation through Future Fields and Functions | introduced 3.0.0-alpha.1, fixed 3.0.0-beta.3 | 3.0.0-beta.3 | 2026-01-22 |
| [GHSA-98f8-j56x-2hh4](https://github.com/advisories/GHSA-98f8-j56x-2hh4) (withdrawn) | MODERATE | Duplicate Advisory: SurrealDB is Vulnerable to Unauthorized Data Exposure via LIVE Query Subscriptions | introduced 2.3.0 |  | 2025-09-26 |
| [GHSA-5q9x-554g-9jgg](https://github.com/advisories/GHSA-5q9x-554g-9jgg) (CVE-2025-71398) | MODERATE | SurrealDB bypass of deny-net flags via redirect results in server-side request forgery (SSRF) | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-11 |
| [GHSA-5q9x-554g-9jgg](https://github.com/advisories/GHSA-5q9x-554g-9jgg) (CVE-2025-71398) | MODERATE | SurrealDB bypass of deny-net flags via redirect results in server-side request forgery (SSRF) | introduced 2.1.0, fixed 2.1.5 | 2.1.5 | 2025-04-11 |
| [GHSA-5q9x-554g-9jgg](https://github.com/advisories/GHSA-5q9x-554g-9jgg) (CVE-2025-71398) | MODERATE | SurrealDB bypass of deny-net flags via redirect results in server-side request forgery (SSRF) | introduced 0, fixed 2.0.5 | 2.0.5 | 2025-04-11 |
| [GHSA-pxw4-94j3-v9pf](https://github.com/advisories/GHSA-pxw4-94j3-v9pf) | HIGH | SurrealDB CPU exhaustion via custom functions result in total DoS | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-11 |
| [GHSA-pxw4-94j3-v9pf](https://github.com/advisories/GHSA-pxw4-94j3-v9pf) | HIGH | SurrealDB CPU exhaustion via custom functions result in total DoS | introduced 2.1.0, fixed 2.1.5 | 2.1.5 | 2025-04-11 |
| [GHSA-pxw4-94j3-v9pf](https://github.com/advisories/GHSA-pxw4-94j3-v9pf) | HIGH | SurrealDB CPU exhaustion via custom functions result in total DoS | introduced 0, fixed 2.0.5 | 2.0.5 | 2025-04-11 |
| [GHSA-3824-qmfq-2qv7](https://github.com/advisories/GHSA-3824-qmfq-2qv7) | LOW | SurrealDB no JavaScript script function default timeout could facilitate DoS | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-11 |
| [GHSA-3824-qmfq-2qv7](https://github.com/advisories/GHSA-3824-qmfq-2qv7) | LOW | SurrealDB no JavaScript script function default timeout could facilitate DoS | introduced 0, fixed 2.0.5 | 2.0.5 | 2025-04-11 |
| [GHSA-3824-qmfq-2qv7](https://github.com/advisories/GHSA-3824-qmfq-2qv7) | LOW | SurrealDB no JavaScript script function default timeout could facilitate DoS | introduced 2.1.0, fixed 2.1.5 | 2.1.5 | 2025-04-11 |
| [GHSA-3633-g6mg-p6qq](https://github.com/advisories/GHSA-3633-g6mg-p6qq) | HIGH | SurrealDB memory exhaustion via string:\:replace using regex | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-11 |
| [GHSA-3633-g6mg-p6qq](https://github.com/advisories/GHSA-3633-g6mg-p6qq) | HIGH | SurrealDB memory exhaustion via string:\:replace using regex | introduced 2.1.0, fixed 2.1.5 | 2.1.5 | 2025-04-11 |
| [GHSA-3633-g6mg-p6qq](https://github.com/advisories/GHSA-3633-g6mg-p6qq) | HIGH | SurrealDB memory exhaustion via string:\:replace using regex | introduced 0, fixed 2.0.5 | 2.0.5 | 2025-04-11 |
| [GHSA-ccj3-5p93-8p42](https://github.com/advisories/GHSA-ccj3-5p93-8p42) (CVE-2025-71392) | CRITICAL | SurrealDB server-takeover via SurrealQL injection on backup import | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-11 |
| [GHSA-ccj3-5p93-8p42](https://github.com/advisories/GHSA-ccj3-5p93-8p42) (CVE-2025-71392) | CRITICAL | SurrealDB server-takeover via SurrealQL injection on backup import | introduced 2.1.0, fixed 2.1.5 | 2.1.5 | 2025-04-11 |
| [GHSA-ccj3-5p93-8p42](https://github.com/advisories/GHSA-ccj3-5p93-8p42) (CVE-2025-71392) | CRITICAL | SurrealDB server-takeover via SurrealQL injection on backup import | introduced 0, fixed 2.0.5 | 2.0.5 | 2025-04-11 |
| [GHSA-2cvj-g5r5-jrrg](https://github.com/advisories/GHSA-2cvj-g5r5-jrrg) | LOW | SurrealDB has local file read of 2-column TSV files via analyzers | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-10 |
| [GHSA-2cvj-g5r5-jrrg](https://github.com/advisories/GHSA-2cvj-g5r5-jrrg) | LOW | SurrealDB has local file read of 2-column TSV files via analyzers | introduced 0, fixed 2.1.5 | 2.1.5 | 2025-04-10 |
| [GHSA-m7rc-8w7m-r9qr](https://github.com/advisories/GHSA-m7rc-8w7m-r9qr) | MODERATE | SurrealDB vulnerable to memory exhaustion via nested functions and scripts | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-10 |
| [GHSA-m7rc-8w7m-r9qr](https://github.com/advisories/GHSA-m7rc-8w7m-r9qr) | MODERATE | SurrealDB vulnerable to memory exhaustion via nested functions and scripts | introduced 2.1.0, fixed 2.1.5 | 2.1.5 | 2025-04-10 |
| [GHSA-m7rc-8w7m-r9qr](https://github.com/advisories/GHSA-m7rc-8w7m-r9qr) | MODERATE | SurrealDB vulnerable to memory exhaustion via nested functions and scripts | introduced 0, fixed 2.0.5 | 2.0.5 | 2025-04-10 |
| [GHSA-rq86-9m6r-cm3g](https://github.com/advisories/GHSA-rq86-9m6r-cm3g) | HIGH | SurrealDB has uncaught exception in Net module that leads to database crash | introduced 2.2.0, fixed 2.2.2 | 2.2.2 | 2025-04-10 |
| [GHSA-rq86-9m6r-cm3g](https://github.com/advisories/GHSA-rq86-9m6r-cm3g) | HIGH | SurrealDB has uncaught exception in Net module that leads to database crash | introduced 2.1.0, fixed 2.1.5 | 2.1.5 | 2025-04-10 |
| [GHSA-rq86-9m6r-cm3g](https://github.com/advisories/GHSA-rq86-9m6r-cm3g) | HIGH | SurrealDB has uncaught exception in Net module that leads to database crash | introduced 0, fixed 2.0.5 | 2.0.5 | 2025-04-10 |
| [GHSA-27vq-hv74-7cqp](https://github.com/advisories/GHSA-27vq-hv74-7cqp) (CVE-2024-58356) | LOW | SurrealDB has Silent Failure to Overwrite Table Definition of Relation Type | introduced 2.0.0, fixed 2.1.4 | 2.1.4 | 2024-12-16 |
| [GHSA-m52v-24p8-654f](https://github.com/advisories/GHSA-m52v-24p8-654f) | MODERATE | SurrealDB has an Uncaught Exception Sorting Tables by Random Order | introduced 0, fixed 2.1.0 | 2.1.0 | 2024-11-22 |
| [GHSA-jc55-246c-r88f](https://github.com/advisories/GHSA-jc55-246c-r88f) (CVE-2024-58358) | MODERATE | SurrealDB has an Uncaught Exception Handling Nonexistent Role | introduced 0, fixed 2.1.0 | 2.1.0 | 2024-11-22 |
| [GHSA-h4f5-h82v-5w4r](https://github.com/advisories/GHSA-h4f5-h82v-5w4r) | MODERATE | SurrealDB has an Uncaught Exception in Function Generating Random Time | introduced 0, fixed 2.1.0 | 2.1.0 | 2024-11-22 |
| [GHSA-9722-9j67-vjcr](https://github.com/advisories/GHSA-9722-9j67-vjcr) (CVE-2024-58367) | HIGH | SurrealDB: Improper Authorization in Select Permissions | introduced 0, fixed 2.0.4 | 2.0.4 | 2024-10-08 |
| [GHSA-qjrv-v6qp-x99x](https://github.com/advisories/GHSA-qjrv-v6qp-x99x) | HIGH | SurrealDB has an Uncaught Exception Handling Parsing Errors on Empty Strings | introduced 2.0.0, fixed 2.0.4 | 2.0.4 | 2024-10-08 |
| [GHSA-64f8-pjgr-9wmr](https://github.com/advisories/GHSA-64f8-pjgr-9wmr) | HIGH | Untrusted Query Object Evaluation in RPC API | introduced 0, fixed 1.5.5 | 1.5.5 | 2024-09-11 |
| [GHSA-64f8-pjgr-9wmr](https://github.com/advisories/GHSA-64f8-pjgr-9wmr) | HIGH | Untrusted Query Object Evaluation in RPC API | introduced 2.0.0-beta.1, fixed 2.0.0-beta.3 | 2.0.0-beta.3 | 2024-09-11 |
| [GHSA-gh9f-6xm2-c4j2](https://github.com/advisories/GHSA-gh9f-6xm2-c4j2) | MODERATE | SurrealDB vulnerable to Improper Authentication when Changing Databases as Scope User | introduced 0, fixed 1.5.4 | 1.5.4 | 2024-07-11 |
| [GHSA-gh9f-6xm2-c4j2](https://github.com/advisories/GHSA-gh9f-6xm2-c4j2) | MODERATE | SurrealDB vulnerable to Improper Authentication when Changing Databases as Scope User | introduced 2.0.0-alpha.1, fixed 2.0.0-alpha.6 | 2.0.0-alpha.6 | 2024-07-11 |
| [GHSA-q3gg-m8hr-h4x4](https://github.com/advisories/GHSA-q3gg-m8hr-h4x4) | HIGH | Externally Controlled Format String in Scripting Functions | introduced 0, fixed 1.1.1 | 1.1.1 | 2024-02-21 |
| [GHSA-6wr5-jmpr-mjcx](https://github.com/advisories/GHSA-6wr5-jmpr-mjcx) | MODERATE | Uncaught Exception in Macro Expecting Native Function to Exist | introduced 0, fixed 1.2.0 | 1.2.0 | 2024-02-21 |
| [GHSA-8xff-473h-f863](https://github.com/advisories/GHSA-8xff-473h-f863) | MODERATE | Uncaught Exception Handling Parsing Errors on Line Terminators | introduced 0, fixed 1.2.1 | 1.2.1 | 2024-02-21 |
| [GHSA-58j9-j2fj-v8f4](https://github.com/advisories/GHSA-58j9-j2fj-v8f4) | HIGH | SurrealDB vulnerable to Uncontrolled CPU Consumption via WebSocket Interface | introduced 0, fixed 1.1.0 | 1.1.0 | 2024-01-19 |
| [GHSA-6r8p-hpg7-825g](https://github.com/advisories/GHSA-6r8p-hpg7-825g) | MODERATE | Uncontrolled Recursion in SurrealQL Parsing | introduced 0, fixed 1.1.0 | 1.1.0 | 2024-01-18 |
| [GHSA-m24x-r6q3-2vp9](https://github.com/advisories/GHSA-m24x-r6q3-2vp9) (CVE-2024-58368) | HIGH | Uncaught Exception processing HTTP Headers in SurrealDB | introduced 0, fixed 1.1.0 | 1.1.0 | 2024-01-18 |
| [GHSA-jm4v-58r5-66hj](https://github.com/advisories/GHSA-jm4v-58r5-66hj) | MODERATE | Uncaught Exception in surrealdb | introduced 0, fixed 1.1.1 | 1.1.1 | 2024-01-18 |
| [GHSA-x5fr-7hhj-34j3](https://github.com/advisories/GHSA-x5fr-7hhj-34j3) (CVE-2023-54366) | HIGH | SurrealDB: Full Table Permissions by Default | introduced 0, fixed 1.0.1 | 1.0.1 | 2023-12-15 |
