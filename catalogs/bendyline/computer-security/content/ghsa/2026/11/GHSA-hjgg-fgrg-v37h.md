---
id: "ghsa-hjgg-fgrg-v37h"
title: "GHSA-hjgg-fgrg-v37h: Apache Tomcat - RewriteValve [F]/[G]/[R] rule matches do not stop processing"
aliases:
  - "GHSA-hjgg-fgrg-v37h"
  - "CVE-2026-118028"
order: 79738879
ghsa:
  id: "GHSA-hjgg-fgrg-v37h"
  severity: "CRITICAL"
  published: "2026-11-20T00:31:32Z"
  modified: "2026-12-21T19:31:36Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.tomcat:tomcat-catalina"
    - "org.apache.tomcat:tomcat"
    - "org.apache.tomcat.embed:tomcat-embed-core"
  cwes:
    - "CWE-698"
---

# GHSA-hjgg-fgrg-v37h: Apache Tomcat - RewriteValve \[F\]/\[G\]/\[R\] rule matches do not stop processing

| Field | Value |
| --- | --- |
| Advisory | GHSA-hjgg-fgrg-v37h |
| Aliases | CVE-2026-118028 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-698](https://cwe.mitre.org/data/definitions/698.html) |
| Published | 2026-11-20T00:31:32Z |
| Modified | 2026-12-21T19:31:36Z |
| Reviewed by GitHub | 2026-12-21T19:31:34Z |
| Published by NVD | 2026-11-19T22:17:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.tomcat:tomcat-catalina` | introduced 11.0.0-M18, fixed 11.0.29 |  |
| Maven | `org.apache.tomcat:tomcat-catalina` | introduced 10.1.20, fixed 10.1.62 |  |
| Maven | `org.apache.tomcat:tomcat-catalina` | introduced 9.0.87, fixed 9.0.124 |  |
| Maven | `org.apache.tomcat:tomcat-catalina` | versions 8.5.100 |  |
| Maven | `org.apache.tomcat:tomcat` | introduced 11.0.0-M18, fixed 11.0.29 |  |
| Maven | `org.apache.tomcat:tomcat` | introduced 10.1.20, fixed 10.1.62 |  |
| Maven | `org.apache.tomcat:tomcat` | introduced 9.0.87, fixed 9.0.124 |  |
| Maven | `org.apache.tomcat:tomcat` | versions 8.5.100 |  |
| Maven | `org.apache.tomcat.embed:tomcat-embed-core` | introduced 11.0.0-M18, fixed 11.0.29 |  |
| Maven | `org.apache.tomcat.embed:tomcat-embed-core` | introduced 10.1.20, fixed 10.1.62 |  |
| Maven | `org.apache.tomcat.embed:tomcat-embed-core` | introduced 9.0.87, fixed 9.0.124 |  |
| Maven | `org.apache.tomcat.embed:tomcat-embed-core` | versions 8.5.100 |  |

## Details

Versions Affected:
Apache Tomcat 11.0.0-M18 to 11.0.27
Apache Tomcat 10.1.20 to 10.1.61
Apache Tomcat 9.0.87 to 9.0.123
The following versions were EOL at the time the CVE was created but are known to be affected: 8.5.100.

Description:
Execution After Redirect (EAR) vulnerability in Apache Tomcat in 
RedirectValve affecting flags [F], [G] and [R].

Mitigation:
Users of the affected versions should apply one of the following
mitigations:
- Upgrade to Apache Tomcat 11.0.29
- Upgrade to Apache Tomcat 10.1.62
- Upgrade to Apache Tomcat 9.0.12

Note: Tomcat 11.0.28 was not released

Credit:
This issue was identified by:
- Yuval Saggie and Mor Weinberger (powered by Echo Frontier)

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-118028>
- WEB: <https://github.com/apache/tomcat/commit/3747d6c787cba377eafa580f8bff5482e9755fd2>
- WEB: <https://github.com/apache/tomcat/commit/a51516e6b7121ade6cf212ecf20406a7cecfc54f>
- WEB: <https://github.com/apache/tomcat/commit/b756a2b1683a78af316404970c56e7e68a29f321>
- PACKAGE: <https://github.com/apache/tomcat>
- WEB: <https://lists.apache.org/thread.html/jkny14sj62px2hswp7fjk1s5889m5d5r>
- WEB: <https://tomcat.apache.org/security-10.html>
- WEB: <https://tomcat.apache.org/security-11.html>
- WEB: <https://tomcat.apache.org/security-9.html>
