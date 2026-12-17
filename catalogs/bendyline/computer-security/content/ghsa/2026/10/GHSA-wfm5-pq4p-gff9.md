---
id: "ghsa-wfm5-pq4p-gff9"
title: "GHSA-wfm5-pq4p-gff9: Apache Struts: OGNL injection in the legacy RESTful action mapper"
aliases:
  - "GHSA-wfm5-pq4p-gff9"
  - "CVE-2026-104711"
order: 79738994
ghsa:
  id: "GHSA-wfm5-pq4p-gff9"
  severity: "CRITICAL"
  published: "2026-10-05T21:31:34Z"
  modified: "2026-12-09T22:44:18Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-917"
---

# GHSA-wfm5-pq4p-gff9: Apache Struts: OGNL injection in the legacy RESTful action mapper

| Field | Value |
| --- | --- |
| Advisory | GHSA-wfm5-pq4p-gff9 |
| Aliases | CVE-2026-104711 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-917](https://cwe.mitre.org/data/definitions/917.html) |
| Published | 2026-10-05T21:31:34Z |
| Modified | 2026-12-09T22:44:18Z |
| Reviewed by GitHub | 2026-12-09T22:44:17Z |
| Published by NVD | 2026-10-05T19:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.struts:struts2-core` | introduced 7.0.0, fixed 7.4.0 |  |
| Maven | `org.apache.struts:struts2-core` | introduced 2.0.0, fixed 6.12.0 |  |

## Details

Improper neutralization of special elements used in an expression language statement ('Expression Language Injection') vulnerability in Apache Struts. If the application is configured to use the legacy RESTful action mapper, a crafted request can inject an OGNL expression that may lead to remote code execution. Struts 7 is affected only when the OGNL allowlist is disabled; it is enabled by default. Applications using the default action mapper, the restful2 mapper, or the Struts REST plugin are not affected.

This issue affects Apache Struts: from 2.0.0 through 2.3.37, from 2.5.0 through 2.5.33, from 6.0.0 through 6.11.0, from 7.0.0 through 7.3.0.

Users are recommended to upgrade to version 6.12.0 or 7.4.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104711>
- WEB: <https://github.com/apache/struts/commit/107f2ed98>
- WEB: <https://github.com/apache/struts/commit/2620abedd>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-075>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_12_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_4_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5706>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/05/10>
