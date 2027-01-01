---
id: "ghsa-hfjj-rfm5-6x53"
title: "GHSA-hfjj-rfm5-6x53: Cube: SQL Injection in database drivers via a specially crafted request"
aliases:
  - "GHSA-hfjj-rfm5-6x53"
  - "CVE-2026-161194"
order: 79738770
ghsa:
  id: "GHSA-hfjj-rfm5-6x53"
  severity: "HIGH"
  published: "2026-12-29T17:39:27Z"
  modified: "2026-12-29T17:39:30Z"
  ecosystems:
    - "npm"
  packages:
    - "@cubejs-backend/prestodb-driver"
    - "@cubejs-backend/trino-driver"
    - "@cubejs-backend/athena-driver"
    - "@cubejs-backend/pinot-driver"
    - "@cubejs-backend/dremio-driver"
    - "@cubejs-backend/jdbc-driver"
    - "@cubejs-backend/shared"
  cwes:
    - "CWE-89"
---

# GHSA-hfjj-rfm5-6x53: Cube: SQL Injection in database drivers via a specially crafted request

| Field | Value |
| --- | --- |
| Advisory | GHSA-hfjj-rfm5-6x53 |
| Aliases | CVE-2026-161194 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-12-29T17:39:27Z |
| Modified | 2026-12-29T17:39:30Z |
| Reviewed by GitHub | 2026-12-29T17:39:27Z |
| Published by NVD | 2026-12-28T19:18:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @cubejs-backend/prestodb-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/prestodb-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/prestodb-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/trino-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/trino-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/trino-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/athena-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/athena-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/athena-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/pinot-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/pinot-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/pinot-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/dremio-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/dremio-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/dremio-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/jdbc-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/jdbc-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/jdbc-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/shared | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/shared | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/shared | introduced 1.7.0, fixed 1.7.12 |  |

## Details

##### Impact

A specially crafted request may allow an authenticated user to perform SQL injection in Cube deployments using an affected database driver. Depending on the data source and configuration, this may bypass row-level security and disclose data the user is not authorized to access, including data belonging to other tenants. The reported impact is unauthorized data disclosure; data modification and availability impact have not been established for this finding.

Affected packages:

- `@cubejs-backend/prestodb-driver`
- `@cubejs-backend/trino-driver`
- `@cubejs-backend/athena-driver`
- `@cubejs-backend/pinot-driver`
- `@cubejs-backend/dremio-driver`
- `@cubejs-backend/jdbc-driver` (affected data source configurations)

Shared fix component: `@cubejs-backend/shared`.

##### Affected Versions

- `< 1.4.4`
- `>= 1.5.0, < 1.6.70`
- `>= 1.7.0, < 1.7.12`

These ranges apply to published versions of the affected driver packages, including releases predating Cube 1.x, and exclude patched maintenance releases. The issue applies to both the legacy planner and Tesseract.

##### Patches

Upgrade to a patched version:

- [1.7.12](https://github.com/cube-js/cube/blob/v1.7.12/CHANGELOG.md) or later in the 1.7.x release line
- [1.6.70](https://github.com/cube-js/cube/blob/v1.6.70/CHANGELOG.md) or later in the 1.6.x release line
- [1.4.4](https://github.com/cube-js/cube/blob/v1.4.4/CHANGELOG.md) or later in the 1.4.x release line

Update the affected drivers and their Cube backend dependencies together. These releases also include related updates for Hive and Spark SQL integrations through JDBC, and the QuestDB driver.

##### Workarounds

Until an upgrade is possible, restrict access to affected data sources to trusted users. Selecting Tesseract does not mitigate this issue.

##### Credits

The original Presto/Trino finding was reported by Winfunc Security Team (Winfunc) on July 17, 2026. The broader driver audit and fixes were developed by Dmitrii Patsura ([@ovr](https://github.com/ovr)).

## References

- WEB: <https://github.com/cube-js/cube/security/advisories/GHSA-hfjj-rfm5-6x53>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161194>
- WEB: <https://github.com/cube-js/cube/pull/11345>
- WEB: <https://github.com/cube-js/cube/commit/20931cafbb115bd37dc90b94dbd171f4d15ba7ab>
- WEB: <https://github.com/cube-js/cube/commit/2d9fc6ddbfc381ca8dfe6199e4595fa1b5208280>
- WEB: <https://github.com/cube-js/cube/commit/463e60284a5a4073eb7b7d2f11c4b315deaa2d94>
- PACKAGE: <https://github.com/cube-js/cube>
- WEB: <https://github.com/cube-js/cube/releases/tag/v1.4.4>
- WEB: <https://github.com/cube-js/cube/releases/tag/v1.6.70>
- WEB: <https://github.com/cube-js/cube/releases/tag/v1.7.12>
