---
id: "ghsa-c5q4-97jw-jggh"
title: "GHSA-c5q4-97jw-jggh: AWS-advanced-jdbc-wrapper: Java Deserialization RCE via Cache Poisoning"
aliases:
  - "GHSA-c5q4-97jw-jggh"
  - "CVE-2026-14265"
order: 79738882
ghsa:
  id: "GHSA-c5q4-97jw-jggh"
  severity: "HIGH"
  published: "2026-11-17T20:39:21Z"
  modified: "2026-11-17T20:39:21Z"
  ecosystems:
    - "Maven"
  packages:
    - "software.amazon.jdbc:aws-advanced-jdbc-wrapper"
  cwes:
    - "CWE-502"
---

# GHSA-c5q4-97jw-jggh: AWS-advanced-jdbc-wrapper: Java Deserialization RCE via Cache Poisoning

| Field | Value |
| --- | --- |
| Advisory | GHSA-c5q4-97jw-jggh |
| Aliases | CVE-2026-14265 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-502](https://cwe.mitre.org/data/definitions/502.html) |
| Published | 2026-11-17T20:39:21Z |
| Modified | 2026-11-17T20:39:21Z |
| Reviewed by GitHub | 2026-11-17T20:39:21Z |
| Published by NVD | 2026-07-01T20:17:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `software.amazon.jdbc:aws-advanced-jdbc-wrapper` | introduced 3.3.0, fixed 4.0.1 |  |

## Details

##### Impact
The AWS Advanced JDBC Wrapper is an open-source JDBC driver wrapper that extends a JDBC driver to enable Amazon Aurora and AWS Cloud features such as failover handling and caching. We identified CVE-2026-14265, an issue in the RemoteQueryCachePlugin of the AWS Advanced JDBC Wrapper. When this plugin is enabled, query results read from the shared Redis/Valkey cache are deserialized without class filtering. An actor with write access to the shared cache infrastructure could insert a crafted serialized Java object that, when read by an application, results in execution of arbitrary code on the application server.

##### Workarounds
The RemoteQueryCachePlugin is not enabled by default. Customers who cannot immediately upgrade can mitigate this issue by disabling the RemoteQueryCachePlugin, and by restricting write access to the Redis/Valkey cache infrastructure to trusted principals.

## References

- WEB: <https://github.com/aws/aws-advanced-jdbc-wrapper/security/advisories/GHSA-c5q4-97jw-jggh>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-14265>
- WEB: <https://aws.amazon.com/security/security-bulletins/2026-051-aws>
- PACKAGE: <https://github.com/aws/aws-advanced-jdbc-wrapper>
- WEB: <https://github.com/aws/aws-advanced-jdbc-wrapper/releases/tag/4.0.1>
