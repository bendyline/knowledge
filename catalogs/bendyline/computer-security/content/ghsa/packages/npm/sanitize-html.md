---
id: "ghsa-package-npm-sanitize-html"
title: "sanitize-html"
aliases:
  - "npm/sanitize-html"
  - "sanitize-html (npm)"
  - "pkg:npm/sanitize-html"
ghsaPackage:
  ecosystem: "npm"
  name: "sanitize-html"
  advisories: 19
  moderate: 15
  low: 2
  critical: 1
  high: 1
  latest: "2026-12-22"
---

# sanitize-html

Security advisories reviewed by GitHub for the npm package sanitize-html: 19 advisories (1 critical, 1 high, 15 moderate, 2 low), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=sanitize-html>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8g6g-w2rq-xcmc](https://github.com/advisories/GHSA-8g6g-w2rq-xcmc) (CVE-2026-145156) | MODERATE | sanitize-html: SMIL attributeName extra-colon bypass (e.g. "xlink\:href\:x") allows javascript: URI injection (XSS); incomplete fix of GHSA-374f-7chj-9948 | introduced 0, fixed 2.18.2 | 2.18.2 | 2026-12-22 |
| [GHSA-cq98-hmj7-924x](https://github.com/advisories/GHSA-cq98-hmj7-924x) (withdrawn) | LOW | Duplicate Advisory: SMIL attributeName extra-colon bypass (e.g. "xlink\:href\:x") allows javascript: URI injection (XSS); incomplete fix of GHSA-374f-7chj-9948 | introduced 0 |  | 2026-12-04 |
| [GHSA-c9rx-x947-fp3h](https://github.com/advisories/GHSA-c9rx-x947-fp3h) (CVE-2026-113650) | MODERATE | ApostropheCMS sanitize-html: unbounded recursion when re-sanitizing the fallback of a discarded iframe (stack overflow, nestingLimit not enforced) | introduced 2.18.0, fixed 2.18.1 | 2.18.1 | 2026-10-21 |
| [GHSA-374f-7chj-9948](https://github.com/advisories/GHSA-374f-7chj-9948) (CVE-2026-113657) | LOW | ApostropheCMS sanitize-html: SMIL animation namespace-prefix bypass allows javascript: URI injection (XSS) | introduced 2.17.7, fixed 2.18.0 | 2.18.0 | 2026-10-20 |
| [GHSA-cv27-6wvh-8x7j](https://github.com/advisories/GHSA-cv27-6wvh-8x7j) (CVE-2026-113661) | MODERATE | ApostropheCMS: Incomplete CVE-2026-53606: \`meta http-equiv=refresh\` \`content\` still ships \`javascript:\` / \`data:\` URLs | introduced 0, fixed 2.18.0 | 2.18.0 | 2026-10-20 |
| [GHSA-x3q4-9hxx-gx8m](https://github.com/advisories/GHSA-x3q4-9hxx-gx8m) (CVE-2026-113654) | MODERATE | ApostropheCMS sanitize-html: nonTextTags discard region ends early on an implied close, letting \<noscript\> content render | introduced 0, fixed 2.18.0 | 2.18.0 | 2026-10-20 |
| [GHSA-jxwj-j7wr-gfrw](https://github.com/advisories/GHSA-jxwj-j7wr-gfrw) (CVE-2026-63670) | MODERATE | ApostropheCMS: Mutation-XSS / allowedTags bypass via literal \`\</textarea/\>\` solidus close | introduced 0, fixed 2.17.6 | 2.17.6 | 2026-09-03 |
| [GHSA-g8qq-57p8-ggw5](https://github.com/advisories/GHSA-g8qq-57p8-ggw5) (CVE-2026-84371) | MODERATE | ApostropheCMS: Stored XSS via SVG SMIL URI-list scheme-policy bypass | introduced 1.9.0, fixed 2.17.7 | 2.17.7 | 2026-09-01 |
| [GHSA-vccv-cmxp-4j9h](https://github.com/advisories/GHSA-vccv-cmxp-4j9h) (CVE-2026-53606) | MODERATE | sanitize-html has incomplete URI scheme validation in that allows javascript: URIs through action, formaction, data, poster, and background attributes | introduced 1.18.0, fixed 2.17.5 | 2.17.5 | 2026-07-31 |
| [GHSA-rpr9-rxv7-x643](https://github.com/advisories/GHSA-rpr9-rxv7-x643) (CVE-2026-44990) | CRITICAL | Apostrophe has default XSS via \`xmp\` raw-text passthrough in \`sanitize-html\` | introduced 2.17.3, fixed 2.17.4; versions 2.17.3 | 2.17.4 | 2026-05-14 |
| [GHSA-9mrh-v2v3-xpfm](https://github.com/advisories/GHSA-9mrh-v2v3-xpfm) (CVE-2026-40186) | MODERATE | sanitize-html allowedTags Bypass via Entity-Decoded Text in nonTextTags Elements | introduced 2.17.2, fixed 2.17.3 | 2.17.3 | 2026-04-16 |
| [GHSA-qhxp-v273-g94h](https://github.com/advisories/GHSA-qhxp-v273-g94h) (CVE-2019-25225) | MODERATE | sanitize-html is vulnerable to XSS through incomprehensive sanitization | introduced 0, fixed 2.0.0-beta | 2.0.0-beta | 2025-09-08 |
| [GHSA-rm97-x556-q36h](https://github.com/advisories/GHSA-rm97-x556-q36h) (CVE-2024-21501) | MODERATE | sanitize-html Information Exposure vulnerability | introduced 0, fixed 2.12.1 | 2.12.1 | 2024-02-24 |
| [GHSA-cgfm-xwp7-2cvr](https://github.com/advisories/GHSA-cgfm-xwp7-2cvr) (CVE-2022-25887) | HIGH | Sanitize-html Vulnerable To REDoS Attacks | introduced 0, fixed 2.7.1 | 2.7.1 | 2022-08-31 |
| [GHSA-mjxr-4v3x-q3m4](https://github.com/advisories/GHSA-mjxr-4v3x-q3m4) (CVE-2021-26540) | MODERATE | Improper Input Validation in sanitize-html | introduced 0, fixed 2.3.2 | 2.3.2 | 2021-05-06 |
| [GHSA-rjqq-98f6-6j3r](https://github.com/advisories/GHSA-rjqq-98f6-6j3r) (CVE-2021-26539) | MODERATE | Improper Input Validation in sanitize-html | introduced 0, fixed 2.3.1 | 2.3.1 | 2021-05-06 |
| [GHSA-3j7m-hmh3-9jmp](https://github.com/advisories/GHSA-3j7m-hmh3-9jmp) (CVE-2016-1000237) | MODERATE | Cross-Site Scripting in sanitize-html | introduced 0, fixed 1.4.3 | 1.4.3 | 2020-04-16 |
| [GHSA-xc6g-ggrc-qq4r](https://github.com/advisories/GHSA-xc6g-ggrc-qq4r) (CVE-2017-16016) | MODERATE | Cross-Site Scripting in sanitize-html | introduced 0, fixed 1.11.4 | 1.11.4 | 2018-11-09 |
| [GHSA-wg96-3933-j2w5](https://github.com/advisories/GHSA-wg96-3933-j2w5) (CVE-2017-16017) | MODERATE | Cross-Site Scripting in sanitize-html | introduced 0, fixed 1.2.3 | 1.2.3 | 2018-11-09 |
