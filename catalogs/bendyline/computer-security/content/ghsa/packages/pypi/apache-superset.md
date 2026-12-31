---
id: "ghsa-package-pypi-apache-superset"
title: "apache-superset"
aliases:
  - "PyPI/apache-superset"
  - "apache-superset (PyPI)"
  - "pkg:pypi/apache-superset"
ghsaPackage:
  ecosystem: "PyPI"
  name: "apache-superset"
  advisories: 87
  moderate: 66
  high: 17
  low: 2
  critical: 2
  latest: "2026-07-30"
---

# apache-superset

Security advisories reviewed by GitHub for the PyPI package apache-superset: 87 advisories (2 critical, 17 high, 66 moderate, 2 low), most recently published 2026-07-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=apache-superset>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-92hr-7q6h-w7c4](https://github.com/advisories/GHSA-92hr-7q6h-w7c4) (CVE-2026-23985) | MODERATE | Apache Superset Regular Expression Denial of Service (ReDoS) vulnerability | introduced 0, fixed 6.0.0 | 6.0.0 | 2026-07-30 |
| [GHSA-m2w6-cg52-6hhj](https://github.com/advisories/GHSA-m2w6-cg52-6hhj) (CVE-2026-23981) | MODERATE | Apache Superset Improper Authorization vulnerability | introduced 0, fixed 6.0.0 | 6.0.0 | 2026-07-30 |
| [GHSA-3m2g-v7jf-7fxc](https://github.com/advisories/GHSA-3m2g-v7jf-7fxc) (CVE-2026-23982) | HIGH | Apache Superset Improper Authorization allows low-privileged users to bypass access controls | introduced 0, fixed 6.0.0 | 6.0.0 | 2026-02-24 |
| [GHSA-48m2-v2r8-h23m](https://github.com/advisories/GHSA-48m2-v2r8-h23m) (CVE-2026-23969) | MODERATE | Apache Superset: Incomplete DISALLOWED_SQL_FUNCTIONS default list for ClickHouse engine | introduced 0, fixed 4.1.2 | 4.1.2 | 2026-02-24 |
| [GHSA-gvxg-9hqx-f4rg](https://github.com/advisories/GHSA-gvxg-9hqx-f4rg) (CVE-2026-23980) | MODERATE | Apache Superset allows privileged users to conduct error-based SQL Injection | introduced 0, fixed 6.0.0 | 6.0.0 | 2026-02-24 |
| [GHSA-h294-8fxm-m2pj](https://github.com/advisories/GHSA-h294-8fxm-m2pj) (CVE-2026-23983) | LOW | Apache Superset allows authenticated users to view sensitive data without explicit permissions | introduced 0, fixed 6.0.0 | 6.0.0 | 2026-02-24 |
| [GHSA-mwf2-qr4v-94h2](https://github.com/advisories/GHSA-mwf2-qr4v-94h2) (CVE-2026-23984) | HIGH | Apache Superset: Read-Only Bypass via Improper Input Validation on PostgreSQL Connections | introduced 0, fixed 6.0.0 | 6.0.0 | 2026-02-24 |
| [GHSA-9g5x-mm39-wg9r](https://github.com/advisories/GHSA-9g5x-mm39-wg9r) (CVE-2025-55673) | MODERATE | Apache Superset data query improperly discloses database schema information to low-privileged guest user | introduced 0, fixed 4.1.3.post1 | 4.1.3.post1 | 2025-08-14 |
| [GHSA-fj97-2v9x-w5m4](https://github.com/advisories/GHSA-fj97-2v9x-w5m4) (CVE-2025-55672) | MODERATE | Apache Superset's chart visualization has a stored Cross-Site Scripting (XSS) vulnerability | introduced 0, fixed 5.0.0 | 5.0.0 | 2025-08-14 |
| [GHSA-fxgf-3xh6-m2pp](https://github.com/advisories/GHSA-fxgf-3xh6-m2pp) (CVE-2025-55674) | MODERATE | Apache Superset has bypass of \`DISALLOWED_SQL_FUNCTIONS\` that allows execution of blocked SQL functions | introduced 0, fixed 5.0.0 | 5.0.0 | 2025-08-14 |
| [GHSA-mhpq-m962-mg92](https://github.com/advisories/GHSA-mhpq-m962-mg92) (CVE-2025-55675) | MODERATE | Apache Superset allows authenticated users to discover metadata about datasources they don't have permission to access | introduced 0, fixed 5.0.0 | 5.0.0 | 2025-08-14 |
| [GHSA-8w7f-8pr9-xgwj](https://github.com/advisories/GHSA-8w7f-8pr9-xgwj) (CVE-2025-48912) | HIGH | Apache Superset: Improper authorization bypass on row level security via SQL Injection | introduced 0, fixed 4.1.2 | 4.1.2 | 2025-05-30 |
| [GHSA-w6c7-j32f-rq8j](https://github.com/advisories/GHSA-w6c7-j32f-rq8j) (CVE-2025-27696) | MODERATE | Apache Superset Allows Ownership Takeover | introduced 0, fixed 4.1.2 | 4.1.2 | 2025-05-13 |
| [GHSA-787v-v9vq-4rgv](https://github.com/advisories/GHSA-787v-v9vq-4rgv) (CVE-2024-55633) | HIGH | Apache Superset: SQLLab Improper readonly query validation allows unauthorized write access | introduced 0, fixed 4.1.0 | 4.1.0 | 2024-12-12 |
| [GHSA-2cx9-54hp-r698](https://github.com/advisories/GHSA-2cx9-54hp-r698) (CVE-2024-53948) | MODERATE | Apache Superset: Error verbosity exposes metadata in analytics databases | introduced 0, fixed 4.1.0 | 4.1.0 | 2024-12-09 |
| [GHSA-35fc-9hrj-3585](https://github.com/advisories/GHSA-35fc-9hrj-3585) (CVE-2024-53949) | HIGH | Apache Superset: Lower privilege users are able to create Role when FAB_ADD_SECURITY_API is enabled | introduced 2.0.0, fixed 4.1.0 | 4.1.0 | 2024-12-09 |
| [GHSA-92qf-8gh3-gwcm](https://github.com/advisories/GHSA-92qf-8gh3-gwcm) (CVE-2024-53947) | LOW | Apache Superset: Improper SQL authorisation, parse not checking for specific postgres functions | introduced 0, fixed 4.1.0 | 4.1.0 | 2024-12-09 |
| [GHSA-2q6j-vpvr-6pvj](https://github.com/advisories/GHSA-2q6j-vpvr-6pvj) (CVE-2024-39887) | MODERATE | Apache Superset vulnerable to improper SQL authorization | introduced 0, fixed 4.0.2 | 4.0.2 | 2024-07-16 |
| [GHSA-hcr7-cqwc-q5gq](https://github.com/advisories/GHSA-hcr7-cqwc-q5gq) (CVE-2024-34693) | MODERATE | Apache Superset server arbitrary file read | introduced 0, fixed 3.1.3 | 3.1.3 | 2024-06-20 |
| [GHSA-hcr7-cqwc-q5gq](https://github.com/advisories/GHSA-hcr7-cqwc-q5gq) (CVE-2024-34693) | MODERATE | Apache Superset server arbitrary file read | introduced 4.0.0, fixed 4.0.1 | 4.0.1 | 2024-06-20 |
| [GHSA-v7q3-5rqm-x7m9](https://github.com/advisories/GHSA-v7q3-5rqm-x7m9) (CVE-2024-23952) (withdrawn) | MODERATE | Duplicate Advisory: Apache Superset uncontrolled resource consumption | introduced 0, fixed 2.1.2 | 2.1.2 | 2024-05-30 |
| [GHSA-v7q3-5rqm-x7m9](https://github.com/advisories/GHSA-v7q3-5rqm-x7m9) (CVE-2024-23952) (withdrawn) | MODERATE | Duplicate Advisory: Apache Superset uncontrolled resource consumption | introduced 3.0.0, fixed 3.0.1 | 3.0.1 | 2024-05-30 |
| [GHSA-299q-3p96-5898](https://github.com/advisories/GHSA-299q-3p96-5898) (CVE-2024-28148) | MODERATE | Apache Superset Incorrect Authorization vulnerability | introduced 0, fixed 3.1.2 | 3.1.2 | 2024-05-07 |
| [GHSA-3v9r-885j-762g](https://github.com/advisories/GHSA-3v9r-885j-762g) (CVE-2024-26016) | MODERATE | Apache Superset: Improper authorization validation on dashboards and charts import | introduced 0, fixed 3.0.4 | 3.0.4 | 2024-02-28 |
| [GHSA-3v9r-885j-762g](https://github.com/advisories/GHSA-3v9r-885j-762g) (CVE-2024-26016) | MODERATE | Apache Superset: Improper authorization validation on dashboards and charts import | introduced 3.1.0, fixed 3.1.1 | 3.1.1 | 2024-02-28 |
| [GHSA-wr6g-9wcr-cmqj](https://github.com/advisories/GHSA-wr6g-9wcr-cmqj) (CVE-2024-24779) | MODERATE | Apache Superset: Improper data authorization when creating a new dataset | introduced 0, fixed 3.0.4 | 3.0.4 | 2024-02-28 |
| [GHSA-wr6g-9wcr-cmqj](https://github.com/advisories/GHSA-wr6g-9wcr-cmqj) (CVE-2024-24779) | MODERATE | Apache Superset: Improper data authorization when creating a new dataset | introduced 3.1.0, fixed 3.1.1 | 3.1.1 | 2024-02-28 |
| [GHSA-5474-f7g5-273q](https://github.com/advisories/GHSA-5474-f7g5-273q) (CVE-2024-24773) | MODERATE | Apache Superset: Improper validation of SQL statements allows for unauthorized access to data | introduced 0, fixed 3.0.4 | 3.0.4 | 2024-02-28 |
| [GHSA-5474-f7g5-273q](https://github.com/advisories/GHSA-5474-f7g5-273q) (CVE-2024-24773) | MODERATE | Apache Superset: Improper validation of SQL statements allows for unauthorized access to data | introduced 3.1.0, fixed 3.1.1 | 3.1.1 | 2024-02-28 |
| [GHSA-m6jm-3v38-76j4](https://github.com/advisories/GHSA-m6jm-3v38-76j4) (CVE-2024-24772) | MODERATE | Apache Superset: Improper Neutralization of custom SQL on embedded context | introduced 0, fixed 3.0.4 | 3.0.4 | 2024-02-28 |
| [GHSA-m6jm-3v38-76j4](https://github.com/advisories/GHSA-m6jm-3v38-76j4) (CVE-2024-24772) | MODERATE | Apache Superset: Improper Neutralization of custom SQL on embedded context | introduced 3.1.0, fixed 3.1.1 | 3.1.1 | 2024-02-28 |
| [GHSA-h7r6-8qmm-hj5r](https://github.com/advisories/GHSA-h7r6-8qmm-hj5r) (CVE-2024-27315) | MODERATE | Apache Superset: Improper error handling on alerts | introduced 0, fixed 3.0.4 | 3.0.4 | 2024-02-28 |
| [GHSA-h7r6-8qmm-hj5r](https://github.com/advisories/GHSA-h7r6-8qmm-hj5r) (CVE-2024-27315) | MODERATE | Apache Superset: Improper error handling on alerts | introduced 3.1.0, fixed 3.1.1 | 3.1.1 | 2024-02-28 |
| [GHSA-rwhh-6x83-84v6](https://github.com/advisories/GHSA-rwhh-6x83-84v6) (CVE-2023-49657) | CRITICAL | Cross-site Scripting in Apache superset | introduced 0, fixed 3.0.3 | 3.0.3 | 2024-01-23 |
| [GHSA-95mg-jgfx-54v9](https://github.com/advisories/GHSA-95mg-jgfx-54v9) (CVE-2023-46104) | MODERATE | Apache Superset uncontrolled resource consumption | introduced 0, fixed 2.1.2 | 2.1.2 | 2023-12-19 |
| [GHSA-95mg-jgfx-54v9](https://github.com/advisories/GHSA-95mg-jgfx-54v9) (CVE-2023-46104) | MODERATE | Apache Superset uncontrolled resource consumption | introduced 3.0.0, fixed 3.1.0rc1 | 3.1.0rc1 | 2023-12-19 |
| [GHSA-g49j-j489-3xpf](https://github.com/advisories/GHSA-g49j-j489-3xpf) (CVE-2023-49734) | HIGH | Apache Superset incorrect write permissions vulnerability | introduced 0, fixed 2.1.3 | 2.1.3 | 2023-12-19 |
| [GHSA-g49j-j489-3xpf](https://github.com/advisories/GHSA-g49j-j489-3xpf) (CVE-2023-49734) | HIGH | Apache Superset incorrect write permissions vulnerability | introduced 3.0.0, fixed 3.0.2 | 3.0.2 | 2023-12-19 |
| [GHSA-jfxj-xf67-x723](https://github.com/advisories/GHSA-jfxj-xf67-x723) (CVE-2023-49736) | MODERATE | Apache Superset SQL injection vulnerability | introduced 0, fixed 2.1.3 | 2.1.3 | 2023-12-19 |
| [GHSA-jfxj-xf67-x723](https://github.com/advisories/GHSA-jfxj-xf67-x723) (CVE-2023-49736) | MODERATE | Apache Superset SQL injection vulnerability | introduced 3.0.0, fixed 3.0.2 | 3.0.2 | 2023-12-19 |
| [GHSA-f678-j579-4xf5](https://github.com/advisories/GHSA-f678-j579-4xf5) (CVE-2023-40610) | HIGH | Apache Superset - Elevation of Privilege | introduced 0, fixed 2.1.2 | 2.1.2 | 2023-11-28 |
| [GHSA-3hp7-4qq4-v5c6](https://github.com/advisories/GHSA-3hp7-4qq4-v5c6) (CVE-2023-42504) | MODERATE | Apache Superset Allocation of Resources Without Limits or Throttling vulnerability | introduced 0, fixed 3.0.0 | 3.0.0 | 2023-11-28 |
| [GHSA-fgpw-4w69-j256](https://github.com/advisories/GHSA-fgpw-4w69-j256) (CVE-2023-42505) | MODERATE | Apache Superset Exposure of Sensitive Information to an Unauthorized Actor vulnerability | introduced 0, fixed 3.0.0 | 3.0.0 | 2023-11-28 |
| [GHSA-hc74-9vjm-c9xv](https://github.com/advisories/GHSA-hc74-9vjm-c9xv) (CVE-2023-42502) | MODERATE | Apache Superset Open Redirect vulnerability | introduced 0, fixed 3.0.0 | 3.0.0 | 2023-11-28 |
| [GHSA-392c-vjfv-h7wr](https://github.com/advisories/GHSA-392c-vjfv-h7wr) (withdrawn) | MODERATE | Duplicate Advisory: Apache Superset - Elevation of Privilege | introduced 0, fixed 2.1.2 | 2.1.2 | 2023-11-27 |
| [GHSA-vv65-fjfj-4736](https://github.com/advisories/GHSA-vv65-fjfj-4736) (CVE-2023-42501) | MODERATE | Apache Superset has Incorrect Default Permissions | introduced 0, fixed 2.1.2 | 2.1.2 | 2023-11-27 |
| [GHSA-wq8q-99p5-xfrw](https://github.com/advisories/GHSA-wq8q-99p5-xfrw) (CVE-2023-43701) | MODERATE | Apache Superset Cross-site Scripting vulnerability | introduced 0, fixed 2.1.2 | 2.1.2 | 2023-11-27 |
| [GHSA-95ch-p3gw-23qg](https://github.com/advisories/GHSA-95ch-p3gw-23qg) (CVE-2023-32672) | MODERATE | Apache Superset has incorrect authorization check | introduced 0, last_affected 2.1.0 |  | 2023-09-06 |
| [GHSA-fj4x-m62j-wvwg](https://github.com/advisories/GHSA-fj4x-m62j-wvwg) (CVE-2023-37941) | MODERATE | Apache Superset Deserialization of Untrusted Data vulnerability | introduced 1.5.0, fixed 2.1.1 | 2.1.1 | 2023-09-06 |
| [GHSA-fm4q-j8g4-c9j4](https://github.com/advisories/GHSA-fm4q-j8g4-c9j4) (CVE-2023-39265) | MODERATE | Apache Superset Improper Input Validation vulnerability | introduced 0, last_affected 2.1.0 |  | 2023-09-06 |
| [GHSA-4fg9-5w46-xmrj](https://github.com/advisories/GHSA-4fg9-5w46-xmrj) (CVE-2023-36388) | MODERATE | Apache Superset Server Side Request Forgery vulnerability | introduced 0, last_affected 2.1.0 |  | 2023-09-06 |
| [GHSA-9832-mgg4-3gr6](https://github.com/advisories/GHSA-9832-mgg4-3gr6) (CVE-2023-36387) | MODERATE | Apache Superset has improper default REST API permission for Gamma users | introduced 0, last_affected 2.1.0 |  | 2023-09-06 |
| [GHSA-9qc3-p9jq-2x27](https://github.com/advisories/GHSA-9qc3-p9jq-2x27) (CVE-2023-27526) | MODERATE | Apache Superset users may incorrectly create resources using the import charts feature | introduced 0, last_affected 2.1.0 |  | 2023-09-06 |
| [GHSA-cpvx-2365-466c](https://github.com/advisories/GHSA-cpvx-2365-466c) (CVE-2023-39264) | MODERATE | Apache Superset may expose internal traces on REST API endpoints | introduced 0, last_affected 2.1.0 |  | 2023-09-06 |
| [GHSA-v594-2c97-hx38](https://github.com/advisories/GHSA-v594-2c97-hx38) (CVE-2023-27523) | MODERATE | Apache Superset vulnerable to improper data authorization | introduced 0, last_affected 2.1.0 |  | 2023-09-06 |
| [GHSA-cmjc-52fg-9f7j](https://github.com/advisories/GHSA-cmjc-52fg-9f7j) (CVE-2023-30776) | MODERATE | Apache Superset vulnerable to Exposure of Sensitive Information | introduced 1.3.0, fixed 2.1.0 | 2.1.0 | 2023-07-06 |
| [GHSA-fxjg-28fm-pfxh](https://github.com/advisories/GHSA-fxjg-28fm-pfxh) (CVE-2023-25504) | MODERATE | Apache Superset Server-Side Request Forgery vulnerability | introduced 0, fixed 2.1.0 | 2.1.0 | 2023-07-06 |
| [GHSA-5cx2-vq3h-x52c](https://github.com/advisories/GHSA-5cx2-vq3h-x52c) (CVE-2023-27524) (known exploited: [CVE-2023-27524](../../../kev/2024/CVE-2023-27524.md)) | HIGH | Apache superset missing check for default SECRET_KEY | introduced 0, fixed 2.1.0 | 2.1.0 | 2023-04-24 |
| [GHSA-7jhg-8m74-6f6g](https://github.com/advisories/GHSA-7jhg-8m74-6f6g) (CVE-2023-27525) | MODERATE | Apache Superset vulnerable to Improper Authorization | introduced 0, last_affected 2.0.1 |  | 2023-04-17 |
| [GHSA-7222-r37x-8q3m](https://github.com/advisories/GHSA-7222-r37x-8q3m) (CVE-2022-43719) | HIGH | Apache Superset vulnerable to Cross-Site Request Forgery via legacy REST API endpoints | introduced 0, last_affected 1.5.2 |  | 2023-01-16 |
| [GHSA-7222-r37x-8q3m](https://github.com/advisories/GHSA-7222-r37x-8q3m) (CVE-2022-43719) | HIGH | Apache Superset vulnerable to Cross-Site Request Forgery via legacy REST API endpoints | versions 2.0.0 |  | 2023-01-16 |
| [GHSA-79x5-cv79-49rj](https://github.com/advisories/GHSA-79x5-cv79-49rj) (CVE-2022-43718) | MODERATE | Apache Superset is vulnerable to Cross-Site Scripting (XSS) | introduced 0, last_affected 1.5.2 |  | 2023-01-16 |
| [GHSA-79x5-cv79-49rj](https://github.com/advisories/GHSA-79x5-cv79-49rj) (CVE-2022-43718) | MODERATE | Apache Superset is vulnerable to Cross-Site Scripting (XSS) | versions 2.0.0 |  | 2023-01-16 |
| [GHSA-9f88-wg5r-947j](https://github.com/advisories/GHSA-9f88-wg5r-947j) (CVE-2022-43717) | MODERATE | Apache Superset vulnerable to Cross-site Scripting | introduced 0, last_affected 1.5.2 |  | 2023-01-16 |
| [GHSA-9f88-wg5r-947j](https://github.com/advisories/GHSA-9f88-wg5r-947j) (CVE-2022-43717) | MODERATE | Apache Superset vulnerable to Cross-site Scripting | versions 2.0.0 |  | 2023-01-16 |
| [GHSA-cxvp-3frm-3876](https://github.com/advisories/GHSA-cxvp-3frm-3876) (CVE-2022-41703) | MODERATE | Apache Superset's SQL Alchemy connector vulnerable to SQL Injection | introduced 0, last_affected 1.5.2 |  | 2023-01-16 |
| [GHSA-cxvp-3frm-3876](https://github.com/advisories/GHSA-cxvp-3frm-3876) (CVE-2022-41703) | MODERATE | Apache Superset's SQL Alchemy connector vulnerable to SQL Injection | versions 2.0.0 |  | 2023-01-16 |
| [GHSA-8f5j-mgx9-5hm5](https://github.com/advisories/GHSA-8f5j-mgx9-5hm5) (CVE-2022-45438) | MODERATE | Apache Superset has Improper Access Control | introduced 0, last_affected 1.5.2 |  | 2023-01-16 |
| [GHSA-8f5j-mgx9-5hm5](https://github.com/advisories/GHSA-8f5j-mgx9-5hm5) (CVE-2022-45438) | MODERATE | Apache Superset has Improper Access Control | versions 2.0.0 |  | 2023-01-16 |
| [GHSA-fcg4-pm6h-9xx2](https://github.com/advisories/GHSA-fcg4-pm6h-9xx2) (CVE-2022-43721) | MODERATE | Apache Superset Open Redirect vulnerability | introduced 0, last_affected 1.5.2 |  | 2023-01-16 |
| [GHSA-fcg4-pm6h-9xx2](https://github.com/advisories/GHSA-fcg4-pm6h-9xx2) (CVE-2022-43721) | MODERATE | Apache Superset Open Redirect vulnerability | versions 2.0.0 |  | 2023-01-16 |
| [GHSA-fpmr-qmgh-42x2](https://github.com/advisories/GHSA-fpmr-qmgh-42x2) (CVE-2022-43720) | MODERATE | Apache Superset vulnerable to Injection | introduced 0, last_affected 1.5.2 |  | 2023-01-16 |
| [GHSA-fpmr-qmgh-42x2](https://github.com/advisories/GHSA-fpmr-qmgh-42x2) (CVE-2022-43720) | MODERATE | Apache Superset vulnerable to Injection | versions 2.0.0 |  | 2023-01-16 |
| [GHSA-748r-5r8q-273m](https://github.com/advisories/GHSA-748r-5r8q-273m) (CVE-2021-37839) | MODERATE | Apache Superset allows authenticated users to access metadata they have no permission to | introduced 0, fixed 1.5.1 | 1.5.1 | 2022-07-07 |
| [GHSA-w358-rj93-r5qv](https://github.com/advisories/GHSA-w358-rj93-r5qv) (CVE-2021-27907) | MODERATE | Apache Superset Stored XSS on Dashboard markdown | introduced 0, fixed 0.38.1 | 0.38.1 | 2022-05-24 |
| [GHSA-cj7g-h7rf-h8j9](https://github.com/advisories/GHSA-cj7g-h7rf-h8j9) (CVE-2020-13948) | HIGH | Apache Superset OS Command Injection | introduced 0, fixed 0.37.1 | 0.37.1 | 2022-05-24 |
| [GHSA-5fp8-c45m-256p](https://github.com/advisories/GHSA-5fp8-c45m-256p) (CVE-2021-42250) | HIGH | Improper Encoding or Escaping of Output in Apache Superset | introduced 0, fixed 1.3.2 | 1.3.2 | 2022-05-24 |
| [GHSA-42q4-9xf9-f67x](https://github.com/advisories/GHSA-42q4-9xf9-f67x) (CVE-2021-41972) | HIGH | Apache Superset allowed for database connections password leak for authenticated users | introduced 0, fixed 1.3.2 | 1.3.2 | 2022-05-24 |
| [GHSA-f8vc-f28w-x9c9](https://github.com/advisories/GHSA-f8vc-f28w-x9c9) (CVE-2021-32609) | MODERATE | Apache Superset Cross-site Scripting (XSS) vulnerability on the Explore page | introduced 0, fixed 1.2.0 | 1.2.0 | 2022-05-24 |
| [GHSA-pg8m-4p8j-2p56](https://github.com/advisories/GHSA-pg8m-4p8j-2p56) (CVE-2021-41971) | HIGH | Apache Superset SQL Injection when template processing is enabled | introduced 0, fixed 1.3.1 | 1.3.1 | 2022-05-24 |
| [GHSA-wh73-hpcg-v32j](https://github.com/advisories/GHSA-wh73-hpcg-v32j) (CVE-2022-27479) | CRITICAL | SQL injection in apache-superset | introduced 0, fixed 1.4.2 | 1.4.2 | 2022-04-14 |
| [GHSA-hhm3-48h2-597v](https://github.com/advisories/GHSA-hhm3-48h2-597v) (CVE-2021-44451) | HIGH | Insufficiently Protected Credentials in Apache Superset | introduced 0, fixed 1.4.0 | 1.4.0 | 2022-02-02 |
| [GHSA-pfwg-rxf4-97c3](https://github.com/advisories/GHSA-pfwg-rxf4-97c3) (CVE-2021-28125) | MODERATE | Open Redirect in Apache Superset | introduced 0, fixed 1.1.0 | 1.1.0 | 2021-10-06 |
| [GHSA-77pw-c3j2-5fc8](https://github.com/advisories/GHSA-77pw-c3j2-5fc8) (CVE-2020-13952) | HIGH | Plaintext password leak in Apache Superset | introduced 0, fixed 0.37.2 | 0.37.2 | 2021-04-30 |
| [GHSA-p5w7-qmq6-pmjr](https://github.com/advisories/GHSA-p5w7-qmq6-pmjr) (CVE-2019-12413) | MODERATE | Users able to query database metadata in Apache Superset | introduced 0, fixed 0.31.0 | 0.31.0 | 2020-02-26 |
| [GHSA-9c29-9h4m-wg5p](https://github.com/advisories/GHSA-9c29-9h4m-wg5p) (CVE-2019-12414) | MODERATE | Users can view database names in Apache Superset | introduced 0, fixed 0.32.0 | 0.32.0 | 2020-02-26 |
| [GHSA-fxjm-wvj9-9c39](https://github.com/advisories/GHSA-fxjm-wvj9-9c39) (CVE-2020-1932) | MODERATE | Information disclosure in Apache Superset | introduced 0.34.0, fixed 0.35.2 | 0.35.2 | 2020-02-26 |
