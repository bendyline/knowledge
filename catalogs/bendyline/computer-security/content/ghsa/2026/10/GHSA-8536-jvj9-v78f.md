---
id: "ghsa-8536-jvj9-v78f"
title: "GHSA-8536-jvj9-v78f: Apache Struts: Denial of service via response expansion during BigDecimal type conversion"
aliases:
  - "GHSA-8536-jvj9-v78f"
  - "CVE-2026-104712"
order: 79738994
ghsa:
  id: "GHSA-8536-jvj9-v78f"
  severity: "HIGH"
  published: "2026-10-05T21:31:34Z"
  modified: "2026-12-09T22:43:50Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-405"
---

# GHSA-8536-jvj9-v78f: Apache Struts: Denial of service via response expansion during BigDecimal type conversion

| Field | Value |
| --- | --- |
| Advisory | GHSA-8536-jvj9-v78f |
| Aliases | CVE-2026-104712 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-405](https://cwe.mitre.org/data/definitions/405.html) |
| Published | 2026-10-05T21:31:34Z |
| Modified | 2026-12-09T22:43:50Z |
| Reviewed by GitHub | 2026-12-09T22:43:49Z |
| Published by NVD | 2026-10-05T19:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.struts:struts2-core` | introduced 7.0.0, fixed 7.4.0 |  |
| Maven | `org.apache.struts:struts2-core` | introduced 2.5.14, fixed 6.12.0 |  |

## Details

Asymmetric resource consumption (amplification) vulnerability in Apache Struts. When a request parameter is bound to an arbitrary-precision decimal (java.math.BigDecimal) property that is then rendered through the Struts tag library, the framework can produce a response many orders of magnitude larger than the request, allowing an unauthenticated remote attacker to exhaust server CPU and outbound network capacity with sustained low-volume traffic. Applications that do not bind request parameters to BigDecimal properties, or never render such a property through the Struts tag library, are not affected.

This issue affects Apache Struts: from 2.5.14 through 2.5.33, from 6.0.0 through 6.11.0, from 7.0.0 through 7.3.0.

Users are recommended to upgrade to version 6.12.0 or 7.4.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104712>
- WEB: <https://github.com/apache/struts/commit/016c2ec9c>
- WEB: <https://github.com/apache/struts/commit/1411fe307>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-076>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_12_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_4_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5711>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/05/11>
