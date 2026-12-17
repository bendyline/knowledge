---
id: "ghsa-6c5p-fc94-w7q4"
title: "GHSA-6c5p-fc94-w7q4: Apache Struts: Denial of service via BigDecimal request parameter rendering and localized messages"
aliases:
  - "GHSA-6c5p-fc94-w7q4"
  - "CVE-2026-133641"
order: 79738869
ghsa:
  id: "GHSA-6c5p-fc94-w7q4"
  severity: "HIGH"
  published: "2026-11-30T12:30:29Z"
  modified: "2026-12-09T23:07:50Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-405"
---

# GHSA-6c5p-fc94-w7q4: Apache Struts: Denial of service via BigDecimal request parameter rendering and localized messages

| Field | Value |
| --- | --- |
| Advisory | GHSA-6c5p-fc94-w7q4 |
| Aliases | CVE-2026-133641 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-405](https://cwe.mitre.org/data/definitions/405.html) |
| Published | 2026-11-30T12:30:29Z |
| Modified | 2026-12-09T23:07:50Z |
| Reviewed by GitHub | 2026-12-09T23:07:49Z |
| Published by NVD | 2026-11-30T12:18:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.struts:struts2-core` | introduced 7.0.0, fixed 7.5.0 |  |
| Maven | `org.apache.struts:struts2-core` | introduced 2.5.12, fixed 6.13.0 |  |

## Details

Asymmetric resource consumption (amplification) vulnerability in Apache Struts. When a request parameter is bound to an arbitrary-precision decimal (java.math.BigDecimal) property that is then rendered through the number tag, or passed as an argument into a localized message, including the error message of a validator that rejects the value, the framework can build a string many orders of magnitude larger than the request that produced it. The string is built on the server whether or not it is sent to the client, allowing an unauthenticated remote attacker to exhaust server CPU and memory. Applications that do not bind request parameters to BigDecimal properties, or that neither render them with the number tag nor pass them into localized messages, are not affected. Properties of other numeric types are not affected.

This issue affects Apache Struts: from 2.5.12 through 2.5.33, from 6.0.0 through 6.12.0, from 7.0.0 through 7.4.0.

Users are recommended to upgrade to version 6.13.0 or 7.5.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133641>
- WEB: <https://github.com/apache/struts/commit/87a53f726>
- WEB: <https://github.com/apache/struts/commit/be683fb07>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-085>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_13_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_5_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5836>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/30/10>
