---
id: "ghsa-q3h3-j3ww-q67p"
title: "GHSA-q3h3-j3ww-q67p: Cube: SQL Injection in the Pinot, Dremio and JDBC drivers via a specially crafted request"
aliases:
  - "GHSA-q3h3-j3ww-q67p"
  - "CVE-2026-161198"
order: 79738769
ghsa:
  id: "GHSA-q3h3-j3ww-q67p"
  severity: "HIGH"
  published: "2026-12-30T00:21:02Z"
  modified: "2026-12-30T00:21:05Z"
  ecosystems:
    - "npm"
  packages:
    - "@cubejs-backend/pinot-driver"
    - "@cubejs-backend/dremio-driver"
    - "@cubejs-backend/jdbc-driver"
  cwes:
    - "CWE-89"
---

# GHSA-q3h3-j3ww-q67p: Cube: SQL Injection in the Pinot, Dremio and JDBC drivers via a specially crafted request

| Field | Value |
| --- | --- |
| Advisory | GHSA-q3h3-j3ww-q67p |
| Aliases | CVE-2026-161198 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-12-30T00:21:02Z |
| Modified | 2026-12-30T00:21:05Z |
| Reviewed by GitHub | 2026-12-30T00:21:02Z |
| Published by NVD | 2026-12-28T19:18:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @cubejs-backend/pinot-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/pinot-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/pinot-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/dremio-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/dremio-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/dremio-driver | introduced 1.7.0, fixed 1.7.12 |  |
| npm | @cubejs-backend/jdbc-driver | introduced 0, fixed 1.4.4 |  |
| npm | @cubejs-backend/jdbc-driver | introduced 1.5.0, fixed 1.6.70 |  |
| npm | @cubejs-backend/jdbc-driver | introduced 1.7.0, fixed 1.7.12 |  |

## Details

##### Impact

A specially crafted request may allow an authenticated user to perform SQL injection in Cube deployments that use Apache Pinot or Dremio as a data source, or that connect to Amazon Athena through the JDBC driver. Depending on the data source and configuration, this may bypass row-level security and disclose data the user is not authorized to access, including data belonging to other tenants. The established impact is unauthorized data disclosure; data modification and availability impact have not been established for this finding.

##### Affected Versions

- `< 1.4.4`
- `>= 1.5.0, < 1.6.70`
- `>= 1.7.0, < 1.7.12`

These ranges include early Cube releases and exclude patched maintenance releases. The issue applies to both the legacy planner and Tesseract.

##### Patches

Upgrade to a patched version:

- [1.7.12](https://github.com/cube-js/cube/blob/v1.7.12/CHANGELOG.md) or later in the 1.7.x release line
- [1.6.70](https://github.com/cube-js/cube/blob/v1.6.70/CHANGELOG.md) or later in the 1.6.x release line
- [1.4.4](https://github.com/cube-js/cube/blob/v1.4.4/CHANGELOG.md) or later in the 1.4.x release line

Update the affected drivers and their Cube backend dependencies together. These releases also include related updates for Hive and Spark SQL integrations through JDBC, and the ksqlDB and QuestDB drivers.

##### Workarounds

Until an upgrade is possible, restrict access to affected data sources to trusted users. Selecting Tesseract does not mitigate this issue.

##### Credits

Found during an internal audit of the database drivers.

## References

- WEB: <https://github.com/cube-js/cube/security/advisories/GHSA-q3h3-j3ww-q67p>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161198>
- WEB: <https://github.com/cube-js/cube/pull/11374>
- WEB: <https://github.com/cube-js/cube/commit/a7437904411cbf268a30bc985c6d5b3b8bbe0e2c>
- WEB: <https://github.com/cube-js/cube/commit/e31ccf0e040bf6df0a0898797552302352b0aa99>
- WEB: <https://github.com/cube-js/cube/commit/e77c44471a720d31b29c7741a8a6040ec5836739>
- PACKAGE: <https://github.com/cube-js/cube>
- WEB: <https://github.com/cube-js/cube/releases/tag/v1.4.4>
- WEB: <https://github.com/cube-js/cube/releases/tag/v1.6.70>
- WEB: <https://github.com/cube-js/cube/releases/tag/v1.7.12>
