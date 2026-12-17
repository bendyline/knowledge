---
id: "ghsa-package-rubygems-loofah"
title: "loofah"
aliases:
  - "RubyGems/loofah"
  - "loofah (RubyGems)"
  - "pkg:gem/loofah"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "loofah"
  advisories: 17
  moderate: 11
  low: 4
  high: 2
  latest: "2026-11-12"
---

# loofah

Security advisories reviewed by GitHub for the RubyGems package loofah: 17 advisories (2 high, 11 moderate, 4 low), most recently published 2026-11-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=loofah>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-345x-3rq2-jfrm](https://github.com/advisories/GHSA-345x-3rq2-jfrm) (CVE-2026-126208) | MODERATE | Loofah: SVG \`\<textPath\>\` and \`\<mpath\>\` bypass local-reference restriction | introduced 0, fixed 2.25.3 | 2.25.3 | 2026-11-12 |
| [GHSA-p9wj-w8xq-vjx6](https://github.com/advisories/GHSA-p9wj-w8xq-vjx6) (CVE-2026-126209) | MODERATE | Loofah allowed_uri? treats javascript&#x3a alert(1) as safe | introduced 2.25.0, fixed 2.25.3 | 2.25.3 | 2026-11-12 |
| [GHSA-m3x9-938q-5767](https://github.com/advisories/GHSA-m3x9-938q-5767) (CVE-2026-126207) | MODERATE | Loofah: CSS url() sanitization bypass via escaped parentheses | introduced 0, fixed 2.25.3 | 2.25.3 | 2026-11-12 |
| [GHSA-mf2j-8f84-cc9q](https://github.com/advisories/GHSA-mf2j-8f84-cc9q) (CVE-2026-126205) | MODERATE | Loofah: Regular expression denial of service in the SVG local-reference check | introduced 0, fixed 2.25.3 | 2.25.3 | 2026-11-12 |
| [GHSA-jcff-cj73-4w4f](https://github.com/advisories/GHSA-jcff-cj73-4w4f) (CVE-2026-126206) | MODERATE | Loofah allowed_uri? treats data\:text\&sol;html as safe text/plain | introduced 2.25.2, fixed 2.25.3; versions 2.25.2 | 2.25.3 | 2026-11-12 |
| [GHSA-h6v6-rg66-fqj4](https://github.com/advisories/GHSA-h6v6-rg66-fqj4) (CVE-2026-126203) | MODERATE | Loofah: Mutation XSS in the HTML5 scrubbers through unescaped attribute values | introduced 2.21.0, fixed 2.25.3 | 2.25.3 | 2026-11-12 |
| [GHSA-5qhf-9phg-95m2](https://github.com/advisories/GHSA-5qhf-9phg-95m2) | LOW | Loofah \`allowed_uri?\` does not detect \`javascript:\` URIs split by numeric character references without semicolons | introduced 2.25.0, fixed 2.25.2 | 2.25.2 | 2026-07-21 |
| [GHSA-9wjq-cp2p-hrgf](https://github.com/advisories/GHSA-9wjq-cp2p-hrgf) (CVE-2026-73490) | MODERATE | Loofah: SVG \`href\` attribute bypasses local-reference restriction | introduced 0, fixed 2.25.2 | 2.25.2 | 2026-07-21 |
| [GHSA-8whx-365g-h9vv](https://github.com/advisories/GHSA-8whx-365g-h9vv) (CVE-2026-73491) | LOW | Loofah \`allowed_uri?\` does not detect \`javascript:\` URIs split by named whitespace character references | introduced 2.25.0, fixed 2.25.2 | 2.25.2 | 2026-07-21 |
| [GHSA-2j22-pr5w-6gq8](https://github.com/advisories/GHSA-2j22-pr5w-6gq8) | LOW | Loofah has improper detection of disallowed URIs via \`allowed_uri?\` | introduced 2.25.0, fixed 2.25.1; versions 2.25.0 | 2.25.1 | 2026-03-26 |
| [GHSA-46fp-8f5p-pf2m](https://github.com/advisories/GHSA-46fp-8f5p-pf2m) | LOW | Improper detection of disallowed URIs by Loofah \`allowed_uri?\` | introduced 2.25.0, fixed 2.25.1; versions 2.25.0 | 2.25.1 | 2026-03-18 |
| [GHSA-3x8r-x6xp-q4vm](https://github.com/advisories/GHSA-3x8r-x6xp-q4vm) (CVE-2022-23516) | HIGH | Uncontrolled Recursion in Loofah | introduced 2.2.0, fixed 2.19.1 | 2.19.1 | 2022-12-13 |
| [GHSA-228g-948r-83gx](https://github.com/advisories/GHSA-228g-948r-83gx) (CVE-2022-23515) | MODERATE | Improper neutralization of data URIs may allow XSS in Loofah | introduced 2.1.0, fixed 2.19.1 | 2.19.1 | 2022-12-13 |
| [GHSA-486f-hjj9-9vhh](https://github.com/advisories/GHSA-486f-hjj9-9vhh) (CVE-2022-23514) | HIGH | Inefficient Regular Expression Complexity in Loofah | introduced 0, fixed 2.19.1 | 2.19.1 | 2022-12-13 |
| [GHSA-c3gv-9cxf-6f57](https://github.com/advisories/GHSA-c3gv-9cxf-6f57) (CVE-2019-15587) | MODERATE | Loofah Allows Cross-site Scripting | introduced 0, fixed 2.3.1 | 2.3.1 | 2019-11-05 |
| [GHSA-g4xq-jx4w-4cjv](https://github.com/advisories/GHSA-g4xq-jx4w-4cjv) (CVE-2018-16468) | MODERATE | Loofah Cross-site Scripting vulnerability | introduced 0, fixed 2.2.3 | 2.2.3 | 2018-11-01 |
| [GHSA-x7rv-cr6v-4vm4](https://github.com/advisories/GHSA-x7rv-cr6v-4vm4) (CVE-2018-8048) | MODERATE | Cross-site Scripting in loofah | introduced 0, fixed 2.2.1 | 2.2.1 | 2018-03-21 |
