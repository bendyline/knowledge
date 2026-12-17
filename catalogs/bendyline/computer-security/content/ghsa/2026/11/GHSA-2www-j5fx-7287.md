---
id: "ghsa-2www-j5fx-7287"
title: "GHSA-2www-j5fx-7287: Apache Struts: Remote Code Execution via Bean Validation Plugin error messages"
aliases:
  - "GHSA-2www-j5fx-7287"
  - "CVE-2026-133637"
order: 79738869
ghsa:
  id: "GHSA-2www-j5fx-7287"
  severity: "HIGH"
  published: "2026-11-30T12:30:29Z"
  modified: "2026-12-09T23:06:22Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.apache.struts:struts2-bean-validation-plugin"
  cwes:
    - "CWE-917"
---

# GHSA-2www-j5fx-7287: Apache Struts: Remote Code Execution via Bean Validation Plugin error messages

| Field | Value |
| --- | --- |
| Advisory | GHSA-2www-j5fx-7287 |
| Aliases | CVE-2026-133637 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-917](https://cwe.mitre.org/data/definitions/917.html) |
| Published | 2026-11-30T12:30:29Z |
| Modified | 2026-12-09T23:06:22Z |
| Reviewed by GitHub | 2026-12-09T23:06:21Z |
| Published by NVD | 2026-11-30T12:18:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.apache.struts:struts2-bean-validation-plugin` | introduced 7.0.0, fixed 7.5.0 |  |
| Maven | `org.apache.struts:struts2-bean-validation-plugin` | introduced 2.5.0, fixed 6.13.0 |  |

## Details

Improper neutralization of special elements used in an expression language statement ('Expression Language Injection') vulnerability in Apache Struts. If the application uses the Bean Validation plugin, a validation message that places the submitted value into its text could be evaluated as an expression rather than shown as text, which may lead to remote code execution. This can happen with validation constraints whose standard message already includes the value being validated. Struts 7 is affected only when the OGNL allowlist is disabled; it is enabled by default. Applications that do not use the Bean Validation plugin are not affected.

This issue affects Apache Struts: from 2.5.0 through 2.5.33, from 6.0.0 through 6.12.0, from 7.0.0 through 7.4.0.

Users are recommended to upgrade to version 6.13.0 or 7.5.0, which fixes the issue.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133637>
- WEB: <https://github.com/apache/struts/commit/95f205802>
- WEB: <https://github.com/apache/struts/commit/a6cc073c0>
- WEB: <https://cwiki.apache.org/confluence/display/WW/S2-081>
- PACKAGE: <https://github.com/apache/struts>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_6_13_0>
- WEB: <https://github.com/apache/struts/releases/tag/STRUTS_7_5_0>
- WEB: <https://issues.apache.org/jira/browse/WW-5757>
- WEB: <http://www.openwall.com/lists/oss-security/2026/11/30/6>
