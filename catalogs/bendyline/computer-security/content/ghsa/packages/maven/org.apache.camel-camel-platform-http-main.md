---
id: "ghsa-package-maven-org.apache.camel-camel-platform-http-main"
title: "org.apache.camel:camel-platform-http-main"
aliases:
  - "Maven/org.apache.camel:camel-platform-http-main"
  - "org.apache.camel:camel-platform-http-main (Maven)"
  - "pkg:maven/org.apache.camel/camel-platform-http-main"
  - "camel-platform-http-main"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.apache.camel:camel-platform-http-main"
  advisories: 4
  high: 4
  latest: "2026-08-24"
---

# org.apache.camel\:camel-platform-http-main

Security advisories reviewed by GitHub for the Maven package org.apache.camel\:camel-platform-http-main: 4 advisories (4 high), most recently published 2026-08-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.apache.camel%3Acamel-platform-http-main>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fpm2-m4qq-wghr](https://github.com/advisories/GHSA-fpm2-m4qq-wghr) (CVE-2026-66908) | HIGH | Apache Camel-platform-http-main: when JWT authentication was configured with a keystore but no issuer or audience, the iss and aud claims were never validated, so any unexpired token signed by a trusted key was accepted | introduced 4.8.0, fixed 4.22.0 | 4.22.0 | 2026-08-24 |
| [GHSA-27vm-5vpj-rp5g](https://github.com/advisories/GHSA-27vm-5vpj-rp5g) (CVE-2026-40022) | HIGH | Apache Camel Vulnerable to Authentication Bypass Using an Alternate Path or Channel | introduced 4.14.1, fixed 4.14.6 | 4.14.6 | 2026-04-27 |
| [GHSA-27vm-5vpj-rp5g](https://github.com/advisories/GHSA-27vm-5vpj-rp5g) (CVE-2026-40022) | HIGH | Apache Camel Vulnerable to Authentication Bypass Using an Alternate Path or Channel | introduced 4.18.0, fixed 4.18.2 | 4.18.2 | 2026-04-27 |
| [GHSA-27vm-5vpj-rp5g](https://github.com/advisories/GHSA-27vm-5vpj-rp5g) (CVE-2026-40022) | HIGH | Apache Camel Vulnerable to Authentication Bypass Using an Alternate Path or Channel | introduced 4.19.0, fixed 4.20.0 | 4.20.0 | 2026-04-27 |
