---
id: "ghsa-5fhf-r6vm-6wj7"
title: "GHSA-5fhf-r6vm-6wj7: Apache Struts: Information disclosure via shared MessageFormat in localized messages"
aliases:
  - "GHSA-5fhf-r6vm-6wj7"
  - "CVE-2026-104714"
order: 79738994
ghsa:
  id: "GHSA-5fhf-r6vm-6wj7"
  severity: "HIGH"
  published: "2026-10-05T21:31:34Z"
  modified: "2026-12-09T22:45:18Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-362"
---

# GHSA-5fhf-r6vm-6wj7: Apache Struts: Information disclosure via shared MessageFormat in localized messages

| Field | Value |
| --- | --- |
| Advisory | GHSA-5fhf-r6vm-6wj7 |
| Aliases | CVE-2026-104714 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-362](https://cwe.mitre.org/data/definitions/362.html) |
| Published | 2026-10-05T21:31:34Z |
| Modified | 2026-12-09T22:45:18Z |
| Reviewed by GitHub | 2026-12-09T22:45:16Z |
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

Concurrent execution using shared resource with improper synchronization ('race condition') vulnerability in Apache Struts. Where a localized message formats a date or time argument, the formatter retained for that message by the application-wide text provider is used by concurrently served requests without isolation, so a value belonging to one user can appear in another user's response, or the rendering can fail and surface as a server error. Applications whose localized messages format no date or time arguments are not affected.

This issue affects Apache Struts: from 2.0.0 through 2.3.37, from 2.5.0 through 2.5.33, from 6.0.0 through 6.11.0, from 7.0.0 through 7.3.0.

Users are recommended to upgrade to version 6.12.0 or 7.4.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104714>
- WEB: <https://github.com/apache/struts/commit/6829de72c>
- WEB: <https://github.com/apache/struts/commit/bfc73448d>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-078>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_12_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_4_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5724>
- WEB: <http://www.openwall.com/lists/oss-security/2026/10/05/13>
