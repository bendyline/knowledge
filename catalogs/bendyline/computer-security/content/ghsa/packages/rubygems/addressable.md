---
id: "ghsa-package-rubygems-addressable"
title: "addressable"
aliases:
  - "RubyGems/addressable"
  - "addressable (RubyGems)"
  - "pkg:gem/addressable"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "addressable"
  advisories: 22
  low: 9
  moderate: 11
  high: 2
  latest: "2026-12-02"
---

# addressable

Security advisories reviewed by GitHub for the RubyGems package addressable: 22 advisories (2 high, 11 moderate, 9 low), most recently published 2026-12-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=addressable>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-cwmp-x65r-27fv](https://github.com/advisories/GHSA-cwmp-x65r-27fv) (CVE-2026-141532) | LOW | Addressable URI#origin= takes the host from the userinfo | introduced 2.4.0, fixed 2.10.0 | 2.10.0 | 2026-12-02 |
| [GHSA-qg8x-qm93-fw27](https://github.com/advisories/GHSA-qg8x-qm93-fw27) (CVE-2026-141536) | LOW | Addressable URI#request_uri returns control characters unencoded with possible HTTP request splitting | introduced 2.1.2, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-c7j3-jq7p-v3pr](https://github.com/advisories/GHSA-c7j3-jq7p-v3pr) (CVE-2026-141535) | LOW | Addressable URI#hostname strips brackets from hosts that aren't IP literals | introduced 2.3.5, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-v6hg-69pc-4f3f](https://github.com/advisories/GHSA-v6hg-69pc-4f3f) (CVE-2026-141537) | LOW | Addressable URI normalization takes quadratic time on long runs of combining marks | introduced 2.0.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-qrq6-rcpx-pmm6](https://github.com/advisories/GHSA-qrq6-rcpx-pmm6) (CVE-2026-141538) | MODERATE | Addressable URI userinfo setters store delimiters raw, so the serialized URI names a different host | introduced 2.0.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-mrrj-5mhw-rcf2](https://github.com/advisories/GHSA-mrrj-5mhw-rcf2) (CVE-2026-141539) | MODERATE | Addressable native IDNA backend truncates a host at a pct-encoded NUL when normalizing | introduced 2.2.5, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-x378-rg7m-2c49](https://github.com/advisories/GHSA-x378-rg7m-2c49) (CVE-2026-141531) | LOW | Addressable display_uri shows a deceptive label boundary for a host label that decodes to U+3002 | introduced 2.0.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-h78h-gj97-g737](https://github.com/advisories/GHSA-h78h-gj97-g737) (CVE-2026-141529) | LOW | Addressable:\:Template builds its regexp in quadratic time for patterns with non-ASCII characters or many adjacent expressions | introduced 2.9.1, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-xj9m-f88p-5j38](https://github.com/advisories/GHSA-xj9m-f88p-5j38) (CVE-2026-141528) | MODERATE | Addressable: Regular Expression Denial of Service in templates with several variables | introduced 2.3.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-xfg6-27c4-wr4r](https://github.com/advisories/GHSA-xfg6-27c4-wr4r) (CVE-2026-141526) | MODERATE | Addressable: Regular Expression Denial of Service in templates with exploded variables next to other variables | introduced 2.3.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-grhv-8jgq-r74x](https://github.com/advisories/GHSA-grhv-8jgq-r74x) (CVE-2026-141527) | MODERATE | Addressable: Regular Expression Denial of Service in templates with literal text between expressions | introduced 2.3.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-jrfq-gw62-2f3j](https://github.com/advisories/GHSA-jrfq-gw62-2f3j) (CVE-2026-141525) | MODERATE | Addressable: Regular Expression Denial of Service in Addressable templates on MRI Ruby 3.2 and TruffleRuby | introduced 2.9.1, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-q5vw-6v74-fg2g](https://github.com/advisories/GHSA-q5vw-6v74-fg2g) (CVE-2026-141524) | LOW | Addressable:\:Template#match and #extract take variable names from the URI, so a URI can add or reassign variables | introduced 2.3.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-fccw-gx6q-mh6c](https://github.com/advisories/GHSA-fccw-gx6q-mh6c) (CVE-2026-141530) | LOW | Addressable pure IDNA implementation skips the nameprep bidi rule, so hosts under different domains can display identically | introduced 2.0.0, fixed 2.10.0 | 2.10.0 | 2026-12-01 |
| [GHSA-9crm-g4mf-wc5j](https://github.com/advisories/GHSA-9crm-g4mf-wc5j) (CVE-2026-126348) | MODERATE | Addressable display_uri can show misleading hosts with invalid Punycode A-labels | introduced 2.0.0, fixed 2.9.1 | 2.9.1 | 2026-11-12 |
| [GHSA-539f-xcgw-2gjg](https://github.com/advisories/GHSA-539f-xcgw-2gjg) (CVE-2026-126349) | LOW | Addressable display_uri can show misleading hosts containing bidi and invisible characters | introduced 2.0.0, fixed 2.9.1 | 2.9.1 | 2026-11-12 |
| [GHSA-qq38-m9mg-xjj5](https://github.com/advisories/GHSA-qq38-m9mg-xjj5) (CVE-2026-126351) | MODERATE | Addressable: Denial of service in URI path normalization | introduced 0, fixed 2.9.1 | 2.9.1 | 2026-11-12 |
| [GHSA-j82w-28jv-3pmj](https://github.com/advisories/GHSA-j82w-28jv-3pmj) (CVE-2026-126350) | MODERATE | Addressable: Regular Expression Denial of Service in templates with certain exploded expressions | introduced 2.3.0, fixed 2.9.1 | 2.9.1 | 2026-11-12 |
| [GHSA-9f42-57jx-vpp3](https://github.com/advisories/GHSA-9f42-57jx-vpp3) (CVE-2026-126352) | MODERATE | Addressable: Regular Expression Denial of Service in templates with multiple variables | introduced 2.3.0, fixed 2.9.1 | 2.9.1 | 2026-11-12 |
| [GHSA-8gmh-2hhj-2hv9](https://github.com/advisories/GHSA-8gmh-2hhj-2hv9) (CVE-2026-126354) | MODERATE | Addressable URI normalization resolves some dotted path segments to the wrong path | introduced 2.2.5, fixed 2.9.1 | 2.9.1 | 2026-11-12 |
| [GHSA-h27x-rffw-24p4](https://github.com/advisories/GHSA-h27x-rffw-24p4) (CVE-2026-35611) | HIGH | Addressable has a Regular Expression Denial of Service in Addressable templates | introduced 2.3.0, fixed 2.9.0 | 2.9.0 | 2026-04-08 |
| [GHSA-jxhc-q857-3j6g](https://github.com/advisories/GHSA-jxhc-q857-3j6g) (CVE-2021-32740) | HIGH | Regular Expression Denial of Service in Addressable templates | introduced 2.3.0, fixed 2.8.0 | 2.8.0 | 2021-07-12 |
