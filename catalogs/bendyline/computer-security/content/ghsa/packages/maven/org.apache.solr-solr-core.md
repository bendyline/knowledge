---
id: "ghsa-package-maven-org.apache.solr-solr-core"
title: "org.apache.solr:solr-core"
aliases:
  - "Maven/org.apache.solr:solr-core"
  - "org.apache.solr:solr-core (Maven)"
  - "pkg:maven/org.apache.solr/solr-core"
  - "solr-core"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.apache.solr:solr-core"
  advisories: 47
  high: 25
  moderate: 13
  low: 2
  critical: 7
  latest: "2026-06-01"
---

# org.apache.solr\:solr-core

Security advisories reviewed by GitHub for the Maven package org.apache.solr\:solr-core: 47 advisories (7 critical, 25 high, 13 moderate, 2 low), most recently published 2026-06-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.apache.solr%3Asolr-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qhr7-h655-pw6r](https://github.com/advisories/GHSA-qhr7-h655-pw6r) (CVE-2026-44825) | HIGH | Apache Solr has hardcoded credentials in the Basic Authentication setup tool | introduced 9.4.0, last_affected 9.10.1 |  | 2026-06-01 |
| [GHSA-qhr7-h655-pw6r](https://github.com/advisories/GHSA-qhr7-h655-pw6r) (CVE-2026-44825) | HIGH | Apache Solr has hardcoded credentials in the Basic Authentication setup tool | versions 10.0.0 |  | 2026-06-01 |
| [GHSA-qr3p-2xj2-q7hq](https://github.com/advisories/GHSA-qr3p-2xj2-q7hq) (CVE-2026-22022) | HIGH | Apache Solr: Unauthorized bypass of certain "predefined permission" rules in the RuleBasedAuthorizationPlugin | introduced 5.3.0, fixed 9.10.1 | 9.10.1 | 2026-01-21 |
| [GHSA-vc2w-4v3p-2mqw](https://github.com/advisories/GHSA-vc2w-4v3p-2mqw) (CVE-2026-22444) | HIGH | Apache Solr: Insufficient file-access checking in standalone core-creation requests | introduced 8.6.0, fixed 9.10.1 | 9.10.1 | 2026-01-21 |
| [GHSA-4p5m-gvpf-f3x5](https://github.com/advisories/GHSA-4p5m-gvpf-f3x5) (CVE-2024-52012) | MODERATE | Apache Solr Relative Path Traversal vulnerability | introduced 6.6, fixed 9.8.0 | 9.8.0 | 2025-01-27 |
| [GHSA-68r2-fwcg-qpm8](https://github.com/advisories/GHSA-68r2-fwcg-qpm8) (CVE-2025-24814) | HIGH | Apache Solr vulnerable to Execution with Unnecessary Privileges | introduced 0, fixed 9.8.0 | 9.8.0 | 2025-01-27 |
| [GHSA-37vr-vmg4-jwpw](https://github.com/advisories/GHSA-37vr-vmg4-jwpw) (CVE-2023-50386) | HIGH | Apache Solr: Backup/Restore APIs allow for deployment of executables in malicious ConfigSets | introduced 6.0.0, fixed 8.11.3 | 8.11.3 | 2024-02-09 |
| [GHSA-37vr-vmg4-jwpw](https://github.com/advisories/GHSA-37vr-vmg4-jwpw) (CVE-2023-50386) | HIGH | Apache Solr: Backup/Restore APIs allow for deployment of executables in malicious ConfigSets | introduced 9.0.0, fixed 9.4.1 | 9.4.1 | 2024-02-09 |
| [GHSA-3hwc-rqwp-v36q](https://github.com/advisories/GHSA-3hwc-rqwp-v36q) (CVE-2023-50291) | HIGH | Apache Solr can leak certain passwords due to System Property redaction logic inconsistencies | introduced 6.0.0, fixed 8.11.3 | 8.11.3 | 2024-02-09 |
| [GHSA-3hwc-rqwp-v36q](https://github.com/advisories/GHSA-3hwc-rqwp-v36q) (CVE-2023-50291) | HIGH | Apache Solr can leak certain passwords due to System Property redaction logic inconsistencies | introduced 9.0.0, fixed 9.3.0 | 9.3.0 | 2024-02-09 |
| [GHSA-4wxw-42wx-2wfx](https://github.com/advisories/GHSA-4wxw-42wx-2wfx) (CVE-2023-50292) | LOW | Apache Solr Schema Designer blindly "trusts" all configsets | introduced 9.0.0, fixed 9.3.0 | 9.3.0 | 2024-02-09 |
| [GHSA-4wxw-42wx-2wfx](https://github.com/advisories/GHSA-4wxw-42wx-2wfx) (CVE-2023-50292) | LOW | Apache Solr Schema Designer blindly "trusts" all configsets | introduced 8.10.0, fixed 8.11.3 | 8.11.3 | 2024-02-09 |
| [GHSA-gg7w-pw2r-x2cq](https://github.com/advisories/GHSA-gg7w-pw2r-x2cq) (CVE-2023-50290) | MODERATE | Apache Solr allows read access to host environmet variables | introduced 9.0.0, fixed 9.3.0 | 9.3.0 | 2024-01-15 |
| [GHSA-jq2w-w7v2-69q5](https://github.com/advisories/GHSA-jq2w-w7v2-69q5) (CVE-2019-12401) | HIGH | Apache Solr vulnerable to XML Bomb | introduced 0, fixed 5.0.0 | 5.0.0 | 2022-05-24 |
| [GHSA-6cpj-3g83-q2j4](https://github.com/advisories/GHSA-6cpj-3g83-q2j4) (CVE-2012-6612) | HIGH | Improper Restriction of XML External Entity Reference in Apache Solr | introduced 0, fixed 4.1.0 | 4.1.0 | 2022-05-17 |
| [GHSA-45w3-2hvv-pfxq](https://github.com/advisories/GHSA-45w3-2hvv-pfxq) (CVE-2013-6408) | MODERATE | XML Injection in Apache Solr | introduced 0, fixed 4.3.1 | 4.3.1 | 2022-05-17 |
| [GHSA-998j-j6v9-5846](https://github.com/advisories/GHSA-998j-j6v9-5846) (CVE-2013-6407) | MODERATE | Apache Solr UpdateRequestHandler for XML resolves XML External Entities | introduced 0, fixed 4.1.0 | 4.1.0 | 2022-05-17 |
| [GHSA-j8qw-mwmv-28cg](https://github.com/advisories/GHSA-j8qw-mwmv-28cg) (CVE-2013-6397) | MODERATE | Improper Limitation of a Pathname to a Restricted Directory in Apache Solr | introduced 0, fixed 4.6.0 | 4.6.0 | 2022-05-17 |
| [GHSA-mx2h-hf7j-2x3p](https://github.com/advisories/GHSA-mx2h-hf7j-2x3p) (CVE-2015-8795) | MODERATE | Improper Neutralization of Input During Web Page Generation in Apache Solr | introduced 0, fixed 5.1.0 | 5.1.0 | 2022-05-17 |
| [GHSA-v6gf-x8fp-532v](https://github.com/advisories/GHSA-v6gf-x8fp-532v) (CVE-2015-8797) | MODERATE | Improper Neutralization of Input During Web Page Generation in Apache Solr | introduced 0, fixed 5.3.1 | 5.3.1 | 2022-05-17 |
| [GHSA-c82r-qg3w-q5mv](https://github.com/advisories/GHSA-c82r-qg3w-q5mv) (CVE-2017-7660) | HIGH | Apache Solr insecure inter-node communication | introduced 5.3.0, fixed 5.5.5 | 5.5.5 | 2022-05-14 |
| [GHSA-c82r-qg3w-q5mv](https://github.com/advisories/GHSA-c82r-qg3w-q5mv) (CVE-2017-7660) | HIGH | Apache Solr insecure inter-node communication | introduced 6.0.0, fixed 6.6.0 | 6.6.0 | 2022-05-14 |
| [GHSA-f553-j2gv-g5r9](https://github.com/advisories/GHSA-f553-j2gv-g5r9) (CVE-2017-9803) | HIGH | Apache Solr Kerberos delegation token functionality flaws | introduced 6.2.0, fixed 6.6.1 | 6.6.1 | 2022-05-14 |
| [GHSA-3c7p-vv5r-cmr5](https://github.com/advisories/GHSA-3c7p-vv5r-cmr5) (CVE-2020-13957) | CRITICAL | Incorrect Authorization in Apache Solr | introduced 6.6.0, fixed 8.6.3 | 8.6.3 | 2022-02-10 |
| [GHSA-j346-h5wc-rw2m](https://github.com/advisories/GHSA-j346-h5wc-rw2m) (CVE-2018-11802) | MODERATE | Incorrect Authorization in Apache Solr | introduced 7.0.0, fixed 7.7.0 | 7.7.0 | 2022-02-09 |
| [GHSA-j346-h5wc-rw2m](https://github.com/advisories/GHSA-j346-h5wc-rw2m) (CVE-2018-11802) | MODERATE | Incorrect Authorization in Apache Solr | introduced 0, fixed 6.6.6 | 6.6.6 | 2022-02-09 |
| [GHSA-jgcr-fg3g-qvw8](https://github.com/advisories/GHSA-jgcr-fg3g-qvw8) (CVE-2021-29262) | HIGH | Improper permission handling in Apache Solr | introduced 0, fixed 8.8.2 | 8.8.2 | 2021-05-10 |
| [GHSA-ww97-9w65-2crx](https://github.com/advisories/GHSA-ww97-9w65-2crx) (CVE-2019-17558) (known exploited: [CVE-2019-17558](../../../kev/2021/CVE-2019-17558.md)) | HIGH | Improper Input Validation in Apache Solr | introduced 5.0.0, fixed 8.4.0 | 8.4.0 | 2020-02-12 |
| [GHSA-ww97-9w65-2crx](https://github.com/advisories/GHSA-ww97-9w65-2crx) (CVE-2019-17558) (known exploited: [CVE-2019-17558](../../../kev/2021/CVE-2019-17558.md)) | HIGH | Improper Input Validation in Apache Solr | introduced 6.0.0, fixed 8.4.0 | 8.4.0 | 2020-02-12 |
| [GHSA-ww97-9w65-2crx](https://github.com/advisories/GHSA-ww97-9w65-2crx) (CVE-2019-17558) (known exploited: [CVE-2019-17558](../../../kev/2021/CVE-2019-17558.md)) | HIGH | Improper Input Validation in Apache Solr | introduced 7.0.0, fixed 8.4.0 | 8.4.0 | 2020-02-12 |
| [GHSA-ww97-9w65-2crx](https://github.com/advisories/GHSA-ww97-9w65-2crx) (CVE-2019-17558) (known exploited: [CVE-2019-17558](../../../kev/2021/CVE-2019-17558.md)) | HIGH | Improper Input Validation in Apache Solr | introduced 8.0.0, fixed 8.4.0 | 8.4.0 | 2020-02-12 |
| [GHSA-2289-pqfq-6wx7](https://github.com/advisories/GHSA-2289-pqfq-6wx7) (CVE-2019-12409) | CRITICAL | Unrestricted upload of file with dangerous type in Apache Solr | introduced 8.1.1, fixed 8.3.0 | 8.3.0 | 2020-01-28 |
| [GHSA-3gm7-v7vw-866c](https://github.com/advisories/GHSA-3gm7-v7vw-866c) (CVE-2019-0193) (known exploited: [CVE-2019-0193](../../../kev/2021/CVE-2019-0193.md)) | HIGH | XML External Entity (XXE) Injection in Apache Solr | introduced 0, fixed 8.2.0 | 8.2.0 | 2019-08-01 |
| [GHSA-vrh8-27q8-fr8f](https://github.com/advisories/GHSA-vrh8-27q8-fr8f) (CVE-2017-3164) | HIGH | Server-Side Request Forgery (SSRF) in org.apache.solr\:solr-core | introduced 1.3.0, fixed 7.7.0 | 7.7.0 | 2019-03-14 |
| [GHSA-xhcq-fv7x-grr2](https://github.com/advisories/GHSA-xhcq-fv7x-grr2) (CVE-2019-0192) | CRITICAL | Critical severity vulnerability that affects org.apache.solr\:solr-core | introduced 5.0.0, fixed 7.0.0 | 7.0.0 | 2019-03-14 |
| [GHSA-xhcq-fv7x-grr2](https://github.com/advisories/GHSA-xhcq-fv7x-grr2) (CVE-2019-0192) | CRITICAL | Critical severity vulnerability that affects org.apache.solr\:solr-core | introduced 6.0.0, fixed 7.0.0 | 7.0.0 | 2019-03-14 |
| [GHSA-387v-84cv-9qmc](https://github.com/advisories/GHSA-387v-84cv-9qmc) (CVE-2017-3163) | HIGH | Improper Limitation of a Pathname ('Path Traversal') in org.apache.solr\:solr-core | introduced 0, fixed 5.5.4 | 5.5.4 | 2018-10-18 |
| [GHSA-387v-84cv-9qmc](https://github.com/advisories/GHSA-387v-84cv-9qmc) (CVE-2017-3163) | HIGH | Improper Limitation of a Pathname ('Path Traversal') in org.apache.solr\:solr-core | introduced 6.0.0, fixed 6.4.1 | 6.4.1 | 2018-10-18 |
| [GHSA-mh7g-99w9-xpjm](https://github.com/advisories/GHSA-mh7g-99w9-xpjm) (CVE-2017-12629) | CRITICAL | Remote code execution occurs in Apache Solr | introduced 7.0.0, fixed 7.1.0 | 7.1.0 | 2018-10-17 |
| [GHSA-mh7g-99w9-xpjm](https://github.com/advisories/GHSA-mh7g-99w9-xpjm) (CVE-2017-12629) | CRITICAL | Remote code execution occurs in Apache Solr | introduced 6.0.0, fixed 6.6.2 | 6.6.2 | 2018-10-17 |
| [GHSA-mh7g-99w9-xpjm](https://github.com/advisories/GHSA-mh7g-99w9-xpjm) (CVE-2017-12629) | CRITICAL | Remote code execution occurs in Apache Solr | introduced 5.5.0, fixed 5.5.5 | 5.5.5 | 2018-10-17 |
| [GHSA-rc9v-h28f-jcmf](https://github.com/advisories/GHSA-rc9v-h28f-jcmf) (CVE-2018-8010) | MODERATE | There is a XML external entity expansion (XXE) vulnerability in Apache Solr config files | introduced 6.6.0, fixed 6.6.4 | 6.6.4 | 2018-10-17 |
| [GHSA-rc9v-h28f-jcmf](https://github.com/advisories/GHSA-rc9v-h28f-jcmf) (CVE-2018-8010) | MODERATE | There is a XML external entity expansion (XXE) vulnerability in Apache Solr config files | introduced 7.0.0, fixed 7.3.1 | 7.3.1 | 2018-10-17 |
| [GHSA-3pph-2595-cgfh](https://github.com/advisories/GHSA-3pph-2595-cgfh) (CVE-2018-1308) | HIGH | There is a XML external entity expansion (XXE) vulnerability in Apache Solr | introduced 1.2, fixed 6.6.3 | 6.6.3 | 2018-10-17 |
| [GHSA-3pph-2595-cgfh](https://github.com/advisories/GHSA-3pph-2595-cgfh) (CVE-2018-1308) | HIGH | There is a XML external entity expansion (XXE) vulnerability in Apache Solr | introduced 7.0.0, fixed 7.3.0 | 7.3.0 | 2018-10-17 |
| [GHSA-7px3-6f6g-hxcj](https://github.com/advisories/GHSA-7px3-6f6g-hxcj) (CVE-2018-8026) | MODERATE | XML external entity expansion in org.apache.solr\:solr-core | introduced 7.0.0, fixed 7.4.0 | 7.4.0 | 2018-10-17 |
| [GHSA-7px3-6f6g-hxcj](https://github.com/advisories/GHSA-7px3-6f6g-hxcj) (CVE-2018-8026) | MODERATE | XML external entity expansion in org.apache.solr\:solr-core | introduced 6.0.0, fixed 6.6.5 | 6.6.5 | 2018-10-17 |
