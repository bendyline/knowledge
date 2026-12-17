---
id: "ghsa-package-rubygems-fluentd"
title: "fluentd"
aliases:
  - "RubyGems/fluentd"
  - "fluentd (RubyGems)"
  - "pkg:gem/fluentd"
ghsaPackage:
  ecosystem: "RubyGems"
  name: "fluentd"
  advisories: 7
  high: 3
  critical: 2
  low: 1
  moderate: 1
  latest: "2026-06-26"
---

# fluentd

Security advisories reviewed by GitHub for the RubyGems package fluentd: 7 advisories (2 critical, 3 high, 1 moderate, 1 low), most recently published 2026-06-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=RubyGems&q=fluentd>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-72f5-rr8c-r6gr](https://github.com/advisories/GHSA-72f5-rr8c-r6gr) (CVE-2026-44161) | HIGH | Fluentd is Vulnerable to Server-Side Request Forgery (SSRF) via Placeholder Expansion in \`out_http\` | introduced 0, fixed 1.19.3 | 1.19.3 | 2026-06-26 |
| [GHSA-j9cw-hwqf-85w7](https://github.com/advisories/GHSA-j9cw-hwqf-85w7) (CVE-2026-44160) | HIGH | Fluentd is Vulnerable to Denial of Service (DoS) via Gzip Decompression Bomb in \`in_http\` and \`in_forward\` | introduced 0, fixed 1.19.3 | 1.19.3 | 2026-06-26 |
| [GHSA-pr7j-96cj-549h](https://github.com/advisories/GHSA-pr7j-96cj-549h) (CVE-2026-44025) | HIGH | Fluentd is Vulnerable to Exposure of Sensitive Information via Monitor Agent API | introduced 0, fixed 1.19.3 | 1.19.3 | 2026-06-26 |
| [GHSA-44hj-4m45-frj3](https://github.com/advisories/GHSA-44hj-4m45-frj3) (CVE-2026-44024) | CRITICAL | Fluentd is Vulnerable to Remote Code Execution (RCE) via Arbitrary File Write in \`\$\{tag\}\` Placeholder | introduced 0, fixed 1.19.3 | 1.19.3 | 2026-06-26 |
| [GHSA-fppq-mj76-fpj2](https://github.com/advisories/GHSA-fppq-mj76-fpj2) (CVE-2022-39379) | LOW | fluentd vulnerable to remote code execution due to insecure deserialization (in non-default configuration) | introduced 1.13.2, fixed 1.15.3 | 1.15.3 | 2022-11-02 |
| [GHSA-5jrp-w8fr-mrww](https://github.com/advisories/GHSA-5jrp-w8fr-mrww) (CVE-2017-10906) | CRITICAL | Fluentd Escape Sequence Injection Vulnerability | introduced 0.12.29, fixed 0.12.41 | 0.12.41 | 2022-05-13 |
| [GHSA-hwhf-64mh-r662](https://github.com/advisories/GHSA-hwhf-64mh-r662) (CVE-2021-41186) | MODERATE | ReDoS vulnerability in parser_apache2 | introduced 0.14.14, fixed 1.14.2 | 1.14.2 | 2021-11-01 |
