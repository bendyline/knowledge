---
id: "ghsa-package-packagist-league-commonmark"
title: "league/commonmark"
aliases:
  - "Packagist/league/commonmark"
  - "league/commonmark (Packagist)"
  - "pkg:composer/league/commonmark"
  - "commonmark"
ghsaPackage:
  ecosystem: "Packagist"
  name: "league/commonmark"
  advisories: 18
  moderate: 8
  high: 10
  latest: "2026-09-30"
---

# league/commonmark

Security advisories reviewed by GitHub for the Packagist package league/commonmark: 18 advisories (10 high, 8 moderate), most recently published 2026-09-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=league%2Fcommonmark>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-97jj-33gv-5xf9](https://github.com/advisories/GHSA-97jj-33gv-5xf9) | MODERATE | league/commonmark: DisallowedRawHtml bypassed when a disallowed tag name ends the raw-HTML literal | introduced 1.3.0, fixed 2.10.2 | 2.10.2 | 2026-09-30 |
| [GHSA-3q6v-r5mr-hxv8](https://github.com/advisories/GHSA-3q6v-r5mr-hxv8) | HIGH | league/commonmark: Quadratic-time denial of service in the GitHub Flavored Markdown Table extension block-start scan | introduced 2.0.0, fixed 2.10.2 | 2.10.2 | 2026-09-30 |
| [GHSA-8rr7-cvq3-gmfh](https://github.com/advisories/GHSA-8rr7-cvq3-gmfh) | HIGH | league/commonmark: Denial of service via distinctly-named attributes in the Attributes extension | introduced 1.5.0, fixed 2.10.0 | 2.10.0 | 2026-09-01 |
| [GHSA-jjv6-8j6v-6j52](https://github.com/advisories/GHSA-jjv6-8j6v-6j52) | HIGH | league/commonmark: Denial of service in the SmartPunct and Attributes extensions | introduced 1.5.0, fixed 2.9.1 | 2.9.1 | 2026-09-01 |
| [GHSA-f8fg-pg57-v4j8](https://github.com/advisories/GHSA-f8fg-pg57-v4j8) | HIGH | league/commonmark XSS: \`on\*\` event-handler filter in \`AttributesExtension\` bypassed with a U+000C form feed | introduced 2.7.0, fixed 2.9.1 | 2.9.1 | 2026-09-01 |
| [GHSA-j8pm-gj4c-rq4x](https://github.com/advisories/GHSA-j8pm-gj4c-rq4x) | HIGH | league/commonmark: Denial of service via crafted code fences, reference links, and emphasis delimiters | introduced 0.6.0, fixed 2.9.1 | 2.9.1 | 2026-09-01 |
| [GHSA-mj63-m3rc-8ppr](https://github.com/advisories/GHSA-mj63-m3rc-8ppr) | MODERATE | league/commonmark: Denial of service via deeply nested XML output | introduced 2.0.0, fixed 2.9.0 | 2.9.0 | 2026-08-06 |
| [GHSA-mh25-x5hq-wrqp](https://github.com/advisories/GHSA-mh25-x5hq-wrqp) | HIGH | league/commonmark: Denial of service via colliding heading slugs | introduced 2.0.0, fixed 2.9.0 | 2.9.0 | 2026-08-06 |
| [GHSA-jfm3-95jq-q3rf](https://github.com/advisories/GHSA-jfm3-95jq-q3rf) | HIGH | league/commonmark: Denial of service via duplicate footnote definitions | introduced 1.5.0, fixed 2.9.0 | 2.9.0 | 2026-08-06 |
| [GHSA-g2gp-3wwq-f4ph](https://github.com/advisories/GHSA-g2gp-3wwq-f4ph) | HIGH | league/commonmark: Denial of service via adjacent inline attribute blocks | introduced 1.5.0, fixed 2.9.0 | 2.9.0 | 2026-08-06 |
| [GHSA-2q4p-g7hv-5rgv](https://github.com/advisories/GHSA-2q4p-g7hv-5rgv) (CVE-2026-71488) | HIGH | league/commonmark: Quadratic-time denial of service when parsing crafted Markdown | introduced 0.6.0, fixed 2.9.0 | 2.9.0 | 2026-08-06 |
| [GHSA-29pj-957v-52mc](https://github.com/advisories/GHSA-29pj-957v-52mc) (CVE-2026-71478) | MODERATE | league/commonmark: AttributesExtension href/src unsafe-link filter bypass via embedded control bytes | introduced 1.5.0, fixed 2.9.0 | 2.9.0 | 2026-08-06 |
| [GHSA-hh8v-hgvp-g3f5](https://github.com/advisories/GHSA-hh8v-hgvp-g3f5) (CVE-2026-33347) | MODERATE | league/commonmark has an embed extension allowed_domains bypass | introduced 2.3.0, fixed 2.8.2 | 2.8.2 | 2026-03-19 |
| [GHSA-4v6x-c7xx-hw9f](https://github.com/advisories/GHSA-4v6x-c7xx-hw9f) (CVE-2026-30838) | MODERATE | CommonMark has DisallowedRawHtml extension bypass via whitespace in HTML tag names | introduced 2.0.0, fixed 2.8.1 | 2.8.1 | 2026-03-06 |
| [GHSA-3527-qv2q-pfvx](https://github.com/advisories/GHSA-3527-qv2q-pfvx) (CVE-2025-46734) | MODERATE | league/commonmark contains a XSS vulnerability in Attributes extension | introduced 1.5.0, fixed 2.7.0 | 2.7.0 | 2025-05-05 |
| [GHSA-c2pc-g5qf-rfrf](https://github.com/advisories/GHSA-c2pc-g5qf-rfrf) | HIGH | league/commonmark's quadratic complexity bugs may lead to a denial of service | introduced 0, fixed 2.6.0 | 2.6.0 | 2024-12-09 |
| [GHSA-qx76-c53f-5c7q](https://github.com/advisories/GHSA-qx76-c53f-5c7q) (CVE-2018-20583) | MODERATE | PHP League CommonMark vulnerable to Cross-Site Scripting (XSS) | introduced 0.15.6, fixed 0.18.1 | 0.18.1 | 2022-05-14 |
| [GHSA-3v43-877x-qgmq](https://github.com/advisories/GHSA-3v43-877x-qgmq) (CVE-2019-10010) | MODERATE | Moderate severity vulnerability that affects league/commonmark | introduced 0, fixed 0.18.3 | 0.18.3 | 2019-09-17 |
