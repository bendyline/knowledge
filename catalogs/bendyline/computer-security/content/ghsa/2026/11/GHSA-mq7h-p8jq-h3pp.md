---
id: "ghsa-mq7h-p8jq-h3pp"
title: "GHSA-mq7h-p8jq-h3pp: Apache Struts: Denial of service via decimal request parameter conversion"
aliases:
  - "GHSA-mq7h-p8jq-h3pp"
  - "CVE-2026-133640"
order: 79738869
ghsa:
  id: "GHSA-mq7h-p8jq-h3pp"
  severity: "HIGH"
  published: "2026-11-30T12:30:29Z"
  modified: "2026-12-12T00:24:45Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-core"
  cwes:
    - "CWE-405"
---

# GHSA-mq7h-p8jq-h3pp: Apache Struts: Denial of service via decimal request parameter conversion

| Field | Value |
| --- | --- |
| Advisory | GHSA-mq7h-p8jq-h3pp |
| Aliases | CVE-2026-133640 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-405](https://cwe.mitre.org/data/definitions/405.html) |
| Published | 2026-11-30T12:30:29Z |
| Modified | 2026-12-12T00:24:45Z |
| Reviewed by GitHub | 2026-12-12T00:24:44Z |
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

Asymmetric resource consumption (amplification) vulnerability in Apache Struts. The fix released for CVE-2026-104712 in Struts 6.12.0 and 7.4.0 does not cover all affected values. When a request parameter is bound to an arbitrary-precision decimal (java.math.BigDecimal) property that is then rendered as text through the property tag or a form field, the framework can still produce a response many orders of magnitude larger than the request, allowing an unauthenticated remote attacker to exhaust server CPU and outbound network capacity with sustained low-volume traffic. Applications that do not bind request parameters to BigDecimal properties, or never render such a property as text through the property tag or a form field, are not affected. Properties of other numeric types are not affected.

This issue affects Apache Struts: from 2.5.12 through 2.5.33, from 6.0.0 through 6.12.0, from 7.0.0 through 7.4.0.

Users are recommended to upgrade to version 6.13.0 or 7.5.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133640>
- WEB: <https://github.com/apache/struts/commit/a289c8458>
- WEB: <https://github.com/apache/struts/commit/c5fa25436>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-084>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_13_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_5_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5828>
