---
id: "ghsa-package-npm-qs"
title: "qs"
aliases:
  - "npm/qs"
  - "qs (npm)"
  - "pkg:npm/qs"
ghsaPackage:
  ecosystem: "npm"
  name: "qs"
  advisories: 22
  moderate: 5
  low: 1
  high: 16
  latest: "2026-10-27"
---

# qs

Security advisories reviewed by GitHub for the npm package qs: 22 advisories (16 high, 5 moderate, 1 low), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=qs>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6pq8-jhm2-2vcw](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) (CVE-2026-110816) | MODERATE | qs : qs.stringify with arrayFormat 'comma' throws an uncaught TypeError on array elements carrying a non-callable own toString (DoS) | introduced 6.7.0, fixed 6.16.1 | 6.16.1 | 2026-10-27 |
| [GHSA-x5fp-wj9c-mxmx](https://github.com/advisories/GHSA-x5fp-wj9c-mxmx) (CVE-2026-82562) | MODERATE | qs array-limit bypass via bracket-key comma parsing | introduced 6.14.2, fixed 6.16.0 | 6.16.0 | 2026-09-02 |
| [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) (CVE-2026-82417) | MODERATE | qs: Denial of Service via Attacker Controlled isBuffer | introduced 2.2.5, fixed 6.16.0 | 6.16.0 | 2026-09-02 |
| [GHSA-q8mj-m7cp-5q26](https://github.com/advisories/GHSA-q8mj-m7cp-5q26) (CVE-2026-8723) | MODERATE | qs has a remotely triggerable DoS: qs.stringify crashes with TypeError on null/undefined entries in comma-format arrays when encodeValuesOnly is set | introduced 6.11.1, fixed 6.15.2 | 6.15.2 | 2026-05-22 |
| [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883) (CVE-2026-2391) | LOW | qs's arrayLimit bypass in comma parsing allows denial of service | introduced 6.7.0, fixed 6.14.2 | 6.14.2 | 2026-02-12 |
| [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) (CVE-2025-15284) | MODERATE | qs's arrayLimit bypass in its bracket notation allows DoS via memory exhaustion | introduced 0, fixed 6.14.1 | 6.14.1 | 2025-12-30 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.10.0, fixed 6.10.3 | 6.10.3 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.9.0, fixed 6.9.7 | 6.9.7 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.8.0, fixed 6.8.3 | 6.8.3 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.7.0, fixed 6.7.3 | 6.7.3 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.6.0, fixed 6.6.1 | 6.6.1 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.5.0, fixed 6.5.3 | 6.5.3 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.4.0, fixed 6.4.1 | 6.4.1 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 6.3.0, fixed 6.3.3 | 6.3.3 | 2022-11-27 |
| [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (CVE-2022-24999) | HIGH | qs vulnerable to Prototype Pollution | introduced 0, fixed 6.2.4 | 6.2.4 | 2022-11-27 |
| [GHSA-gqgv-6jq5-jjj9](https://github.com/advisories/GHSA-gqgv-6jq5-jjj9) (CVE-2017-1000048) | HIGH | Prototype Pollution Protection Bypass in qs | introduced 0, fixed 6.0.4 | 6.0.4 | 2020-04-30 |
| [GHSA-gqgv-6jq5-jjj9](https://github.com/advisories/GHSA-gqgv-6jq5-jjj9) (CVE-2017-1000048) | HIGH | Prototype Pollution Protection Bypass in qs | introduced 6.1.0, fixed 6.1.2 | 6.1.2 | 2020-04-30 |
| [GHSA-gqgv-6jq5-jjj9](https://github.com/advisories/GHSA-gqgv-6jq5-jjj9) (CVE-2017-1000048) | HIGH | Prototype Pollution Protection Bypass in qs | introduced 6.2.0, fixed 6.2.3 | 6.2.3 | 2020-04-30 |
| [GHSA-gqgv-6jq5-jjj9](https://github.com/advisories/GHSA-gqgv-6jq5-jjj9) (CVE-2017-1000048) | HIGH | Prototype Pollution Protection Bypass in qs | introduced 6.3.0, fixed 6.3.2 | 6.3.2 | 2020-04-30 |
| [GHSA-crvj-3gj9-gm2p](https://github.com/advisories/GHSA-crvj-3gj9-gm2p) (withdrawn) | HIGH | High severity vulnerability that affects qs | introduced 0, fixed 1.0.0 | 1.0.0 | 2018-10-09 |
| [GHSA-f9cm-p3w6-xvr3](https://github.com/advisories/GHSA-f9cm-p3w6-xvr3) (CVE-2014-10064) | HIGH | Denial-of-Service Extended Event Loop Blocking in qs | introduced 0, fixed 1.0.0 | 1.0.0 | 2018-10-09 |
| [GHSA-jjv7-qpx3-h62q](https://github.com/advisories/GHSA-jjv7-qpx3-h62q) (CVE-2014-7191) | HIGH | Denial-of-Service Memory Exhaustion in qs | introduced 0, fixed 1.0.0 | 1.0.0 | 2017-10-24 |
