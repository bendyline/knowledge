---
id: "ghsa-package-maven-org.apache.camel-camel-undertow"
title: "org.apache.camel:camel-undertow"
aliases:
  - "Maven/org.apache.camel:camel-undertow"
  - "org.apache.camel:camel-undertow (Maven)"
  - "pkg:maven/org.apache.camel/camel-undertow"
  - "camel-undertow"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.apache.camel:camel-undertow"
  advisories: 8
  critical: 3
  moderate: 5
  latest: "2026-08-24"
---

# org.apache.camel\:camel-undertow

Security advisories reviewed by GitHub for the Maven package org.apache.camel\:camel-undertow: 8 advisories (3 critical, 5 moderate), most recently published 2026-08-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.apache.camel%3Acamel-undertow>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-v7h8-xhh6-gfj4](https://github.com/advisories/GHSA-v7h8-xhh6-gfj4) (CVE-2026-78329) | CRITICAL | Apache Camel-Undertow: the endpoint discarded the undertow-specific header filter strategy in favour of the base HTTP one, so the undertow filtering never ran on endpoint-configured routes | introduced 4.11.0, fixed 4.14.9 | 4.14.9 | 2026-08-24 |
| [GHSA-v7h8-xhh6-gfj4](https://github.com/advisories/GHSA-v7h8-xhh6-gfj4) (CVE-2026-78329) | CRITICAL | Apache Camel-Undertow: the endpoint discarded the undertow-specific header filter strategy in favour of the base HTTP one, so the undertow filtering never ran on endpoint-configured routes | introduced 4.15.0, fixed 4.18.4 | 4.18.4 | 2026-08-24 |
| [GHSA-v7h8-xhh6-gfj4](https://github.com/advisories/GHSA-v7h8-xhh6-gfj4) (CVE-2026-78329) | CRITICAL | Apache Camel-Undertow: the endpoint discarded the undertow-specific header filter strategy in favour of the base HTTP one, so the undertow filtering never ran on endpoint-configured routes | introduced 4.19.0, fixed 4.22.0 | 4.22.0 | 2026-08-24 |
| [GHSA-hjg2-f45w-c566](https://github.com/advisories/GHSA-hjg2-f45w-c566) (CVE-2026-56139) | MODERATE | Apache Camel-Undertow: The muteException consumer option defaulted to false, so a processing error returned the full Java stack trace in the HTTP response body | introduced 4.0.0, fixed 4.14.8 | 4.14.8 | 2026-07-06 |
| [GHSA-hjg2-f45w-c566](https://github.com/advisories/GHSA-hjg2-f45w-c566) (CVE-2026-56139) | MODERATE | Apache Camel-Undertow: The muteException consumer option defaulted to false, so a processing error returned the full Java stack trace in the HTTP response body | introduced 4.15.0, fixed 4.18.3 | 4.18.3 | 2026-07-06 |
| [GHSA-hjg2-f45w-c566](https://github.com/advisories/GHSA-hjg2-f45w-c566) (CVE-2026-56139) | MODERATE | Apache Camel-Undertow: The muteException consumer option defaulted to false, so a processing error returned the full Java stack trace in the HTTP response body | introduced 4.19.0, fixed 4.21.0 | 4.21.0 | 2026-07-06 |
| [GHSA-vq4p-pchp-6g6v](https://github.com/advisories/GHSA-vq4p-pchp-6g6v) (CVE-2025-30177) | MODERATE | Apache Camel Missing Header Out Filter Leads to Potential Bypass/Injection Vulnerability | introduced 4.10.0, fixed 4.10.3 | 4.10.3 | 2025-04-01 |
| [GHSA-vq4p-pchp-6g6v](https://github.com/advisories/GHSA-vq4p-pchp-6g6v) (CVE-2025-30177) | MODERATE | Apache Camel Missing Header Out Filter Leads to Potential Bypass/Injection Vulnerability | introduced 4.8.0, fixed 4.8.6 | 4.8.6 | 2025-04-01 |
