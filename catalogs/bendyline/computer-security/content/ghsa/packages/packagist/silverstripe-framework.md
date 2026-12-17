---
id: "ghsa-package-packagist-silverstripe-framework"
title: "silverstripe/framework"
aliases:
  - "Packagist/silverstripe/framework"
  - "silverstripe/framework (Packagist)"
  - "pkg:composer/silverstripe/framework"
  - "framework"
ghsaPackage:
  ecosystem: "Packagist"
  name: "silverstripe/framework"
  advisories: 201
  moderate: 143
  high: 30
  low: 18
  critical: 10
  latest: "2026-12-03"
---

# silverstripe/framework

Security advisories reviewed by GitHub for the Packagist package silverstripe/framework: 201 advisories (10 critical, 30 high, 143 moderate, 18 low), most recently published 2026-12-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=silverstripe%2Fframework>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m5w3-5gq7-2crg](https://github.com/advisories/GHSA-m5w3-5gq7-2crg) (CVE-2026-91110) | MODERATE | silverstripe/framework allows stored cross-site scripting through control bytes in URL schemes | introduced 0, fixed 6.2.13 | 6.2.13 | 2026-12-03 |
| [GHSA-m5w3-5gq7-2crg](https://github.com/advisories/GHSA-m5w3-5gq7-2crg) (CVE-2026-91110) | MODERATE | silverstripe/framework allows stored cross-site scripting through control bytes in URL schemes | introduced 6.3.0-beta1, fixed 6.3.0 | 6.3.0 | 2026-12-03 |
| [GHSA-c94f-87xg-65wf](../../2026/11/GHSA-c94f-87xg-65wf.md) (CVE-2026-91115) | HIGH | Silverstripe Framework: RCE via i18nTextCollectorTask writer parameter | introduced 6.0.0, fixed 6.2.13 | 6.2.13 | 2026-11-16 |
| [GHSA-4qv2-g5vp-wjjw](https://github.com/advisories/GHSA-4qv2-g5vp-wjjw) (CVE-2026-91113) | MODERATE | Silverstripe Framework: User-controlled ClassName allows unauthorized record type change | introduced 0, fixed 6.2.13 | 6.2.13 | 2026-11-16 |
| [GHSA-rg72-5958-c65m](https://github.com/advisories/GHSA-rg72-5958-c65m) (CVE-2026-91112) | MODERATE | Silverstripe Framework: CMS_ACCESS_SecurityAdmin privilege escalation | introduced 0, fixed 6.2.13 | 6.2.13 | 2026-11-16 |
| [GHSA-3qh3-54qg-gpq3](https://github.com/advisories/GHSA-3qh3-54qg-gpq3) (CVE-2026-88989) | MODERATE | Silverstripe Framework: Auth bypass GridFieldDetailForm | introduced 0, fixed 6.2.13 | 6.2.13 | 2026-11-16 |
| [GHSA-xwg4-8hqh-79jq](https://github.com/advisories/GHSA-xwg4-8hqh-79jq) (CVE-2026-88988) | MODERATE | Silverstripe Framework: XSS via SVG data URI | introduced 0, fixed 6.2.13 | 6.2.13 | 2026-11-16 |
| [GHSA-qqrg-8jpm-8mph](https://github.com/advisories/GHSA-qqrg-8jpm-8mph) (CVE-2026-88987) | MODERATE | Silverstripe Framework: XSS via XHTML data URI | introduced 0, fixed 6.2.13 | 6.2.13 | 2026-11-16 |
| [GHSA-gvrw-qqp5-jgc5](https://github.com/advisories/GHSA-gvrw-qqp5-jgc5) (CVE-2026-54720) | MODERATE | Silverstripe Framework: Possible XSS attack through media embed | introduced 0, fixed 6.2.2 | 6.2.2 | 2026-08-27 |
| [GHSA-256q-hx8w-xcqx](https://github.com/advisories/GHSA-256q-hx8w-xcqx) | MODERATE | Silverstripe Framework user enumeration via timing attack on login and password reset forms | introduced 4.0.0, fixed 5.3.23 | 5.3.23 | 2025-04-10 |
| [GHSA-rhx4-hvx9-j387](https://github.com/advisories/GHSA-rhx4-hvx9-j387) (CVE-2025-30148) | MODERATE | Silverstripe Framework has a XSS vulnerability in HTML editor | introduced 0, fixed 5.3.23 | 5.3.23 | 2025-04-10 |
| [GHSA-74j9-xhqr-6qv3](https://github.com/advisories/GHSA-74j9-xhqr-6qv3) | LOW | Reflected Cross Site Scripting (XSS) in error message | introduced 0, fixed 5.3.8 | 5.3.8 | 2025-01-23 |
| [GHSA-mqf3-qpc3-g26q](https://github.com/advisories/GHSA-mqf3-qpc3-g26q) | LOW | Silverstripe Framework has a Reflected Cross Site Scripting (XSS) in error message | introduced 0, fixed 5.3.8 | 5.3.8 | 2025-01-14 |
| [GHSA-ff6q-3c9c-6cf5](https://github.com/advisories/GHSA-ff6q-3c9c-6cf5) (CVE-2024-53277) | MODERATE | Silverstripe Framework has a XSS in form messages | introduced 0, fixed 5.3.8 | 5.3.8 | 2025-01-14 |
| [GHSA-7cmp-cgg8-4c82](https://github.com/advisories/GHSA-7cmp-cgg8-4c82) (CVE-2024-47605) | MODERATE | Silverstripe Framework has a XSS via insert media remote file oembed | introduced 0, fixed 5.3.8 | 5.3.8 | 2025-01-14 |
| [GHSA-52cw-pvq9-9m5v](https://github.com/advisories/GHSA-52cw-pvq9-9m5v) | MODERATE | Silverstripe uses TinyMCE which allows svg files linked in object tags | introduced 0, fixed 5.2.16 | 5.2.16 | 2024-07-17 |
| [GHSA-chx7-9x8h-r5mg](https://github.com/advisories/GHSA-chx7-9x8h-r5mg) (CVE-2024-32981) | MODERATE | Silverstripe Framework has a Cross-site Scripting vulnerability with encoded payload | introduced 0, fixed 5.2.16 | 5.2.16 | 2024-07-17 |
| [GHSA-265q-222x-52m6](https://github.com/advisories/GHSA-265q-222x-52m6) | HIGH | silverstripe/framework has potential SQL Injection vulnerability in PostgreSQL database connector | introduced 4.0.0-rc1, fixed 4.0.6 | 4.0.6 | 2024-05-28 |
| [GHSA-265q-222x-52m6](https://github.com/advisories/GHSA-265q-222x-52m6) | HIGH | silverstripe/framework has potential SQL Injection vulnerability in PostgreSQL database connector | introduced 4.1.0-rc1, fixed 4.1.4 | 4.1.4 | 2024-05-28 |
| [GHSA-265q-222x-52m6](https://github.com/advisories/GHSA-265q-222x-52m6) | HIGH | silverstripe/framework has potential SQL Injection vulnerability in PostgreSQL database connector | introduced 4.2.0-rc1, fixed 4.2.3 | 4.2.3 | 2024-05-28 |
| [GHSA-cwgq-83w5-8jfq](https://github.com/advisories/GHSA-cwgq-83w5-8jfq) | HIGH | silverstripe/framework has possible denial of service attack vector when flushing | introduced 4.0.0-rc1, fixed 4.0.5 | 4.0.5 | 2024-05-28 |
| [GHSA-cwgq-83w5-8jfq](https://github.com/advisories/GHSA-cwgq-83w5-8jfq) | HIGH | silverstripe/framework has possible denial of service attack vector when flushing | introduced 4.1.0-rc1, fixed 4.1.3 | 4.1.3 | 2024-05-28 |
| [GHSA-cwgq-83w5-8jfq](https://github.com/advisories/GHSA-cwgq-83w5-8jfq) | HIGH | silverstripe/framework has possible denial of service attack vector when flushing | introduced 4.2.0-rc1, fixed 4.2.2 | 4.2.2 | 2024-05-28 |
| [GHSA-m2hh-2m46-x6j5](https://github.com/advisories/GHSA-m2hh-2m46-x6j5) | MODERATE | silverstripe/framework may disclose database credentials during connection failure | introduced 3.7.0-rc1, fixed 3.7.1 | 3.7.1 | 2024-05-28 |
| [GHSA-m2hh-2m46-x6j5](https://github.com/advisories/GHSA-m2hh-2m46-x6j5) | MODERATE | silverstripe/framework may disclose database credentials during connection failure | introduced 4.0.0-rc1, fixed 4.0.5 | 4.0.5 | 2024-05-28 |
| [GHSA-m2hh-2m46-x6j5](https://github.com/advisories/GHSA-m2hh-2m46-x6j5) | MODERATE | silverstripe/framework may disclose database credentials during connection failure | introduced 4.1.0-rc1, fixed 4.1.3 | 4.1.3 | 2024-05-28 |
| [GHSA-m2hh-2m46-x6j5](https://github.com/advisories/GHSA-m2hh-2m46-x6j5) | MODERATE | silverstripe/framework may disclose database credentials during connection failure | introduced 4.2.0-rc1, fixed 4.2.2 | 4.2.2 | 2024-05-28 |
| [GHSA-vcg6-8fxc-x5cq](https://github.com/advisories/GHSA-vcg6-8fxc-x5cq) | HIGH | silverstripe/framework allows upload of dangerous file types | introduced 3.6.5-rc1, fixed 3.6.6 | 3.6.6 | 2024-05-27 |
| [GHSA-vcg6-8fxc-x5cq](https://github.com/advisories/GHSA-vcg6-8fxc-x5cq) | HIGH | silverstripe/framework allows upload of dangerous file types | introduced 4.0.3-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-vcg6-8fxc-x5cq](https://github.com/advisories/GHSA-vcg6-8fxc-x5cq) | HIGH | silverstripe/framework allows upload of dangerous file types | introduced 4.1.0-rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-crr3-h4m8-7f56](https://github.com/advisories/GHSA-crr3-h4m8-7f56) | MODERATE | silverstripe/framework vulnerable to member disclosure in login form | introduced 4.0.0-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-crr3-h4m8-7f56](https://github.com/advisories/GHSA-crr3-h4m8-7f56) | MODERATE | silverstripe/framework vulnerable to member disclosure in login form | introduced 4.1.0-rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-vh7q-j8p5-2h4h](https://github.com/advisories/GHSA-vh7q-j8p5-2h4h) | LOW | silverstripe/framework sends passwords back to browsers under some circumstances | introduced 3.5.5-rc1, fixed 3.7.0 | 3.7.0 | 2024-05-27 |
| [GHSA-vh7q-j8p5-2h4h](https://github.com/advisories/GHSA-vh7q-j8p5-2h4h) | LOW | silverstripe/framework sends passwords back to browsers under some circumstances | introduced 4.0.3-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-vh7q-j8p5-2h4h](https://github.com/advisories/GHSA-vh7q-j8p5-2h4h) | LOW | silverstripe/framework sends passwords back to browsers under some circumstances | introduced 4.1.0-rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-f43j-8hq4-2xj9](https://github.com/advisories/GHSA-f43j-8hq4-2xj9) | MODERATE | silverstripe/framework uploaded PHP script execution in assets | introduced 4.0.0-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-f43j-8hq4-2xj9](https://github.com/advisories/GHSA-f43j-8hq4-2xj9) | MODERATE | silverstripe/framework uploaded PHP script execution in assets | introduced 4.1.0-rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-vgxh-x8jv-hmff](https://github.com/advisories/GHSA-vgxh-x8jv-hmff) | HIGH | silverstripe/framework code execution vulnerability | introduced 4.0.3-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-vgxh-x8jv-hmff](https://github.com/advisories/GHSA-vgxh-x8jv-hmff) | HIGH | silverstripe/framework code execution vulnerability | introduced 4.1.0-rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-m5q3-mvcr-gc5m](https://github.com/advisories/GHSA-m5q3-mvcr-gc5m) | HIGH | silverstripe/framework BackURL validation bypass with malformed URLs | introduced 4.0.0-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-m5q3-mvcr-gc5m](https://github.com/advisories/GHSA-m5q3-mvcr-gc5m) | HIGH | silverstripe/framework BackURL validation bypass with malformed URLs | introduced 4.1.0-rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-r3pr-fh25-wrfc](https://github.com/advisories/GHSA-r3pr-fh25-wrfc) | MODERATE | silverstripe/framework's install.php script discloses sensitive data by pre-populating DB credential forms | introduced 4.0.0-rc1, fixed 4.0.1 | 4.0.1 | 2024-05-27 |
| [GHSA-xpff-c35g-j3cr](https://github.com/advisories/GHSA-xpff-c35g-j3cr) | MODERATE | silverstripe/framework Privilege Escalation Risk in Member Edit form | introduced 3.5.7-rc1, fixed 3.5.8 | 3.5.8 | 2024-05-27 |
| [GHSA-xpff-c35g-j3cr](https://github.com/advisories/GHSA-xpff-c35g-j3cr) | MODERATE | silverstripe/framework Privilege Escalation Risk in Member Edit form | introduced 3.6.0-rc1, fixed 3.6.6 | 3.6.6 | 2024-05-27 |
| [GHSA-xpff-c35g-j3cr](https://github.com/advisories/GHSA-xpff-c35g-j3cr) | MODERATE | silverstripe/framework Privilege Escalation Risk in Member Edit form | introduced 4.0.0-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-xpff-c35g-j3cr](https://github.com/advisories/GHSA-xpff-c35g-j3cr) | MODERATE | silverstripe/framework Privilege Escalation Risk in Member Edit form | introduced 4.1.0-rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-55qg-6c4m-mw6g](https://github.com/advisories/GHSA-55qg-6c4m-mw6g) | MODERATE | silverstripe/framework's URL parameters \`isDev\` and \`isTest\` unguarded | introduced 4.0.0-rc1, fixed 4.0.4 | 4.0.4 | 2024-05-27 |
| [GHSA-55qg-6c4m-mw6g](https://github.com/advisories/GHSA-55qg-6c4m-mw6g) | MODERATE | silverstripe/framework's URL parameters \`isDev\` and \`isTest\` unguarded | introduced 4.1.0rc1, fixed 4.1.1 | 4.1.1 | 2024-05-27 |
| [GHSA-xx4r-5265-48j6](https://github.com/advisories/GHSA-xx4r-5265-48j6) | HIGH | silverstripe/framework SQL injection in full text search | introduced 3.5.0-rc1, fixed 3.5.6 | 3.5.6 | 2024-05-27 |
| [GHSA-xx4r-5265-48j6](https://github.com/advisories/GHSA-xx4r-5265-48j6) | HIGH | silverstripe/framework SQL injection in full text search | introduced 3.6.0-rc1, fixed 3.6.3 | 3.6.3 | 2024-05-27 |
| [GHSA-xx4r-5265-48j6](https://github.com/advisories/GHSA-xx4r-5265-48j6) | HIGH | silverstripe/framework SQL injection in full text search | introduced 4.0.0-rc1, fixed 4.0.1 | 4.0.1 | 2024-05-27 |
| [GHSA-ph62-fv59-vf9h](https://github.com/advisories/GHSA-ph62-fv59-vf9h) | MODERATE | silverstripe/framework users inadvertently passing sensitive data to LoginAttempt | introduced 3.5.0-rc1, fixed 3.5.6 | 3.5.6 | 2024-05-27 |
| [GHSA-ph62-fv59-vf9h](https://github.com/advisories/GHSA-ph62-fv59-vf9h) | MODERATE | silverstripe/framework users inadvertently passing sensitive data to LoginAttempt | introduced 3.6.0-rc1, fixed 3.6.3 | 3.6.3 | 2024-05-27 |
| [GHSA-ph62-fv59-vf9h](https://github.com/advisories/GHSA-ph62-fv59-vf9h) | MODERATE | silverstripe/framework users inadvertently passing sensitive data to LoginAttempt | introduced 4.0.0-rc1, fixed 4.0.1 | 4.0.1 | 2024-05-27 |
| [GHSA-mqjc-x563-c9q8](https://github.com/advisories/GHSA-mqjc-x563-c9q8) | HIGH | silverstripe/framework CSV Excel Macro Injection | introduced 3.5.0-rc1, fixed 3.5.6 | 3.5.6 | 2024-05-27 |
| [GHSA-mqjc-x563-c9q8](https://github.com/advisories/GHSA-mqjc-x563-c9q8) | HIGH | silverstripe/framework CSV Excel Macro Injection | introduced 3.6.0-rc1, fixed 3.6.3 | 3.6.3 | 2024-05-27 |
| [GHSA-mqjc-x563-c9q8](https://github.com/advisories/GHSA-mqjc-x563-c9q8) | HIGH | silverstripe/framework CSV Excel Macro Injection | introduced 4.0.0-rc1, fixed 4.0.1 | 4.0.1 | 2024-05-27 |
| [GHSA-7m2v-x7rg-5hm5](https://github.com/advisories/GHSA-7m2v-x7rg-5hm5) | HIGH | silverstripe/framework vulnerable to user enumeration via timing attack on login and password reset forms | introduced 3.5.0-rc1, fixed 3.5.5 | 3.5.5 | 2024-05-27 |
| [GHSA-7m2v-x7rg-5hm5](https://github.com/advisories/GHSA-7m2v-x7rg-5hm5) | HIGH | silverstripe/framework vulnerable to user enumeration via timing attack on login and password reset forms | introduced 3.6.0-rc1, fixed 3.6.2 | 3.6.2 | 2024-05-27 |
| [GHSA-4qx8-j9vh-2628](https://github.com/advisories/GHSA-4qx8-j9vh-2628) | HIGH | silverstripe/framework's User-Agent header not correctly invalidating user session | introduced 3.5.0-rc1, fixed 3.5.6 | 3.5.6 | 2024-05-27 |
| [GHSA-4qx8-j9vh-2628](https://github.com/advisories/GHSA-4qx8-j9vh-2628) | HIGH | silverstripe/framework's User-Agent header not correctly invalidating user session | introduced 3.6.0-rc1, fixed 3.6.3 | 3.6.3 | 2024-05-27 |
| [GHSA-c4c3-j73v-634r](https://github.com/advisories/GHSA-c4c3-j73v-634r) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in page history comparison | introduced 3.4.0-rc1, fixed 3.4.6 | 3.4.6 | 2024-05-27 |
| [GHSA-c4c3-j73v-634r](https://github.com/advisories/GHSA-c4c3-j73v-634r) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in page history comparison | introduced 3.5.0-rc1, fixed 3.5.4 | 3.5.4 | 2024-05-27 |
| [GHSA-pp7q-6j3f-74vj](https://github.com/advisories/GHSA-pp7q-6j3f-74vj) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in RedirectorPage | introduced 3.4.0-rc1, fixed 3.4.6 | 3.4.6 | 2024-05-27 |
| [GHSA-pp7q-6j3f-74vj](https://github.com/advisories/GHSA-pp7q-6j3f-74vj) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in RedirectorPage | introduced 3.5.0-rc1, fixed 3.5.4 | 3.5.4 | 2024-05-27 |
| [GHSA-r85g-7jpv-8xrx](https://github.com/advisories/GHSA-r85g-7jpv-8xrx) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in CMSSecurity BackURL | introduced 3.1.0-rc1, fixed 3.1.21 | 3.1.21 | 2024-05-27 |
| [GHSA-r85g-7jpv-8xrx](https://github.com/advisories/GHSA-r85g-7jpv-8xrx) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in CMSSecurity BackURL | introduced 3.2.0-rc1, fixed 3.2.6 | 3.2.6 | 2024-05-27 |
| [GHSA-r85g-7jpv-8xrx](https://github.com/advisories/GHSA-r85g-7jpv-8xrx) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in CMSSecurity BackURL | introduced 3.3.0-rc1, fixed 3.3.4 | 3.3.4 | 2024-05-27 |
| [GHSA-r85g-7jpv-8xrx](https://github.com/advisories/GHSA-r85g-7jpv-8xrx) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in CMSSecurity BackURL | introduced 3.4.0-rc1, fixed 3.4.2 | 3.4.2 | 2024-05-27 |
| [GHSA-hhvj-mcrx-3vcf](https://github.com/advisories/GHSA-hhvj-mcrx-3vcf) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in page name | introduced 3.4.0-rc1, fixed 3.4.4 | 3.4.4 | 2024-05-27 |
| [GHSA-hhvj-mcrx-3vcf](https://github.com/advisories/GHSA-hhvj-mcrx-3vcf) | MODERATE | silverstripe/framework has Cross-site Scripting vulnerability in page name | introduced 3.5.0-rc1, fixed 3.5.2 | 3.5.2 | 2024-05-27 |
| [GHSA-g84q-cq55-xwgp](https://github.com/advisories/GHSA-g84q-cq55-xwgp) | MODERATE | silverstripe/framework member disclosure in login form | introduced 3.4.0-rc1, fixed 3.4.6 | 3.4.6 | 2024-05-27 |
| [GHSA-g84q-cq55-xwgp](https://github.com/advisories/GHSA-g84q-cq55-xwgp) | MODERATE | silverstripe/framework member disclosure in login form | introduced 3.5.0-rc1, fixed 3.5.4 | 3.5.4 | 2024-05-27 |
| [GHSA-468j-6jrc-2rjx](https://github.com/advisories/GHSA-468j-6jrc-2rjx) | MODERATE | silverstripe/framework vulnerable to Cross-site Scripting In \`OptionsetField\` and \`CheckboxSetField\` | introduced 3.1.19-rc1, fixed 3.1.20 | 3.1.20 | 2024-05-27 |
| [GHSA-468j-6jrc-2rjx](https://github.com/advisories/GHSA-468j-6jrc-2rjx) | MODERATE | silverstripe/framework vulnerable to Cross-site Scripting In \`OptionsetField\` and \`CheckboxSetField\` | introduced 3.2.4-rc1, fixed 3.2.5 | 3.2.5 | 2024-05-27 |
| [GHSA-468j-6jrc-2rjx](https://github.com/advisories/GHSA-468j-6jrc-2rjx) | MODERATE | silverstripe/framework vulnerable to Cross-site Scripting In \`OptionsetField\` and \`CheckboxSetField\` | introduced 3.3.2-rc1, fixed 3.3.3 | 3.3.3 | 2024-05-27 |
| [GHSA-468j-6jrc-2rjx](https://github.com/advisories/GHSA-468j-6jrc-2rjx) | MODERATE | silverstripe/framework vulnerable to Cross-site Scripting In \`OptionsetField\` and \`CheckboxSetField\` | introduced 3.4.0-rc1, fixed 3.4.1 | 3.4.1 | 2024-05-27 |
| [GHSA-r9vp-fp72-xgf7](https://github.com/advisories/GHSA-r9vp-fp72-xgf7) | MODERATE | silverstripe/framework's \`Member.Name\` is not escaped | introduced 3.1.9-rc1, fixed 3.1.20 | 3.1.20 | 2024-05-27 |
| [GHSA-r9vp-fp72-xgf7](https://github.com/advisories/GHSA-r9vp-fp72-xgf7) | MODERATE | silverstripe/framework's \`Member.Name\` is not escaped | introduced 3.2.4-rc1, fixed 3.2.5 | 3.2.5 | 2024-05-27 |
| [GHSA-r9vp-fp72-xgf7](https://github.com/advisories/GHSA-r9vp-fp72-xgf7) | MODERATE | silverstripe/framework's \`Member.Name\` is not escaped | introduced 3.3.2-rc1, fixed 3.3.3 | 3.3.3 | 2024-05-27 |
| [GHSA-r9vp-fp72-xgf7](https://github.com/advisories/GHSA-r9vp-fp72-xgf7) | MODERATE | silverstripe/framework's \`Member.Name\` is not escaped | introduced 3.4.0-rc1, fixed 3.4.1 | 3.4.1 | 2024-05-27 |
| [GHSA-5r8w-66hq-rc39](https://github.com/advisories/GHSA-5r8w-66hq-rc39) | LOW | silverstripe/framework's pre-existing alc_enc cookies log users in if remember me is disabled | introduced 3.1.19-rc1, fixed 3.1.20 | 3.1.20 | 2024-05-27 |
| [GHSA-5r8w-66hq-rc39](https://github.com/advisories/GHSA-5r8w-66hq-rc39) | LOW | silverstripe/framework's pre-existing alc_enc cookies log users in if remember me is disabled | introduced 3.2.4-rc1, fixed 3.2.5 | 3.2.5 | 2024-05-27 |
| [GHSA-5r8w-66hq-rc39](https://github.com/advisories/GHSA-5r8w-66hq-rc39) | LOW | silverstripe/framework's pre-existing alc_enc cookies log users in if remember me is disabled | introduced 3.3.2-rc1, fixed 3.3.3 | 3.3.3 | 2024-05-27 |
| [GHSA-5r8w-66hq-rc39](https://github.com/advisories/GHSA-5r8w-66hq-rc39) | LOW | silverstripe/framework's pre-existing alc_enc cookies log users in if remember me is disabled | introduced 3.4.0-rc1, fixed 3.4.1 | 3.4.1 | 2024-05-27 |
| [GHSA-52cx-hpc5-cxwc](https://github.com/advisories/GHSA-52cx-hpc5-cxwc) | MODERATE | silverstripe/framework missing ACL on reports | introduced 3.1.19-rc1, fixed 3.1.20 | 3.1.20 | 2024-05-27 |
| [GHSA-52cx-hpc5-cxwc](https://github.com/advisories/GHSA-52cx-hpc5-cxwc) | MODERATE | silverstripe/framework missing ACL on reports | introduced 3.2.4-rc1, fixed 3.2.5 | 3.2.5 | 2024-05-27 |
| [GHSA-52cx-hpc5-cxwc](https://github.com/advisories/GHSA-52cx-hpc5-cxwc) | MODERATE | silverstripe/framework missing ACL on reports | introduced 3.3.2-rc1, fixed 3.3.3 | 3.3.3 | 2024-05-27 |
| [GHSA-52cx-hpc5-cxwc](https://github.com/advisories/GHSA-52cx-hpc5-cxwc) | MODERATE | silverstripe/framework missing ACL on reports | introduced 3.4.0-rc1, fixed 3.4.1 | 3.4.1 | 2024-05-27 |
| [GHSA-p5h2-vr99-xm99](https://github.com/advisories/GHSA-p5h2-vr99-xm99) | MODERATE | silverstripe/framework ChangePasswordForm does not check \`Member:\:canLogIn()\` | introduced 3.1.19-rc1, fixed 3.1.20 | 3.1.20 | 2024-05-27 |
| [GHSA-p5h2-vr99-xm99](https://github.com/advisories/GHSA-p5h2-vr99-xm99) | MODERATE | silverstripe/framework ChangePasswordForm does not check \`Member:\:canLogIn()\` | introduced 3.2.4-rc1, fixed 3.2.5 | 3.2.5 | 2024-05-27 |
| [GHSA-p5h2-vr99-xm99](https://github.com/advisories/GHSA-p5h2-vr99-xm99) | MODERATE | silverstripe/framework ChangePasswordForm does not check \`Member:\:canLogIn()\` | introduced 3.3.2-rc1, fixed 3.3.3 | 3.3.3 | 2024-05-27 |
| [GHSA-p5h2-vr99-xm99](https://github.com/advisories/GHSA-p5h2-vr99-xm99) | MODERATE | silverstripe/framework ChangePasswordForm does not check \`Member:\:canLogIn()\` | introduced 3.4.0-rc1, fixed 3.4.1 | 3.4.1 | 2024-05-27 |
| [GHSA-f3wp-xpv2-6vmg](https://github.com/advisories/GHSA-f3wp-xpv2-6vmg) | LOW | silverstripe/framework password encryption salt not updated | introduced 3.1.19-rc1, fixed 3.1.20 | 3.1.20 | 2024-05-27 |
| [GHSA-f3wp-xpv2-6vmg](https://github.com/advisories/GHSA-f3wp-xpv2-6vmg) | LOW | silverstripe/framework password encryption salt not updated | introduced 3.2.4-rc1, fixed 3.2.5 | 3.2.5 | 2024-05-27 |
| [GHSA-f3wp-xpv2-6vmg](https://github.com/advisories/GHSA-f3wp-xpv2-6vmg) | LOW | silverstripe/framework password encryption salt not updated | introduced 3.3.2-rc1, fixed 3.3.3 | 3.3.3 | 2024-05-27 |
| [GHSA-f3wp-xpv2-6vmg](https://github.com/advisories/GHSA-f3wp-xpv2-6vmg) | LOW | silverstripe/framework password encryption salt not updated | introduced 3.4.0-rc1, fixed 3.4.1 | 3.4.1 | 2024-05-27 |
| [GHSA-97jm-g33h-f46g](https://github.com/advisories/GHSA-97jm-g33h-f46g) | MODERATE | silverstripe/framework ReadOnly transformation for formfields exploitable | introduced 0, fixed 3.1.21 | 3.1.21 | 2024-05-23 |
| [GHSA-97jm-g33h-f46g](https://github.com/advisories/GHSA-97jm-g33h-f46g) | MODERATE | silverstripe/framework ReadOnly transformation for formfields exploitable | introduced 3.2.0, fixed 3.2.6 | 3.2.6 | 2024-05-23 |
| [GHSA-97jm-g33h-f46g](https://github.com/advisories/GHSA-97jm-g33h-f46g) | MODERATE | silverstripe/framework ReadOnly transformation for formfields exploitable | introduced 3.3.0, fixed 3.3.4 | 3.3.4 | 2024-05-23 |
| [GHSA-97jm-g33h-f46g](https://github.com/advisories/GHSA-97jm-g33h-f46g) | MODERATE | silverstripe/framework ReadOnly transformation for formfields exploitable | introduced 3.4.0, fixed 3.4.2 | 3.4.2 | 2024-05-23 |
| [GHSA-mpqj-f4v3-334h](https://github.com/advisories/GHSA-mpqj-f4v3-334h) | MODERATE | Silverstripe Cross-site scripting vulnerability in VersionedRequestFilter | introduced 3.3.2, fixed 3.3.3 | 3.3.3 | 2024-05-23 |
| [GHSA-mpqj-f4v3-334h](https://github.com/advisories/GHSA-mpqj-f4v3-334h) | MODERATE | Silverstripe Cross-site scripting vulnerability in VersionedRequestFilter | introduced 3.4.0, fixed 3.4.1 | 3.4.1 | 2024-05-23 |
| [GHSA-vj2j-6g3w-4662](https://github.com/advisories/GHSA-vj2j-6g3w-4662) | MODERATE | Silverstripe Missing CSRF protection in login form | introduced 3.1.18, fixed 3.1.19 | 3.1.19 | 2024-05-23 |
| [GHSA-vj2j-6g3w-4662](https://github.com/advisories/GHSA-vj2j-6g3w-4662) | MODERATE | Silverstripe Missing CSRF protection in login form | introduced 3.2.3, fixed 3.2.4 | 3.2.4 | 2024-05-23 |
| [GHSA-vj2j-6g3w-4662](https://github.com/advisories/GHSA-vj2j-6g3w-4662) | MODERATE | Silverstripe Missing CSRF protection in login form | introduced 3.3.1, fixed 3.3.2 | 3.3.2 | 2024-05-23 |
| [GHSA-8v6m-7f5v-hhx6](https://github.com/advisories/GHSA-8v6m-7f5v-hhx6) | CRITICAL | Silverstripe Brute force bypass on default admin | introduced 3.1.18, fixed 3.1.19 | 3.1.19 | 2024-05-23 |
| [GHSA-8v6m-7f5v-hhx6](https://github.com/advisories/GHSA-8v6m-7f5v-hhx6) | CRITICAL | Silverstripe Brute force bypass on default admin | introduced 3.2.3, fixed 3.2.4 | 3.2.4 | 2024-05-23 |
| [GHSA-8v6m-7f5v-hhx6](https://github.com/advisories/GHSA-8v6m-7f5v-hhx6) | CRITICAL | Silverstripe Brute force bypass on default admin | introduced 3.3.1, fixed 3.3.2 | 3.3.2 | 2024-05-23 |
| [GHSA-m8v7-x398-pxrf](https://github.com/advisories/GHSA-m8v7-x398-pxrf) | MODERATE | Silverstripe XSS in CMS Edit Page | introduced 3.1.18, fixed 3.1.19 | 3.1.19 | 2024-05-23 |
| [GHSA-m8v7-x398-pxrf](https://github.com/advisories/GHSA-m8v7-x398-pxrf) | MODERATE | Silverstripe XSS in CMS Edit Page | introduced 3.2.3, fixed 3.2.4 | 3.2.4 | 2024-05-23 |
| [GHSA-m8v7-x398-pxrf](https://github.com/advisories/GHSA-m8v7-x398-pxrf) | MODERATE | Silverstripe XSS in CMS Edit Page | introduced 3.3.1, fixed 3.3.2 | 3.3.2 | 2024-05-23 |
| [GHSA-87pf-7x99-5xc4](https://github.com/advisories/GHSA-87pf-7x99-5xc4) | MODERATE | Silverstripe Hostname, IP and Protocol Spoofing through HTTP Headers | introduced 0, fixed 3.1.17 | 3.1.17 | 2024-05-23 |
| [GHSA-87pf-7x99-5xc4](https://github.com/advisories/GHSA-87pf-7x99-5xc4) | MODERATE | Silverstripe Hostname, IP and Protocol Spoofing through HTTP Headers | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2024-05-23 |
| [GHSA-87pf-7x99-5xc4](https://github.com/advisories/GHSA-87pf-7x99-5xc4) | MODERATE | Silverstripe Hostname, IP and Protocol Spoofing through HTTP Headers | introduced 3.3.0-beta1, fixed 3.3.0 | 3.3.0 | 2024-05-23 |
| [GHSA-2hpc-mf4q-j885](https://github.com/advisories/GHSA-2hpc-mf4q-j885) | MODERATE | Silverstripe CSRF vulnerability in GridFieldAddExistingAutocompleter | introduced 0, fixed 3.1.17 | 3.1.17 | 2024-05-23 |
| [GHSA-2hpc-mf4q-j885](https://github.com/advisories/GHSA-2hpc-mf4q-j885) | MODERATE | Silverstripe CSRF vulnerability in GridFieldAddExistingAutocompleter | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2024-05-23 |
| [GHSA-2hpc-mf4q-j885](https://github.com/advisories/GHSA-2hpc-mf4q-j885) | MODERATE | Silverstripe CSRF vulnerability in GridFieldAddExistingAutocompleter | introduced 3.3.0-beta1, fixed 3.3.0 | 3.3.0 | 2024-05-23 |
| [GHSA-x5w2-wcr8-9q45](https://github.com/advisories/GHSA-x5w2-wcr8-9q45) | MODERATE | Silverstripe Missing security check on dev/build/defaults | introduced 0, fixed 3.1.17 | 3.1.17 | 2024-05-23 |
| [GHSA-x5w2-wcr8-9q45](https://github.com/advisories/GHSA-x5w2-wcr8-9q45) | MODERATE | Silverstripe Missing security check on dev/build/defaults | introduced 3.2.0, fixed 3.2.2 | 3.2.2 | 2024-05-23 |
| [GHSA-x5w2-wcr8-9q45](https://github.com/advisories/GHSA-x5w2-wcr8-9q45) | MODERATE | Silverstripe Missing security check on dev/build/defaults | introduced 3.3.0-beta1, fixed 3.3.0 | 3.3.0 | 2024-05-23 |
| [GHSA-qp29-wcc2-vmpc](https://github.com/advisories/GHSA-qp29-wcc2-vmpc) | MODERATE | Silverstripe HtmlEditor embed url sanitisation | introduced 3.0.0, fixed 3.2.1 | 3.2.1 | 2024-05-23 |
| [GHSA-j982-5jv7-v43r](https://github.com/advisories/GHSA-j982-5jv7-v43r) | MODERATE | Silverstripe Form field validation message XSS vulnerability | introduced 3.0.0, fixed 3.1.16 | 3.1.16 | 2024-05-23 |
| [GHSA-j982-5jv7-v43r](https://github.com/advisories/GHSA-j982-5jv7-v43r) | MODERATE | Silverstripe Form field validation message XSS vulnerability | introduced 3.2.0, fixed 3.2.1 | 3.2.1 | 2024-05-23 |
| [GHSA-mqf5-275h-gf6r](https://github.com/advisories/GHSA-mqf5-275h-gf6r) | MODERATE | Silverstripe framework is vulnerable to XSS in install.php | introduced 3.1.0, fixed 3.1.14 | 3.1.14 | 2024-05-23 |
| [GHSA-g4hp-pfvf-vm5w](https://github.com/advisories/GHSA-g4hp-pfvf-vm5w) | MODERATE | SilverStripe Vulnerability on 'isDev', 'isTest' and 'flush' \$\_GET validation | introduced 3.0.0, fixed 3.0.14 | 3.0.14 | 2024-05-23 |
| [GHSA-g4hp-pfvf-vm5w](https://github.com/advisories/GHSA-g4hp-pfvf-vm5w) | MODERATE | SilverStripe Vulnerability on 'isDev', 'isTest' and 'flush' \$\_GET validation | introduced 3.1.0, fixed 3.1.13 | 3.1.13 | 2024-05-23 |
| [GHSA-hq4p-5mpr-jj9m](https://github.com/advisories/GHSA-hq4p-5mpr-jj9m) | MODERATE | Silverstripe XSS in dev/build returnURL Parameter | introduced 0, fixed 3.1.14 | 3.1.14 | 2024-05-23 |
| [GHSA-vp8p-c6xj-xpj7](https://github.com/advisories/GHSA-vp8p-c6xj-xpj7) | MODERATE | Silverstripe External redirection risk in Security?ReturnURL | introduced 0, fixed 3.0.14 | 3.0.14 | 2024-05-23 |
| [GHSA-vp8p-c6xj-xpj7](https://github.com/advisories/GHSA-vp8p-c6xj-xpj7) | MODERATE | Silverstripe External redirection risk in Security?ReturnURL | introduced 3.1.0, fixed 3.1.13 | 3.1.13 | 2024-05-23 |
| [GHSA-25gq-jvx2-vg9x](https://github.com/advisories/GHSA-25gq-jvx2-vg9x) | HIGH | Silverstripe X-Forwarded-Host request hostname injection | introduced 3.1.0, fixed 3.1.13 | 3.1.13 | 2024-05-23 |
| [GHSA-jqp8-v74p-g8px](https://github.com/advisories/GHSA-jqp8-v74p-g8px) | MODERATE | Silverstripe XSS in Director:\:force_redirect() | introduced 3.1.0, fixed 3.1.12 | 3.1.12 | 2024-05-23 |
| [GHSA-4h54-vwx9-3vr3](https://github.com/advisories/GHSA-4h54-vwx9-3vr3) | MODERATE | Silverstripe XSS In FormAction | introduced 3.1.0, fixed 3.1.10 | 3.1.10 | 2024-05-23 |
| [GHSA-34q6-xqxh-gq39](https://github.com/advisories/GHSA-34q6-xqxh-gq39) | MODERATE | Silverstripe XSS In rewritten hash links | introduced 0, fixed 3.0.13 | 3.0.13 | 2024-05-23 |
| [GHSA-34q6-xqxh-gq39](https://github.com/advisories/GHSA-34q6-xqxh-gq39) | MODERATE | Silverstripe XSS In rewritten hash links | introduced 3.1.0, fixed 3.1.12 | 3.1.12 | 2024-05-23 |
| [GHSA-88jp-9jrv-6368](https://github.com/advisories/GHSA-88jp-9jrv-6368) | MODERATE | Silverstripe XSS In GridField print | introduced 3.1.0, fixed 3.1.10 | 3.1.10 | 2024-05-23 |
| [GHSA-r32j-mr8p-hfp8](https://github.com/advisories/GHSA-r32j-mr8p-hfp8) | MODERATE | Silverstripe XSS in TreeDropdownField and TreeMultiSelectField | introduced 3.1.0, fixed 3.1.10 | 3.1.10 | 2024-05-23 |
| [GHSA-g43w-98wp-m694](https://github.com/advisories/GHSA-g43w-98wp-m694) | MODERATE | SilverStripe framework XML Quadratic Blowup Attack | introduced 0, fixed 3.1.12 | 3.1.12 | 2024-05-23 |
| [GHSA-5f5v-5c3v-gw5v](https://github.com/advisories/GHSA-5f5v-5c3v-gw5v) | MODERATE | Silverstripe IE requests not properly behaving with rewritehashlinks | introduced 0, fixed 3.0.13 | 3.0.13 | 2024-05-23 |
| [GHSA-5f5v-5c3v-gw5v](https://github.com/advisories/GHSA-5f5v-5c3v-gw5v) | MODERATE | Silverstripe IE requests not properly behaving with rewritehashlinks | introduced 3.1.0, fixed 3.1.12 | 3.1.12 | 2024-05-23 |
| [GHSA-qm2j-qvq3-j29v](https://github.com/advisories/GHSA-qm2j-qvq3-j29v) (CVE-2023-48714) | MODERATE | Record titles for restricted records can be viewed if exposed by GridFieldAddExistingAutocompleter | introduced 0, fixed 4.13.39 | 4.13.39 | 2024-01-23 |
| [GHSA-qm2j-qvq3-j29v](https://github.com/advisories/GHSA-qm2j-qvq3-j29v) (CVE-2023-48714) | MODERATE | Record titles for restricted records can be viewed if exposed by GridFieldAddExistingAutocompleter | introduced 5.0.0, fixed 5.1.11 | 5.1.11 | 2024-01-23 |
| [GHSA-36xx-7vf6-7mv3](https://github.com/advisories/GHSA-36xx-7vf6-7mv3) (CVE-2023-32302) | LOW | Silverstripe Framework: Members with no password can be created and bypass custom login forms | introduced 3.0.0, fixed 4.13.14 | 4.13.14 | 2023-07-31 |
| [GHSA-36xx-7vf6-7mv3](https://github.com/advisories/GHSA-36xx-7vf6-7mv3) (CVE-2023-32302) | LOW | Silverstripe Framework: Members with no password can be created and bypass custom login forms | introduced 5.0.0, fixed 5.0.13 | 5.0.13 | 2023-07-31 |
| [GHSA-jh3w-6jp2-vqqm](https://github.com/advisories/GHSA-jh3w-6jp2-vqqm) (CVE-2023-22728) | MODERATE | Missing permission check of canView in GridFieldPrintButton | introduced 0, fixed 4.12.5 | 4.12.5 | 2023-04-26 |
| [GHSA-fw84-xgm8-9jmv](https://github.com/advisories/GHSA-fw84-xgm8-9jmv) (CVE-2023-22729) | MODERATE | Open redirect vulnerability on CMSSecurity relogin screen | introduced 0, fixed 4.12.5 | 4.12.5 | 2023-04-26 |
| [GHSA-rr8h-f97q-8p9c](https://github.com/advisories/GHSA-rr8h-f97q-8p9c) (CVE-2022-38148) | HIGH | Blind SQL Injection via GridFieldSortableHeader | introduced 4.0.0, fixed 4.10.11 | 4.10.11 | 2022-11-22 |
| [GHSA-rr8h-f97q-8p9c](https://github.com/advisories/GHSA-rr8h-f97q-8p9c) (CVE-2022-38148) | HIGH | Blind SQL Injection via GridFieldSortableHeader | introduced 4.11.0, fixed 4.11.14 | 4.11.14 | 2022-11-22 |
| [GHSA-vvxf-r4vm-2vm6](https://github.com/advisories/GHSA-vvxf-r4vm-2vm6) (CVE-2022-38462) | MODERATE | Reflected XSS in querystring parameters | introduced 4.0.0, fixed 4.11.13 | 4.11.13 | 2022-11-21 |
| [GHSA-wc6r-4ggc-79w5](https://github.com/advisories/GHSA-wc6r-4ggc-79w5) (CVE-2022-37429) | MODERATE | Stored XSS using HTMLEditor | introduced 4.0.0, fixed 4.11.13 | 4.11.13 | 2022-11-21 |
| [GHSA-qw4w-vq8v-2wcv](https://github.com/advisories/GHSA-qw4w-vq8v-2wcv) (CVE-2022-37430) | MODERATE | Stored XSS using uppercase characters in HTMLEditor | introduced 4.0.0, fixed 4.11.13 | 4.11.13 | 2022-11-21 |
| [GHSA-9cx2-hj6m-fv58](https://github.com/advisories/GHSA-9cx2-hj6m-fv58) (CVE-2022-38724) | MODERATE | Silverstripe XSS in shortcodes | introduced 4.0.0, fixed 4.11.13 | 4.11.13 | 2022-11-21 |
| [GHSA-9fmg-89fx-r33w](https://github.com/advisories/GHSA-9fmg-89fx-r33w) (CVE-2021-41559) | MODERATE | Quadratic blowup in Convert:\:xml2array() | introduced 4.0.0, fixed 4.10.9 | 4.10.9 | 2022-06-29 |
| [GHSA-jx34-gqqq-r6gm](https://github.com/advisories/GHSA-jx34-gqqq-r6gm) (CVE-2022-25238) | MODERATE | Stored XSS via HTML fields in SilverStripe Framework | introduced 4.0.0, fixed 4.10.9 | 4.10.9 | 2022-06-29 |
| [GHSA-rppc-655v-7j3c](https://github.com/advisories/GHSA-rppc-655v-7j3c) (CVE-2022-28803) | MODERATE | Stored XSS in link tags added via XHR in SilverStripe Framework | introduced 4.0.0, fixed 4.10.9 | 4.10.9 | 2022-06-29 |
| [GHSA-3vjc-5x79-m9r8](https://github.com/advisories/GHSA-3vjc-5x79-m9r8) (CVE-2020-25817) | MODERATE | SilverStripe XXE Vulnerability in CSSContentParser | introduced 4.0.0, fixed 4.7.4 | 4.7.4 | 2022-05-24 |
| [GHSA-2pw2-qpcp-m47x](https://github.com/advisories/GHSA-2pw2-qpcp-m47x) (CVE-2020-9311) | MODERATE | Silverstripe CMS XSS Vulnerability | introduced 3.0.0, fixed 3.7.5 | 3.7.5 | 2022-05-24 |
| [GHSA-gm5x-hpmw-xpxg](https://github.com/advisories/GHSA-gm5x-hpmw-xpxg) (CVE-2020-6164) | HIGH | Silverstripe CMS information disclosure | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2022-05-24 |
| [GHSA-gm5x-hpmw-xpxg](https://github.com/advisories/GHSA-gm5x-hpmw-xpxg) (CVE-2020-6164) | HIGH | Silverstripe CMS information disclosure | introduced 4.5.0, fixed 4.5.4 | 4.5.4 | 2022-05-24 |
| [GHSA-q9ff-3q93-fm8m](https://github.com/advisories/GHSA-q9ff-3q93-fm8m) (CVE-2019-19326) | MODERATE | SilverStripe Web Cache Poisoning through HTTPRequestBuilder | introduced 4.0.0, fixed 4.4.7 | 4.4.7 | 2022-05-24 |
| [GHSA-q9ff-3q93-fm8m](https://github.com/advisories/GHSA-q9ff-3q93-fm8m) (CVE-2019-19326) | MODERATE | SilverStripe Web Cache Poisoning through HTTPRequestBuilder | introduced 4.5.0, fixed 4.5.4 | 4.5.4 | 2022-05-24 |
| [GHSA-q9ff-3q93-fm8m](https://github.com/advisories/GHSA-q9ff-3q93-fm8m) (CVE-2019-19326) | MODERATE | SilverStripe Web Cache Poisoning through HTTPRequestBuilder | introduced 3.0.0, fixed 3.7.5 | 3.7.5 | 2022-05-24 |
| [GHSA-592m-4533-rxq9](https://github.com/advisories/GHSA-592m-4533-rxq9) (CVE-2020-9280) | HIGH | SilverStripe Folders migrated from 3.x may be unsafe to upload to | introduced 4.0.0, fixed 4.4.6 | 4.4.6 | 2022-05-24 |
| [GHSA-5fr8-xhqq-4p3q](https://github.com/advisories/GHSA-5fr8-xhqq-4p3q) (CVE-2019-12246) | MODERATE | SilverStripe Denial of Service on flush and development URL tools | introduced 4.0.0, fixed 4.4.0 | 4.4.0 | 2022-05-24 |
| [GHSA-5fr8-xhqq-4p3q](https://github.com/advisories/GHSA-5fr8-xhqq-4p3q) (CVE-2019-12246) | MODERATE | SilverStripe Denial of Service on flush and development URL tools | introduced 0, last_affected 3.6 |  | 2022-05-24 |
| [GHSA-jgw2-f5mx-rg7h](https://github.com/advisories/GHSA-jgw2-f5mx-rg7h) (CVE-2019-14272) | MODERATE | SilverStripe asset-admin Cross-site Scripting (XSS) | introduced 4.0.0, fixed 4.3.5 | 4.3.5 | 2022-05-24 |
| [GHSA-jgw2-f5mx-rg7h](https://github.com/advisories/GHSA-jgw2-f5mx-rg7h) (CVE-2019-14272) | MODERATE | SilverStripe asset-admin Cross-site Scripting (XSS) | introduced 4.4.0, fixed 4.4.4 | 4.4.4 | 2022-05-24 |
| [GHSA-rfvw-5848-gxc5](https://github.com/advisories/GHSA-rfvw-5848-gxc5) (CVE-2019-12205) | MODERATE | Silverstripe Flash Clipboard Reflected XSS | introduced 3.0.0, fixed 4.3.5 | 4.3.5 | 2022-05-24 |
| [GHSA-rfvw-5848-gxc5](https://github.com/advisories/GHSA-rfvw-5848-gxc5) (CVE-2019-12205) | MODERATE | Silverstripe Flash Clipboard Reflected XSS | introduced 4.4.0-rc1, fixed 4.4.4 | 4.4.4 | 2022-05-24 |
| [GHSA-v358-rvxr-wffx](https://github.com/advisories/GHSA-v358-rvxr-wffx) (CVE-2012-4968) | MODERATE | Silverstripe XSS Vulnerabilities | introduced 2.3, fixed 2.3.13 | 2.3.13 | 2022-05-17 |
| [GHSA-v358-rvxr-wffx](https://github.com/advisories/GHSA-v358-rvxr-wffx) (CVE-2012-4968) | MODERATE | Silverstripe XSS Vulnerabilities | introduced 2.4, fixed 2.4.7 | 2.4.7 | 2022-05-17 |
| [GHSA-2jvj-mhf2-g99w](https://github.com/advisories/GHSA-2jvj-mhf2-g99w) (CVE-2017-18049) | MODERATE | SilverStripe CSV Excel Macro Injection | introduced 0, fixed 3.5.6 | 3.5.6 | 2022-05-14 |
| [GHSA-2jvj-mhf2-g99w](https://github.com/advisories/GHSA-2jvj-mhf2-g99w) (CVE-2017-18049) | MODERATE | SilverStripe CSV Excel Macro Injection | introduced 3.6.0, fixed 3.6.3 | 3.6.3 | 2022-05-14 |
| [GHSA-2jvj-mhf2-g99w](https://github.com/advisories/GHSA-2jvj-mhf2-g99w) (CVE-2017-18049) | MODERATE | SilverStripe CSV Excel Macro Injection | introduced 4.0.0, fixed 4.0.1 | 4.0.1 | 2022-05-14 |
| [GHSA-fh35-p8ph-p545](https://github.com/advisories/GHSA-fh35-p8ph-p545) (CVE-2015-5062) | MODERATE | Silverstripe CMS Open Redirect | introduced 0, last_affected 3.1.13 |  | 2022-05-14 |
| [GHSA-wg4m-vvp6-2hc5](https://github.com/advisories/GHSA-wg4m-vvp6-2hc5) (CVE-2010-1593) | LOW | SilverStripe vulnerable to Cross-site Scripting | introduced 0, fixed 2.3.5 | 2.3.5 | 2022-05-14 |
| [GHSA-wvfw-w3x6-g526](https://github.com/advisories/GHSA-wvfw-w3x6-g526) (CVE-2019-5715) | CRITICAL | Silverstripe Framework SQLi Vulnerability | introduced 3.0.0, fixed 3.6.7 | 3.6.7 | 2022-05-14 |
| [GHSA-wvfw-w3x6-g526](https://github.com/advisories/GHSA-wvfw-w3x6-g526) (CVE-2019-5715) | CRITICAL | Silverstripe Framework SQLi Vulnerability | introduced 4.0.0, fixed 4.0.7 | 4.0.7 | 2022-05-14 |
| [GHSA-wvfw-w3x6-g526](https://github.com/advisories/GHSA-wvfw-w3x6-g526) (CVE-2019-5715) | CRITICAL | Silverstripe Framework SQLi Vulnerability | introduced 3.7.0, fixed 3.7.3 | 3.7.3 | 2022-05-14 |
| [GHSA-wvfw-w3x6-g526](https://github.com/advisories/GHSA-wvfw-w3x6-g526) (CVE-2019-5715) | CRITICAL | Silverstripe Framework SQLi Vulnerability | introduced 4.1.0, fixed 4.1.5 | 4.1.5 | 2022-05-14 |
| [GHSA-wvfw-w3x6-g526](https://github.com/advisories/GHSA-wvfw-w3x6-g526) (CVE-2019-5715) | CRITICAL | Silverstripe Framework SQLi Vulnerability | introduced 4.2.0, fixed 4.2.4 | 4.2.4 | 2022-05-14 |
| [GHSA-wvfw-w3x6-g526](https://github.com/advisories/GHSA-wvfw-w3x6-g526) (CVE-2019-5715) | CRITICAL | Silverstripe Framework SQLi Vulnerability | introduced 4.3.0, fixed 4.3.1 | 4.3.1 | 2022-05-14 |
| [GHSA-7mv4-4xpg-xq44](https://github.com/advisories/GHSA-7mv4-4xpg-xq44) (CVE-2020-26138) | MODERATE | FormField with square brackets in field name skips validation | introduced 3.0.0, fixed 4.7.4 | 4.7.4 | 2022-03-26 |
| [GHSA-32m2-9f76-4gv8](https://github.com/advisories/GHSA-32m2-9f76-4gv8) (CVE-2022-0227) | MODERATE | Business Logic Errors in SilverStripe Framework | introduced 0, fixed 4.10.1 | 4.10.1 | 2022-02-06 |
| [GHSA-43jj-2rwc-2m3f](https://github.com/advisories/GHSA-43jj-2rwc-2m3f) (CVE-2019-14273) | MODERATE | Broken access control on files | introduced 4.0.0, fixed 4.3.5 | 4.3.5 | 2020-07-15 |
| [GHSA-43jj-2rwc-2m3f](https://github.com/advisories/GHSA-43jj-2rwc-2m3f) (CVE-2019-14273) | MODERATE | Broken access control on files | introduced 4.4.0, fixed 4.4.4 | 4.4.4 | 2020-07-15 |
| [GHSA-qvrv-2x7x-78x2](https://github.com/advisories/GHSA-qvrv-2x7x-78x2) (CVE-2019-19325) | MODERATE | Reflected XSS in SilverStripe | introduced 4.5.0, fixed 4.5.2 | 4.5.2 | 2020-02-24 |
| [GHSA-qvrv-2x7x-78x2](https://github.com/advisories/GHSA-qvrv-2x7x-78x2) (CVE-2019-19325) | MODERATE | Reflected XSS in SilverStripe | introduced 4.0.0, fixed 4.4.5 | 4.4.5 | 2020-02-24 |
| [GHSA-6r58-4xgr-gm6m](https://github.com/advisories/GHSA-6r58-4xgr-gm6m) (CVE-2019-12617) | LOW | SilverStripe Priviledge escalation through cache pollution | introduced 4.4.0, fixed 4.4.4 | 4.4.4 | 2019-11-12 |
| [GHSA-6r58-4xgr-gm6m](https://github.com/advisories/GHSA-6r58-4xgr-gm6m) (CVE-2019-12617) | LOW | SilverStripe Priviledge escalation through cache pollution | introduced 4.3.0, fixed 4.3.5 | 4.3.5 | 2019-11-12 |
| [GHSA-jvx5-rm6q-gx7p](https://github.com/advisories/GHSA-jvx5-rm6q-gx7p) (CVE-2019-12245) | MODERATE | Lack of access control on upoaded files | introduced 0, fixed 3.6.8 | 3.6.8 | 2019-11-12 |
| [GHSA-jvx5-rm6q-gx7p](https://github.com/advisories/GHSA-jvx5-rm6q-gx7p) (CVE-2019-12245) | MODERATE | Lack of access control on upoaded files | introduced 3.7.0, fixed 3.7.4 | 3.7.4 | 2019-11-12 |
| [GHSA-jvx5-rm6q-gx7p](https://github.com/advisories/GHSA-jvx5-rm6q-gx7p) (CVE-2019-12245) | MODERATE | Lack of access control on upoaded files | introduced 4.0.0, fixed 4.3.6 | 4.3.6 | 2019-11-12 |
| [GHSA-jvx5-rm6q-gx7p](https://github.com/advisories/GHSA-jvx5-rm6q-gx7p) (CVE-2019-12245) | MODERATE | Lack of access control on upoaded files | introduced 4.4.0, fixed 4.4.4 | 4.4.4 | 2019-11-12 |
| [GHSA-w7r7-r8r9-vrg2](https://github.com/advisories/GHSA-w7r7-r8r9-vrg2) (CVE-2019-12203) | MODERATE | Session fixation in change password form | introduced 3.7.0, fixed 3.7.4 | 3.7.4 | 2019-11-12 |
| [GHSA-w7r7-r8r9-vrg2](https://github.com/advisories/GHSA-w7r7-r8r9-vrg2) (CVE-2019-12203) | MODERATE | Session fixation in change password form | introduced 4.4.0, fixed 4.4.4 | 4.4.4 | 2019-11-12 |
| [GHSA-w7r7-r8r9-vrg2](https://github.com/advisories/GHSA-w7r7-r8r9-vrg2) (CVE-2019-12203) | MODERATE | Session fixation in change password form | introduced 3.6.0, fixed 3.6.8 | 3.6.8 | 2019-11-12 |
| [GHSA-w7r7-r8r9-vrg2](https://github.com/advisories/GHSA-w7r7-r8r9-vrg2) (CVE-2019-12203) | MODERATE | Session fixation in change password form | introduced 4.0.0, fixed 4.3.5 | 4.3.5 | 2019-11-12 |
| [GHSA-cg8j-8w52-735v](https://github.com/advisories/GHSA-cg8j-8w52-735v) (CVE-2019-12204) | CRITICAL | Missing warning can lead to unauthenticated admin access in SilverStripe | introduced 4.1.0, fixed 4.3.5 | 4.3.5 | 2019-11-12 |
| [GHSA-xm6j-x342-gwq9](https://github.com/advisories/GHSA-xm6j-x342-gwq9) (CVE-2019-16409) | MODERATE | SilverStripe Versioned Files module Unpublished files are exposed publicly | introduced 4.0.0, fixed 4.3.5 | 4.3.5 | 2019-11-12 |
| [GHSA-xm6j-x342-gwq9](https://github.com/advisories/GHSA-xm6j-x342-gwq9) (CVE-2019-16409) | MODERATE | SilverStripe Versioned Files module Unpublished files are exposed publicly | introduced 4.4.0, fixed 4.4.4 | 4.4.4 | 2019-11-12 |
