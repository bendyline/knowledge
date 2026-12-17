---
id: "ghsa-mxcr-j5q5-7m98"
title: "GHSA-mxcr-j5q5-7m98: Apache Struts: Path-based access control bypass via action path mapping"
aliases:
  - "GHSA-mxcr-j5q5-7m98"
  - "CVE-2026-133642"
order: 79738869
ghsa:
  id: "GHSA-mxcr-j5q5-7m98"
  severity: "CRITICAL"
  published: "2026-11-30T12:30:29Z"
  modified: "2026-12-09T23:08:39Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-436"
---

# GHSA-mxcr-j5q5-7m98: Apache Struts: Path-based access control bypass via action path mapping

| Field | Value |
| --- | --- |
| Advisory | GHSA-mxcr-j5q5-7m98 |
| Aliases | CVE-2026-133642 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-436](https://cwe.mitre.org/data/definitions/436.html) |
| Published | 2026-11-30T12:30:29Z |
| Modified | 2026-12-09T23:08:39Z |
| Reviewed by GitHub | 2026-12-09T23:08:38Z |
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

Interpretation conflict vulnerability in Apache Struts. When deciding which action a request invokes, Struts derived the path from the request as it was received rather than from the path the servlet container had already decoded and normalised. The two can differ, so a request can be authorized by the container, by a filter or by a reverse proxy under one path and executed by Struts as a different action. Where access to actions is restricted by URL pattern in front of Struts, such as a security-constraint, a URL-pattern filter or a proxy rule, that restriction can be bypassed. For the same reason, a request could be handled by Struts although its path matched struts.action.excludePattern. Applications that enforce authorization inside Struts, for example with an interceptor on the action, apply it to the action that actually runs and are not affected by the bypass.

This issue affects Apache Struts: from 2.1.2 through 2.3.37, from 2.5.0 through 2.5.33, from 6.0.0 through 6.12.0, from 7.0.0 through 7.4.0.

Users are recommended to upgrade to version 6.13.0 or 7.5.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133642>
- WEB: <https://github.com/apache/struts/commit/c6e32e9cc>
- WEB: <https://github.com/apache/struts/commit/f0543d64b>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-086>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_13_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_5_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5842>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/30/11>
