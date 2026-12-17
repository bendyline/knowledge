---
id: "ghsa-package-rubygems-nokogiri"
title: "nokogiri"
aliases:
  - "RubyGems/nokogiri"
  - "nokogiri (RubyGems)"
  - "pkg:gem/nokogiri"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "nokogiri"
  advisories: 72
  low: 17
  moderate: 24
  high: 27
  critical: 4
  latest: "2026-11-10"
---

# nokogiri

Security advisories reviewed by GitHub for the RubyGems package nokogiri: 72 advisories (4 critical, 27 high, 24 moderate, 17 low), most recently published 2026-11-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=nokogiri>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-v995-44v6-5fqm](https://github.com/advisories/GHSA-v995-44v6-5fqm) (CVE-2026-126062) | LOW | JRuby: NONET is bypassed for external DTDs and entities when the systemId uses a short-form IPv4 host | introduced 0, fixed 1.19.5 | 1.19.5 | 2026-11-10 |
| [GHSA-3w22-6jfg-527w](https://github.com/advisories/GHSA-3w22-6jfg-527w) (CVE-2026-126064) | LOW | Nokogiri: Use-After-Free in Nokogiri when replacing an attribute value | introduced 0, fixed 1.19.5 | 1.19.5 | 2026-11-10 |
| [GHSA-4p39-36wj-23h4](https://github.com/advisories/GHSA-4p39-36wj-23h4) (CVE-2026-126063) | LOW | Nokogiri: Mutation XSS through \`noscript\` content in Nokogiri's HTML5 serializer | introduced 1.12.0, fixed 1.19.5 | 1.19.5 | 2026-11-10 |
| [GHSA-xqqh-3w52-q8p7](https://github.com/advisories/GHSA-xqqh-3w52-q8p7) (withdrawn) | MODERATE | Duplicate Advisory: Nokogiri does not check the return value from xmlC14NExecute | introduced 1.5.1 |  | 2026-08-25 |
| [GHSA-5jhf-fpp7-v2pv](https://github.com/advisories/GHSA-5jhf-fpp7-v2pv) (withdrawn) | HIGH | Duplicate Advisory: Nokogiri CSS selector tokenizer has regular expression backtracking | introduced 0 |  | 2026-08-25 |
| [GHSA-rh9x-7xjc-vwx2](https://github.com/advisories/GHSA-rh9x-7xjc-vwx2) (withdrawn) | MODERATE | Duplicate Advisory: Nokogiri XSLT transform has a memory leak | introduced 0 |  | 2026-08-25 |
| [GHSA-phwj-rprq-35pp](https://github.com/advisories/GHSA-phwj-rprq-35pp) | LOW | Nokogiri: Possible Use-After-Free when setting an attribute value via \`Nokogiri:\:XML:\:Attr#value=\` or \`#content=\` | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-wfpw-mmfh-qq69](https://github.com/advisories/GHSA-wfpw-mmfh-qq69) | LOW | Nokogiri: Possible Use-After-Free in XInclude Processing | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-p67v-3w7g-wjg7](https://github.com/advisories/GHSA-p67v-3w7g-wjg7) | LOW | Nokogiri: Possible Use-After-Free when directly using \`NokogirI:\:XML:\:XPathContext\` beyond document lifetime | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-wjv4-x9w8-wm3h](https://github.com/advisories/GHSA-wjv4-x9w8-wm3h) | LOW | Nokogiri: Possible Use-After-Free when setting \`Document#root=\` to an invalid node type | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-5prr-v3j2-97mh](https://github.com/advisories/GHSA-5prr-v3j2-97mh) | MODERATE | Nokogiri: Possible Out-of-Bounds Read in \`Nokogiri:\:XML:\:NodeSet#\[\]\` | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-9cv2-cfxc-v4v2](https://github.com/advisories/GHSA-9cv2-cfxc-v4v2) | LOW | Nokogiri: Null Pointer Dereference calling methods on uninitialized wrapper classes | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-8678-w3jw-xfc2](https://github.com/advisories/GHSA-8678-w3jw-xfc2) | LOW | Nokogiri: XML:\:Schema on JRuby allows network requests when NONET is set, bypassing CVE-2020-26247 | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-5v8h-3h3q-446p](https://github.com/advisories/GHSA-5v8h-3h3q-446p) | LOW | Nokogiri: Possible Use-After-Free when \`Nokogiri:\:XML:\:Document#encoding=\` raises an exception | introduced 0, fixed 1.19.4 | 1.19.4 | 2026-06-19 |
| [GHSA-v2fc-qm4h-8hqv](https://github.com/advisories/GHSA-v2fc-qm4h-8hqv) (CVE-2026-79771) | MODERATE | Nokogiri XSLT transform has a memory leak | introduced 0, fixed 1.19.3 | 1.19.3 | 2026-05-06 |
| [GHSA-c4rq-3m3g-8wgx](https://github.com/advisories/GHSA-c4rq-3m3g-8wgx) (CVE-2026-79770) | HIGH | Nokogiri CSS selector tokenizer has regular expression backtracking | introduced 0, fixed 1.19.3 | 1.19.3 | 2026-05-06 |
| [GHSA-wx95-c6cv-8532](https://github.com/advisories/GHSA-wx95-c6cv-8532) (CVE-2026-79772) | MODERATE | Nokogiri does not check the return value from xmlC14NExecute | introduced 1.5.1, fixed 1.19.1 | 1.19.1 | 2026-02-18 |
| [GHSA-353f-x4gh-cqq8](https://github.com/advisories/GHSA-353f-x4gh-cqq8) | CRITICAL | Nokogiri patches vendored libxml2 to resolve multiple CVEs | introduced 0, fixed 1.18.9 | 1.18.9 | 2025-07-21 |
| [GHSA-jc9r-qcgw-fxq9](https://github.com/advisories/GHSA-jc9r-qcgw-fxq9) (CVE-2025-6494) (withdrawn) | LOW | sparklemotion nokogiri hashmap.c hashmap_get_with_hash heap-based overflow | versions 0 |  | 2025-06-23 |
| [GHSA-pf9w-gvcf-gv7m](https://github.com/advisories/GHSA-pf9w-gvcf-gv7m) (CVE-2025-6490) (withdrawn) | LOW | sparklemotion nokogiri hashmap.c hashmap_set_with_hash heap-based overflow | versions 0 |  | 2025-06-22 |
| [GHSA-5w6v-399v-w3cc](https://github.com/advisories/GHSA-5w6v-399v-w3cc) | LOW | Nokogiri updates packaged libxml2 to v2.13.8 to resolve CVE-2025-32414 and CVE-2025-32415 | introduced 0, fixed 1.18.8 | 1.18.8 | 2025-04-21 |
| [GHSA-mrxw-mxhj-p664](https://github.com/advisories/GHSA-mrxw-mxhj-p664) | HIGH | Nokogiri updates packaged libxslt to v1.1.43 to resolve multiple CVEs | introduced 0, fixed 1.18.4 | 1.18.4 | 2025-03-14 |
| [GHSA-5mwf-688x-mr7x](https://github.com/advisories/GHSA-5mwf-688x-mr7x) (withdrawn) | LOW | Duplicate Advisory: Nokogiri updates packaged libxml2 to 2.13.6 to resolve CVE-2025-24928 and CVE-2024-56171 | introduced 0, fixed 1.18.3 | 1.18.3 | 2025-02-19 |
| [GHSA-vvfq-8hwr-qm4m](https://github.com/advisories/GHSA-vvfq-8hwr-qm4m) | LOW | Nokogiri updates packaged libxml2 to 2.13.6 to resolve CVE-2025-24928 and CVE-2024-56171 | introduced 0, fixed 1.18.3 | 1.18.3 | 2025-02-18 |
| [GHSA-r3w4-36x6-7r99](https://github.com/advisories/GHSA-r3w4-36x6-7r99) (withdrawn) | LOW | Duplicate Advisory: Nokogiri updates packaged libxml2 to v2.12.7 to resolve CVE-2024-34459 | introduced 0, fixed 1.16.5 | 1.16.5 | 2024-05-14 |
| [GHSA-r95h-9x8f-r3f7](https://github.com/advisories/GHSA-r95h-9x8f-r3f7) | LOW | Nokogiri updates packaged libxml2 to v2.12.7 to resolve CVE-2024-34459 | introduced 0, fixed 1.16.5 | 1.16.5 | 2024-05-13 |
| [GHSA-vcc3-rw6f-jv97](https://github.com/advisories/GHSA-vcc3-rw6f-jv97) (withdrawn) | MODERATE | Duplicate Advisory: Use-after-free in libxml2 via Nokogiri:\:XML:\:Reader | introduced 0, fixed 1.15.6 | 1.15.6 | 2024-03-18 |
| [GHSA-vcc3-rw6f-jv97](https://github.com/advisories/GHSA-vcc3-rw6f-jv97) (withdrawn) | MODERATE | Duplicate Advisory: Use-after-free in libxml2 via Nokogiri:\:XML:\:Reader | introduced 1.16.0, fixed 1.16.2 | 1.16.2 | 2024-03-18 |
| [GHSA-xc9x-jj77-9p9j](https://github.com/advisories/GHSA-xc9x-jj77-9p9j) | MODERATE | Nokogiri update packaged libxml2 to v2.12.5 to resolve CVE-2024-25062 | introduced 1.16.0, fixed 1.16.2 | 1.16.2 | 2024-02-05 |
| [GHSA-xc9x-jj77-9p9j](https://github.com/advisories/GHSA-xc9x-jj77-9p9j) | MODERATE | Nokogiri update packaged libxml2 to v2.12.5 to resolve CVE-2024-25062 | introduced 0, fixed 1.15.6 | 1.15.6 | 2024-02-05 |
| [GHSA-pxvg-2qj5-37jq](https://github.com/advisories/GHSA-pxvg-2qj5-37jq) | MODERATE | Nokogiri updates packaged libxml2 to v2.10.4 to resolve multiple CVEs | introduced 0, fixed 1.14.3 | 1.14.3 | 2023-04-11 |
| [GHSA-qv4q-mr5r-qprj](https://github.com/advisories/GHSA-qv4q-mr5r-qprj) (CVE-2022-23476) | HIGH | Unchecked return value from xmlTextReaderExpand | introduced 1.13.8, fixed 1.13.10 | 1.13.10 | 2022-12-08 |
| [GHSA-2qc6-mcvw-92cw](https://github.com/advisories/GHSA-2qc6-mcvw-92cw) | MODERATE | Update bundled libxml2 to v2.10.3 to resolve multiple CVEs | introduced 0, fixed 1.13.9 | 1.13.9 | 2022-10-18 |
| [GHSA-59gp-qqm7-cw4j](https://github.com/advisories/GHSA-59gp-qqm7-cw4j) (CVE-2021-30560) | HIGH | Nokogiri has vulnerable dependencies on libxml2 and libxslt | introduced 0, fixed 1.13.2 | 1.13.2 | 2022-05-24 |
| [GHSA-jw9f-hh49-cvp9](https://github.com/advisories/GHSA-jw9f-hh49-cvp9) (CVE-2021-3517) | HIGH | Nokogiri contains libxml Out-of-bounds Write vulnerability | introduced 0, fixed 1.11.4 | 1.11.4 | 2022-05-24 |
| [GHSA-v4f8-2847-rwm7](https://github.com/advisories/GHSA-v4f8-2847-rwm7) (CVE-2021-3518) | HIGH | Nokogiri Implements libxml2 version vulnerable to use-after-free | introduced 0, fixed 1.11.4 | 1.11.4 | 2022-05-24 |
| [GHSA-286v-pcf5-25rc](https://github.com/advisories/GHSA-286v-pcf5-25rc) (CVE-2021-3537) | MODERATE | Nokogiri Implements libxml2 version vulnerable to null pointer dereferencing | introduced 0, fixed 1.11.4 | 1.11.4 | 2022-05-24 |
| [GHSA-vmfx-gcfq-wvm2](https://github.com/advisories/GHSA-vmfx-gcfq-wvm2) (CVE-2019-5815) | HIGH | Nokogiri implementation of libxslt vulnerable to heap corruption | introduced 0, fixed 1.10.5 | 1.10.5 | 2022-05-24 |
| [GHSA-242x-7cm6-4w8j](https://github.com/advisories/GHSA-242x-7cm6-4w8j) (CVE-2019-18197) | HIGH | Nokogiri affected by libxslt Use of Uninitialized Resource/Use After Free vulnerability | introduced 0, fixed 1.10.5 | 1.10.5 | 2022-05-24 |
| [GHSA-cf46-6xxh-pc75](https://github.com/advisories/GHSA-cf46-6xxh-pc75) (CVE-2019-13118) | HIGH | libxslt Type Confusion vulnerability that affects Nokogiri | introduced 0, fixed 1.10.5 | 1.10.5 | 2022-05-24 |
| [GHSA-4hm9-844j-jmxp](https://github.com/advisories/GHSA-4hm9-844j-jmxp) (CVE-2019-13117) | MODERATE | Uninitialized read in Nokogiri gem | introduced 0, fixed 1.10.5 | 1.10.5 | 2022-05-24 |
| [GHSA-xh29-r2w5-wx8m](https://github.com/advisories/GHSA-xh29-r2w5-wx8m) (CVE-2022-29181) | HIGH | Nokogiri Improperly Handles Unexpected Data Type | introduced 0, fixed 1.13.6 | 1.13.6 | 2022-05-23 |
| [GHSA-cgx6-hpwq-fhv5](https://github.com/advisories/GHSA-cgx6-hpwq-fhv5) | HIGH | Integer Overflow or Wraparound in libxml2 affects Nokogiri | introduced 0, fixed 1.13.5 | 1.13.5 | 2022-05-18 |
| [GHSA-r58r-74gx-6wx3](https://github.com/advisories/GHSA-r58r-74gx-6wx3) (CVE-2017-15412) | HIGH | Nokogiri gem, via libxml, is affected by DoS vulnerabilities | introduced 0, fixed 1.8.2 | 1.8.2 | 2022-05-14 |
| [GHSA-qxcg-xjjg-66mj](https://github.com/advisories/GHSA-qxcg-xjjg-66mj) (CVE-2019-11068) | CRITICAL | Nokogiri vulnerable to libxslt protection mechanism bypass | introduced 0, fixed 1.10.3 | 1.10.3 | 2022-05-13 |
| [GHSA-x2fm-93ww-ggvx](https://github.com/advisories/GHSA-x2fm-93ww-ggvx) (CVE-2017-16932) | HIGH | Nokogiri gem, via libxml, is affected by DoS vulnerabilities | introduced 0, fixed 1.8.1 | 1.8.1 | 2022-05-13 |
| [GHSA-62qp-3fxm-9wxf](https://github.com/advisories/GHSA-62qp-3fxm-9wxf) (CVE-2013-6460) | MODERATE | Nokogiri vulnerable to DoS while parsing XML documents | introduced 1.5.0, fixed 1.5.11 | 1.5.11 | 2022-05-05 |
| [GHSA-62qp-3fxm-9wxf](https://github.com/advisories/GHSA-62qp-3fxm-9wxf) (CVE-2013-6460) | MODERATE | Nokogiri vulnerable to DoS while parsing XML documents | introduced 1.6.0, fixed 1.6.1 | 1.6.1 | 2022-05-05 |
| [GHSA-jmhh-w7xp-wg39](https://github.com/advisories/GHSA-jmhh-w7xp-wg39) (CVE-2013-6461) | MODERATE | Nokogiri vulnerable to DoS while parsing XML entities | introduced 1.5.0, fixed 1.5.11 | 1.5.11 | 2022-05-05 |
| [GHSA-jmhh-w7xp-wg39](https://github.com/advisories/GHSA-jmhh-w7xp-wg39) (CVE-2013-6461) | MODERATE | Nokogiri vulnerable to DoS while parsing XML entities | introduced 1.6.0, fixed 1.6.1 | 1.6.1 | 2022-05-05 |
| [GHSA-6wj9-77wq-jq7p](https://github.com/advisories/GHSA-6wj9-77wq-jq7p) (CVE-2012-6685) | HIGH | Nokogiri is vulnerable to XML External Entity (XXE) attack | introduced 0, fixed 1.5.4 | 1.5.4 | 2022-04-23 |
| [GHSA-gx8x-g87m-h5q6](https://github.com/advisories/GHSA-gx8x-g87m-h5q6) | HIGH | Denial of Service (DoS) in Nokogiri on JRuby | introduced 0, fixed 1.13.4 | 1.13.4 | 2022-04-11 |
| [GHSA-xxx9-3xcr-gjj3](https://github.com/advisories/GHSA-xxx9-3xcr-gjj3) | MODERATE | XML Injection in Xerces Java affects Nokogiri | introduced 0, fixed 1.13.4 | 1.13.4 | 2022-04-11 |
| [GHSA-v6gp-9mmm-c6p5](https://github.com/advisories/GHSA-v6gp-9mmm-c6p5) | HIGH | Out-of-bounds Write in zlib affects Nokogiri | introduced 0, fixed 1.13.4 | 1.13.4 | 2022-04-11 |
| [GHSA-crjr-9rc5-ghw8](https://github.com/advisories/GHSA-crjr-9rc5-ghw8) (CVE-2022-24836) | HIGH | Nokogiri Inefficient Regular Expression Complexity | introduced 0, fixed 1.13.4 | 1.13.4 | 2022-04-11 |
| [GHSA-jc36-42cf-vqwj](https://github.com/advisories/GHSA-jc36-42cf-vqwj) (CVE-2018-25032) | HIGH | Nokogiri affected by zlib's Out-of-bounds Write vulnerability | introduced 0, fixed 1.13.4 | 1.13.4 | 2022-03-26 |
| [GHSA-fq42-c5rg-92c2](https://github.com/advisories/GHSA-fq42-c5rg-92c2) | HIGH | Vulnerable dependencies in Nokogiri | introduced 0, fixed 1.13.2 | 1.13.2 | 2022-02-25 |
| [GHSA-2rr5-8q37-2w7h](https://github.com/advisories/GHSA-2rr5-8q37-2w7h) (CVE-2021-41098) | HIGH | Improper Restriction of XML External Entity Reference (XXE) in Nokogiri on JRuby | introduced 0, fixed 1.12.5 | 1.12.5 | 2021-09-27 |
| [GHSA-7rrm-v45f-jp64](https://github.com/advisories/GHSA-7rrm-v45f-jp64) | MODERATE | Nokogiri updates packaged dependency on libxml2 from 2.9.10 to 2.9.12 | introduced 0, fixed 1.11.4 | 1.11.4 | 2021-05-17 |
| [GHSA-vr8q-g5c7-m54m](https://github.com/advisories/GHSA-vr8q-g5c7-m54m) (CVE-2020-26247) | MODERATE | Nokogiri:\:XML:\:Schema trusts input by default, exposing risk of XXE vulnerability | introduced 0, fixed 1.11.0 | 1.11.0 | 2020-12-30 |
| [GHSA-7553-jr98-vx47](https://github.com/advisories/GHSA-7553-jr98-vx47) (CVE-2020-7595) | HIGH | libxml as used in Nokogiri has an infinite loop in a certain end-of-file situation | introduced 0, fixed 1.10.8 | 1.10.8 | 2020-02-24 |
| [GHSA-cr5j-953j-xw5p](https://github.com/advisories/GHSA-cr5j-953j-xw5p) (CVE-2019-5477) | CRITICAL | Nokogiri Command Injection Vulnerability | introduced 0, fixed 1.10.4 | 1.10.4 | 2019-08-19 |
| [GHSA-6qvp-r6r3-9p7h](https://github.com/advisories/GHSA-6qvp-r6r3-9p7h) (CVE-2018-14404) | HIGH | Nokogiri NULL Pointer Dereference | introduced 0, fixed 1.8.5 | 1.8.5 | 2019-01-17 |
| [GHSA-jxjr-5h69-qw3w](https://github.com/advisories/GHSA-jxjr-5h69-qw3w) (CVE-2015-7499) | MODERATE | Heap-based buffer overflow in nokogiri | introduced 1.6.0, fixed 1.6.7.2 | 1.6.7.2 | 2018-09-17 |
| [GHSA-7hp2-xwpj-95jq](https://github.com/advisories/GHSA-7hp2-xwpj-95jq) (CVE-2015-8806) | HIGH | Denial of service or RCE from libxml2 and libxslt | introduced 1.6.0, fixed 1.6.8 | 1.6.8 | 2018-09-17 |
| [GHSA-fr52-4hqw-p27f](https://github.com/advisories/GHSA-fr52-4hqw-p27f) (CVE-2016-4658) | CRITICAL | Nokogiri does not forbid namespace nodes in XPointer ranges | introduced 0, fixed 1.7.1 | 1.7.1 | 2018-08-21 |
| [GHSA-xjqg-9jvg-fgx2](https://github.com/advisories/GHSA-xjqg-9jvg-fgx2) (CVE-2015-5312) | HIGH | Nokogiri subject to DoS via libxml2 vulnerability | introduced 1.6.0, fixed 1.6.7.1 | 1.6.7.1 | 2018-08-21 |
| [GHSA-q7wx-62r7-j2x7](https://github.com/advisories/GHSA-q7wx-62r7-j2x7) (CVE-2015-1819) | MODERATE | Nokogiri vulnerable to libxml XML Entity Expansion | introduced 1.6.6.0, fixed 1.6.6.4 | 1.6.6.4 | 2018-08-08 |
| [GHSA-pf6m-fxpq-fg8v](https://github.com/advisories/GHSA-pf6m-fxpq-fg8v) (CVE-2017-5029) | HIGH | Nokogiri implementation of libxslt lacks integer overflow checks | introduced 0, fixed 1.7.2 | 1.7.2 | 2018-07-31 |
| [GHSA-882p-jqgm-f45g](https://github.com/advisories/GHSA-882p-jqgm-f45g) (CVE-2017-18258) | MODERATE | Uncontrolled resource consumption in nokogiri | introduced 0, fixed 1.8.2 | 1.8.2 | 2018-04-13 |
| [GHSA-x7rv-cr6v-4vm4](https://github.com/advisories/GHSA-x7rv-cr6v-4vm4) (CVE-2018-8048) | MODERATE | Cross-site Scripting in loofah | introduced 0, fixed 1.8.3 | 1.8.3 | 2018-03-21 |
| [GHSA-8c56-cpmw-89x7](https://github.com/advisories/GHSA-8c56-cpmw-89x7) (CVE-2017-9050) | HIGH | Out-of-bounds read in nokogiri | introduced 0, fixed 1.8.1 | 1.8.1 | 2017-12-13 |
