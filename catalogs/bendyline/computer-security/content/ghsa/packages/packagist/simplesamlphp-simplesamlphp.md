---
id: "ghsa-package-packagist-simplesamlphp-simplesamlphp"
title: "simplesamlphp/simplesamlphp"
aliases:
  - "Packagist/simplesamlphp/simplesamlphp"
  - "simplesamlphp/simplesamlphp (Packagist)"
  - "pkg:composer/simplesamlphp/simplesamlphp"
  - "simplesamlphp"
ghsaPackage:
  ecosystem: "Packagist"
  name: "simplesamlphp/simplesamlphp"
  advisories: 29
  high: 9
  moderate: 12
  critical: 4
  low: 4
  latest: "2026-07-02"
---

# simplesamlphp/simplesamlphp

Security advisories reviewed by GitHub for the Packagist package simplesamlphp/simplesamlphp: 29 advisories (4 critical, 9 high, 12 moderate, 4 low), most recently published 2026-07-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=simplesamlphp%2Fsimplesamlphp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q8r6-xj3f-wrrm](https://github.com/advisories/GHSA-q8r6-xj3f-wrrm) (CVE-2026-49284) | HIGH | SimpleSAMLphp SP accepts a response from an unexpected IdP when unsigned \`Response/InResponseTo\` is combined with a signed assertion lacking \`SubjectConfirmationData/InResponseTo\` | introduced 2.5.0, fixed 2.5.2 | 2.5.2 | 2026-07-02 |
| [GHSA-q8r6-xj3f-wrrm](https://github.com/advisories/GHSA-q8r6-xj3f-wrrm) (CVE-2026-49284) | HIGH | SimpleSAMLphp SP accepts a response from an unexpected IdP when unsigned \`Response/InResponseTo\` is combined with a signed assertion lacking \`SubjectConfirmationData/InResponseTo\` | introduced 0, fixed 2.4.7 | 2.4.7 | 2026-07-02 |
| [GHSA-j5g2-q29x-cw3h](https://github.com/advisories/GHSA-j5g2-q29x-cw3h) (withdrawn) | HIGH | SimpleSAMLphp vulnerable to XXE in parsing SAML messages | introduced 2.3.0, fixed 2.3.4 | 2.3.4 | 2024-12-02 |
| [GHSA-j5g2-q29x-cw3h](https://github.com/advisories/GHSA-j5g2-q29x-cw3h) (withdrawn) | HIGH | SimpleSAMLphp vulnerable to XXE in parsing SAML messages | introduced 2.2.0, fixed 2.2.4 | 2.2.4 | 2024-12-02 |
| [GHSA-j5g2-q29x-cw3h](https://github.com/advisories/GHSA-j5g2-q29x-cw3h) (withdrawn) | HIGH | SimpleSAMLphp vulnerable to XXE in parsing SAML messages | introduced 2.1.0, fixed 2.1.7 | 2.1.7 | 2024-12-02 |
| [GHSA-j5g2-q29x-cw3h](https://github.com/advisories/GHSA-j5g2-q29x-cw3h) (withdrawn) | HIGH | SimpleSAMLphp vulnerable to XXE in parsing SAML messages | introduced 0, fixed 2.0.15 | 2.0.15 | 2024-12-02 |
| [GHSA-ppm4-r2vc-pg74](https://github.com/advisories/GHSA-ppm4-r2vc-pg74) | MODERATE | SimpleSAMLphp Information Disclosure vulnerability | introduced 1.17.0, fixed 1.17.8 | 1.17.8 | 2024-05-28 |
| [GHSA-vpr3-cw3h-prw8](https://github.com/advisories/GHSA-vpr3-cw3h-prw8) | MODERATE | SimpleSAMLphp Reflected Cross-site Scripting vulnerability | introduced 1.12.0, fixed 1.17.3 | 1.17.3 | 2024-05-28 |
| [GHSA-fjr2-r2mp-484p](https://github.com/advisories/GHSA-fjr2-r2mp-484p) (withdrawn) | CRITICAL | Duplicate Advisory: SimpleSAMLphp signature validation bypass | introduced 1.12.0, fixed 1.14.17 | 1.14.17 | 2024-05-28 |
| [GHSA-7wh8-jrq7-p27f](https://github.com/advisories/GHSA-7wh8-jrq7-p27f) | MODERATE | SimpleSAMLphp exposes credentials in session storage | introduced 1.16.0, fixed 1.16.3 | 1.16.3 | 2024-05-28 |
| [GHSA-v858-922f-fj9v](https://github.com/advisories/GHSA-v858-922f-fj9v) | MODERATE | SimpleSAMLphp Link Injection vulnerability | introduced 0, fixed 1.14.4 | 1.14.4 | 2024-05-28 |
| [GHSA-44pr-mgcp-v36r](https://github.com/advisories/GHSA-44pr-mgcp-v36r) (CVE-2017-12870) | MODERATE | SimpleSAMLphp Unauthenticated encryption in CBC mode | introduced 0, fixed 1.14.13 | 1.14.13 | 2022-05-17 |
| [GHSA-ww3w-592j-5qrw](https://github.com/advisories/GHSA-ww3w-592j-5qrw) (CVE-2017-12871) | MODERATE | SimpleSAMLphp Incorrect IV generation for encryption | introduced 1.14.0, fixed 1.14.12 | 1.14.12 | 2022-05-17 |
| [GHSA-2qfc-48v5-4w5h](https://github.com/advisories/GHSA-2qfc-48v5-4w5h) (CVE-2018-6520) | MODERATE | SimpleSAMLphp Open redirection protection bypass | introduced 0, fixed 1.15.2 | 1.15.2 | 2022-05-14 |
| [GHSA-j96g-47x2-46hv](https://github.com/advisories/GHSA-j96g-47x2-46hv) (CVE-2017-12868) | CRITICAL | SimpleSAMLphp Session fixation issue and authentication bypass in the authcrypt module | introduced 1.14.12, fixed 1.14.14 | 1.14.14 | 2022-05-14 |
| [GHSA-9327-mqm6-x97j](https://github.com/advisories/GHSA-9327-mqm6-x97j) (CVE-2016-3124) | MODERATE | SimpleSAMLphp Information leakage issue in the sanitycheck module | introduced 0, fixed 1.14.1 | 1.14.1 | 2022-05-14 |
| [GHSA-qc43-78vj-vg7p](https://github.com/advisories/GHSA-qc43-78vj-vg7p) (CVE-2017-12869) | HIGH | SimpleSAMLphp Authentication context bypass in the multiauth module | introduced 0, fixed 1.14.14 | 1.14.14 | 2022-05-14 |
| [GHSA-fv7m-wc3v-wr3w](https://github.com/advisories/GHSA-fv7m-wc3v-wr3w) (CVE-2017-18121) | MODERATE | SimpleSAMLphp XSS Vulnerability | introduced 1.12.0, fixed 1.14.16 | 1.14.16 | 2022-05-14 |
| [GHSA-j4qf-3w33-8cgc](https://github.com/advisories/GHSA-j4qf-3w33-8cgc) (CVE-2017-18122) | HIGH | SimpleSAMLphp Signature validation bypass | introduced 0, fixed 1.14.17 | 1.14.17 | 2022-05-14 |
| [GHSA-v882-949x-6v28](https://github.com/advisories/GHSA-v882-949x-6v28) (CVE-2017-12872) | MODERATE | SimpleSAMLphp allows timing side-channel attacks | introduced 0, fixed 1.15.0-rc1 | 1.15.0-rc1 | 2022-05-14 |
| [GHSA-qv5p-6wrc-79wg](https://github.com/advisories/GHSA-qv5p-6wrc-79wg) (CVE-2018-6521) | CRITICAL | SimpleSAMLphp Use of insecure connection charset (sqlauth module) | introduced 0, fixed 1.15.2 | 1.15.2 | 2022-05-13 |
| [GHSA-597c-mh7m-48v7](https://github.com/advisories/GHSA-597c-mh7m-48v7) (CVE-2017-12867) | MODERATE | SimpleSAMLphp Invalid token creation and validation | introduced 1.14.0, fixed 1.14.15 | 1.14.15 | 2022-05-13 |
| [GHSA-5fj7-f8x3-q2mc](https://github.com/advisories/GHSA-5fj7-f8x3-q2mc) (CVE-2011-4625) | HIGH | simpleSAMLphp incorrectly handles XML encryption | introduced 0, fixed 1.8.1 | 1.8.1 | 2022-04-22 |
| [GHSA-24m3-w8g9-jwpq](https://github.com/advisories/GHSA-24m3-w8g9-jwpq) (CVE-2020-5301) | LOW | Information disclosure of source code in SimpleSAMLphp | introduced 0, fixed 1.18.6 | 1.18.6 | 2020-04-22 |
| [GHSA-gp2m-7cfp-h6gf](https://github.com/advisories/GHSA-gp2m-7cfp-h6gf) (CVE-2017-12873) | CRITICAL | Incorrect persistent NameID generation in SimpleSAMLphp | introduced 1.7.0, fixed 1.14.11 | 1.14.11 | 2020-01-24 |
| [GHSA-p9cm-r7jg-8q3g](https://github.com/advisories/GHSA-p9cm-r7jg-8q3g) (CVE-2016-9955) | MODERATE | Incorrect signature verification in SimpleSAMLphp | introduced 0, fixed 1.14.11 | 1.14.11 | 2020-01-24 |
| [GHSA-2r3v-q9x3-7g46](https://github.com/advisories/GHSA-2r3v-q9x3-7g46) | LOW | Link injection in SimpleSAMLphp | introduced 0, fixed 1.14.4 | 1.14.4 | 2020-01-24 |
| [GHSA-mj9p-v2r8-wf8w](https://github.com/advisories/GHSA-mj9p-v2r8-wf8w) (CVE-2020-5226) | LOW | Cross-site scripting in SimpleSAMLphp | introduced 1.18.0, fixed 1.18.4 | 1.18.4 | 2020-01-24 |
| [GHSA-6gc6-m364-85ww](https://github.com/advisories/GHSA-6gc6-m364-85ww) (CVE-2020-5225) | LOW | Log injection in SimpleSAMLphp | introduced 0, fixed 1.18.4 | 1.18.4 | 2020-01-24 |
