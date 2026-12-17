---
id: "ghsa-33cv-52c3-g6g9"
title: "GHSA-33cv-52c3-g6g9: Apache Struts: CSRF token bypass in Execute and Wait Interceptor"
aliases:
  - "GHSA-33cv-52c3-g6g9"
  - "CVE-2026-133638"
order: 79738869
ghsa:
  id: "GHSA-33cv-52c3-g6g9"
  severity: "HIGH"
  published: "2026-11-30T12:30:29Z"
  modified: "2026-12-09T23:06:35Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-352"
---

# GHSA-33cv-52c3-g6g9: Apache Struts: CSRF token bypass in Execute and Wait Interceptor

| Field | Value |
| --- | --- |
| Advisory | GHSA-33cv-52c3-g6g9 |
| Aliases | CVE-2026-133638 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-352](https://cwe.mitre.org/data/definitions/352.html) |
| Published | 2026-11-30T12:30:29Z |
| Modified | 2026-12-09T23:06:35Z |
| Reviewed by GitHub | 2026-12-09T23:06:34Z |
| Published by NVD | 2026-11-30T12:18:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.struts:struts2-core` | introduced 7.0.0, fixed 7.5.0 |  |
| Maven | `org.apache.struts:struts2-core` | introduced 2.1.2, fixed 6.13.0 |  |

## Details

Cross-site request forgery (CSRF) vulnerability in Apache Struts. If the application uses the Execute and Wait Interceptor, a request to such an action could cause the Token Interceptor and the Token Session Interceptor to accept a token the application never issued, so a cross-site request could defeat the protection these interceptors give against cross-site request forgery. Applications that do not use the Execute and Wait Interceptor, or that do not rely on the Token Interceptor or the Token Session Interceptor, are not affected.

This issue affects Apache Struts: from 2.1.2 through 2.3.37, from 2.5.0 through 2.5.33, from 6.0.0 through 6.12.0, from 7.0.0 through 7.4.0.

Users are recommended to upgrade to version 6.13.0 or 7.5.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133638>
- WEB: <https://github.com/apache/struts/commit/8f481e740>
- WEB: <https://github.com/apache/struts/commit/cf7d65714>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-082>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_13_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_5_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5765>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/30/7>
