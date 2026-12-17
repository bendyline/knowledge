---
id: "ghsa-c4ww-8wjx-7f4w"
title: "GHSA-c4ww-8wjx-7f4w: Apache Struts: HTTP method restriction on action's default method not enforced"
aliases:
  - "GHSA-c4ww-8wjx-7f4w"
  - "CVE-2026-133644"
order: 79738869
ghsa:
  id: "GHSA-c4ww-8wjx-7f4w"
  severity: "CRITICAL"
  published: "2026-11-30T12:30:30Z"
  modified: "2026-12-09T23:11:58Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
    - "org.apache.struts:struts2-rest-plugin"
    - "org.apache.struts:struts2-bean-validation-plugin"
  cwes:
    - "CWE-863"
---

# GHSA-c4ww-8wjx-7f4w: Apache Struts: HTTP method restriction on action's default method not enforced

| Field | Value |
| --- | --- |
| Advisory | GHSA-c4ww-8wjx-7f4w |
| Aliases | CVE-2026-133644 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-11-30T12:30:30Z |
| Modified | 2026-12-09T23:11:58Z |
| Reviewed by GitHub | 2026-12-09T23:11:57Z |
| Published by NVD | 2026-11-30T12:18:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.struts:struts2-core` | introduced 6.2.0, fixed 7.5.0 |  |
| Maven | `org.apache.struts:struts2-rest-plugin` | introduced 6.2.0, fixed 7.5.0 |  |
| Maven | `org.apache.struts:struts2-bean-validation-plugin` | introduced 6.2.0, fixed 7.5.0 |  |

## Details

Incorrect authorization vulnerability in Apache Struts. An action can restrict which HTTP methods it accepts with the HTTP method annotations such as @HttpPost. When the annotation is placed on the action's default method and the action mapping does not name that method explicitly, the restriction is not enforced and the action can be invoked with any HTTP method. Applications that do not use these annotations are not affected. Actions that carry the annotation on the action class enforce the restriction as documented.

This issue affects Apache Struts: from 6.2.0 through 6.13.0, from 7.0.0 through 7.4.0.

Users are recommended to upgrade to version 7.5.0, which fixes the issue. The 6.x maintenance line does not carry the fix; on 6.x, declare the restriction on the action class instead of on the method.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133644>
- WEB: <https://github.com/apache/struts/commit/38e364022>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-088>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_5_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5844>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/30/13>
