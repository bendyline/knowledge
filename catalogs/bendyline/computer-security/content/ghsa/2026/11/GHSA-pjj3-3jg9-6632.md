---
id: "ghsa-pjj3-3jg9-6632"
title: "GHSA-pjj3-3jg9-6632: Apache Struts: HTTP method restriction on an action class is not enforced"
aliases:
  - "GHSA-pjj3-3jg9-6632"
  - "CVE-2026-133649"
order: 79738869
ghsa:
  id: "GHSA-pjj3-3jg9-6632"
  severity: "CRITICAL"
  published: "2026-11-30T12:30:28Z"
  modified: "2026-12-09T23:05:53Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-863"
---

# GHSA-pjj3-3jg9-6632: Apache Struts: HTTP method restriction on an action class is not enforced

| Field | Value |
| --- | --- |
| Advisory | GHSA-pjj3-3jg9-6632 |
| Aliases | CVE-2026-133649 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-11-30T12:30:28Z |
| Modified | 2026-12-09T23:05:53Z |
| Reviewed by GitHub | 2026-12-09T23:05:52Z |
| Published by NVD | 2026-11-30T11:17:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.struts:struts2-core` | introduced 6.9.0, fixed 6.10.0 |  |

## Details

Incorrect authorization vulnerability in Apache Struts. Struts can restrict an action to a set of HTTP methods through annotations declared either on the action class or on the action method. In Struts 6.9.0 a restriction declared only on the action class is not enforced when the action configuration names the method to be invoked, so a request that uses a method the application intended to reject is accepted and the action runs. Applications that do not use these annotations are not affected. Neither are applications that declare the restriction on the invoked method, nor actions left to the default method. Struts 6.8.0 and earlier are not affected, and no release on the 7.x maintenance line is affected.

This issue affects Apache Struts: 6.9.0.

Users are recommended to upgrade to version 6.10.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133649>
- WEB: <https://github.com/apache/struts/commit/84ef60eae>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-079>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_10_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5535>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/30/14>
