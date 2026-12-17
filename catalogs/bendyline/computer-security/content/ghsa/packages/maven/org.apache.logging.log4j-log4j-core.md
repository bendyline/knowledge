---
id: "ghsa-package-maven-org.apache.logging.log4j-log4j-core"
title: "org.apache.logging.log4j:log4j-core"
aliases:
  - "Maven/org.apache.logging.log4j:log4j-core"
  - "org.apache.logging.log4j:log4j-core (Maven)"
  - "pkg:maven/org.apache.logging.log4j/log4j-core"
  - "log4j-core"
ghsaPackage:
  ecosystem: "Maven"
  name: "org.apache.logging.log4j:log4j-core"
  advisories: 26
  moderate: 12
  high: 4
  critical: 7
  low: 3
  latest: "2026-04-10"
---

# org.apache.logging.log4j\:log4j-core

Security advisories reviewed by GitHub for the Maven package org.apache.logging.log4j\:log4j-core: 26 advisories (7 critical, 4 high, 12 moderate, 3 low), most recently published 2026-04-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Maven&q=org.apache.logging.log4j%3Alog4j-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-h383-gmxw-35v2](https://github.com/advisories/GHSA-h383-gmxw-35v2) (CVE-2026-34479) | MODERATE | Apache Log4j 1 to Log4j 2 bridge: silent log event loss in Log4j1XmlLayout due to unescaped XML 1.0 forbidden characters | introduced 2.7, fixed 2.25.4 | 2.25.4 | 2026-04-10 |
| [GHSA-h383-gmxw-35v2](https://github.com/advisories/GHSA-h383-gmxw-35v2) (CVE-2026-34479) | MODERATE | Apache Log4j 1 to Log4j 2 bridge: silent log event loss in Log4j1XmlLayout due to unescaped XML 1.0 forbidden characters | introduced 3.0.0-beta1, last_affected 3.0.0-beta2 |  | 2026-04-10 |
| [GHSA-3pxv-7cmr-fjr4](https://github.com/advisories/GHSA-3pxv-7cmr-fjr4) (CVE-2026-34480) | MODERATE | Apache Log4j Core: Silent log event loss in XmlLayout due to unescaped XML 1.0 forbidden characters | introduced 2.0-alpha1, fixed 2.25.4 | 2.25.4 | 2026-04-10 |
| [GHSA-3pxv-7cmr-fjr4](https://github.com/advisories/GHSA-3pxv-7cmr-fjr4) (CVE-2026-34480) | MODERATE | Apache Log4j Core: Silent log event loss in XmlLayout due to unescaped XML 1.0 forbidden characters | introduced 3.0.0-alpha1, last_affected 3.0.0-beta3 |  | 2026-04-10 |
| [GHSA-445c-vh5m-36rj](https://github.com/advisories/GHSA-445c-vh5m-36rj) (CVE-2026-34478) | MODERATE | Apache Log4j Core: log injection in \`Rfc5424Layout\` due to silent configuration incompatibility | introduced 2.21.0, fixed 2.25.4 | 2.25.4 | 2026-04-10 |
| [GHSA-445c-vh5m-36rj](https://github.com/advisories/GHSA-445c-vh5m-36rj) (CVE-2026-34478) | MODERATE | Apache Log4j Core: log injection in \`Rfc5424Layout\` due to silent configuration incompatibility | introduced 3.0.0-beta1, last_affected 3.0.0-beta3 |  | 2026-04-10 |
| [GHSA-6hg6-v5c8-fphq](https://github.com/advisories/GHSA-6hg6-v5c8-fphq) (CVE-2026-34477) | MODERATE | Apache Log4j Core: \`verifyHostName\` attribute silently ignored in TLS configuration | introduced 2.12.0, fixed 2.25.4 | 2.25.4 | 2026-04-10 |
| [GHSA-6hg6-v5c8-fphq](https://github.com/advisories/GHSA-6hg6-v5c8-fphq) (CVE-2026-34477) | MODERATE | Apache Log4j Core: \`verifyHostName\` attribute silently ignored in TLS configuration | introduced 3.0.0-alpha1, last_affected 3.0.0-beta3 |  | 2026-04-10 |
| [GHSA-vc5p-v9hr-52mj](https://github.com/advisories/GHSA-vc5p-v9hr-52mj) (CVE-2025-68161) | MODERATE | Apache Log4j does not verify the TLS hostname in its Socket Appender | introduced 2.0-beta9, fixed 2.25.3 | 2.25.3 | 2025-12-18 |
| [GHSA-vp98-w2p3-mv35](https://github.com/advisories/GHSA-vp98-w2p3-mv35) (CVE-2023-26464) | HIGH | Apache Log4j 1.x (EOL) allows Denial of Service (DoS) | introduced 1.0.4, fixed 2.0 | 2.0 | 2023-03-10 |
| [GHSA-8489-44mv-ggj8](https://github.com/advisories/GHSA-8489-44mv-ggj8) (CVE-2021-44832) | MODERATE | Improper Input Validation and Injection in Apache Log4j2 | introduced 2.0-beta7, fixed 2.3.2 | 2.3.2 | 2022-01-04 |
| [GHSA-8489-44mv-ggj8](https://github.com/advisories/GHSA-8489-44mv-ggj8) (CVE-2021-44832) | MODERATE | Improper Input Validation and Injection in Apache Log4j2 | introduced 2.4, fixed 2.12.4 | 2.12.4 | 2022-01-04 |
| [GHSA-8489-44mv-ggj8](https://github.com/advisories/GHSA-8489-44mv-ggj8) (CVE-2021-44832) | MODERATE | Improper Input Validation and Injection in Apache Log4j2 | introduced 2.13.0, fixed 2.17.1 | 2.17.1 | 2022-01-04 |
| [GHSA-p6xc-xr62-6r2g](https://github.com/advisories/GHSA-p6xc-xr62-6r2g) (CVE-2021-45105) | HIGH | Apache Log4j2 vulnerable to Improper Input Validation and Uncontrolled Recursion | introduced 2.4.0, fixed 2.12.3 | 2.12.3 | 2021-12-18 |
| [GHSA-p6xc-xr62-6r2g](https://github.com/advisories/GHSA-p6xc-xr62-6r2g) (CVE-2021-45105) | HIGH | Apache Log4j2 vulnerable to Improper Input Validation and Uncontrolled Recursion | introduced 2.13.0, fixed 2.17.0 | 2.17.0 | 2021-12-18 |
| [GHSA-p6xc-xr62-6r2g](https://github.com/advisories/GHSA-p6xc-xr62-6r2g) (CVE-2021-45105) | HIGH | Apache Log4j2 vulnerable to Improper Input Validation and Uncontrolled Recursion | introduced 0, fixed 2.3.1 | 2.3.1 | 2021-12-18 |
| [GHSA-7rjr-3q55-vv33](https://github.com/advisories/GHSA-7rjr-3q55-vv33) (CVE-2021-45046) (known exploited: [CVE-2021-45046](../../../kev/2023/CVE-2021-45046.md)) | CRITICAL | Incomplete fix for Apache Log4j vulnerability | introduced 2.13.0, fixed 2.16.0 | 2.16.0 | 2021-12-14 |
| [GHSA-7rjr-3q55-vv33](https://github.com/advisories/GHSA-7rjr-3q55-vv33) (CVE-2021-45046) (known exploited: [CVE-2021-45046](../../../kev/2023/CVE-2021-45046.md)) | CRITICAL | Incomplete fix for Apache Log4j vulnerability | introduced 2.4.0, fixed 2.12.2 | 2.12.2 | 2021-12-14 |
| [GHSA-7rjr-3q55-vv33](https://github.com/advisories/GHSA-7rjr-3q55-vv33) (CVE-2021-45046) (known exploited: [CVE-2021-45046](../../../kev/2023/CVE-2021-45046.md)) | CRITICAL | Incomplete fix for Apache Log4j vulnerability | introduced 0, fixed 2.3.1 | 2.3.1 | 2021-12-14 |
| [GHSA-jfh8-c2jp-5v3q](https://github.com/advisories/GHSA-jfh8-c2jp-5v3q) (CVE-2021-44228) (known exploited: [CVE-2021-44228](../../../kev/2021/CVE-2021-44228.md)) | CRITICAL | Remote code injection in Log4j | introduced 2.13.0, fixed 2.15.0 | 2.15.0 | 2021-12-10 |
| [GHSA-jfh8-c2jp-5v3q](https://github.com/advisories/GHSA-jfh8-c2jp-5v3q) (CVE-2021-44228) (known exploited: [CVE-2021-44228](../../../kev/2021/CVE-2021-44228.md)) | CRITICAL | Remote code injection in Log4j | introduced 2.0-beta9, fixed 2.3.1 | 2.3.1 | 2021-12-10 |
| [GHSA-jfh8-c2jp-5v3q](https://github.com/advisories/GHSA-jfh8-c2jp-5v3q) (CVE-2021-44228) (known exploited: [CVE-2021-44228](../../../kev/2021/CVE-2021-44228.md)) | CRITICAL | Remote code injection in Log4j | introduced 2.4, fixed 2.12.2 | 2.12.2 | 2021-12-10 |
| [GHSA-vwqq-5vrc-xw9h](https://github.com/advisories/GHSA-vwqq-5vrc-xw9h) (CVE-2020-9488) | LOW | Improper validation of certificate with host mismatch in Apache Log4j SMTP appender | introduced 2.13.0, fixed 2.13.2 | 2.13.2 | 2020-06-05 |
| [GHSA-vwqq-5vrc-xw9h](https://github.com/advisories/GHSA-vwqq-5vrc-xw9h) (CVE-2020-9488) | LOW | Improper validation of certificate with host mismatch in Apache Log4j SMTP appender | introduced 2.4.0, fixed 2.12.3 | 2.12.3 | 2020-06-05 |
| [GHSA-vwqq-5vrc-xw9h](https://github.com/advisories/GHSA-vwqq-5vrc-xw9h) (CVE-2020-9488) | LOW | Improper validation of certificate with host mismatch in Apache Log4j SMTP appender | introduced 0, fixed 2.3.2 | 2.3.2 | 2020-06-05 |
| [GHSA-fxph-q3j8-mv87](https://github.com/advisories/GHSA-fxph-q3j8-mv87) (CVE-2017-5645) | CRITICAL | Deserialization of Untrusted Data in Log4j | introduced 2.0, fixed 2.8.2 | 2.8.2 | 2020-01-06 |
