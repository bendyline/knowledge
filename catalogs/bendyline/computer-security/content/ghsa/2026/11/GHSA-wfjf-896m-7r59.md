---
id: "ghsa-wfjf-896m-7r59"
title: "GHSA-wfjf-896m-7r59: Snowflake Connector for Python write_pandas SQL injection when identifier quoting is disabled"
aliases:
  - "GHSA-wfjf-896m-7r59"
  - "CVE-2026-123859"
order: 79738893
ghsa:
  id: "GHSA-wfjf-896m-7r59"
  severity: "HIGH"
  published: "2026-11-06T18:35:24Z"
  modified: "2026-12-21T19:15:50Z"
  ecosystems:
    - "PyPI"
  packages:
    - "snowflake-connector-python"
  cwes:
    - "CWE-89"
---

# GHSA-wfjf-896m-7r59: Snowflake Connector for Python write_pandas SQL injection when identifier quoting is disabled

| Field | Value |
| --- | --- |
| Advisory | GHSA-wfjf-896m-7r59 |
| Aliases | CVE-2026-123859 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-11-06T18:35:24Z |
| Modified | 2026-12-21T19:15:50Z |
| Reviewed by GitHub | 2026-12-21T19:15:49Z |
| Published by NVD | 2026-11-06T17:17:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | snowflake-connector-python | introduced 2.3.4, fixed 4.8.1 |  |
| PyPI | snowflake-connector-python | introduced 5.0.0b1, fixed 5.2.0 |  |

## Details

When identifier escaping is disabled through a non-default configuration, the write_pandas() data-loading functionality in the Snowflake Connector for Python and the Snowflake Connector for Python (Universal Core) did not escape DataFrame column names before including them in generated SQL, which could allow SQL injection. In both products, a crafted column name could have been used to chain additional SQL statements onto the generated statement, potentially allowing an attacker to read, modify, or delete other data accessible to the application's Snowflake role. Exploitation required an application to pass attacker-controlled column names into this functionality. The fix is available in Snowflake Connector for Python version 4.8.1 and Snowflake Connector for Python (Universal Core) version 5.2.0. Users must upgrade manually.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-123859>
- WEB: <https://github.com/snowflakedb/drivers/commit/b1367c9b30ebf81c322dc543ba21e76b6423d6bf>
- WEB: <https://github.com/snowflakedb/snowflake-connector-python/commit/364f3b7ace4ef0258168702c762312dec1f738d2>
- WEB: <https://docs.snowflake.com/en/release-notes/clients-drivers/python-connector-2026#version-481-oct-26-2026>
- WEB: <https://docs.snowflake.com/en/release-notes/clients-drivers/python-connector-2026#version-520-nov-4-2026>
- WEB: <https://github.com/snowflakedb/drivers/releases/tag/snowflake-connector-python/5.2.0>
- PACKAGE: <https://github.com/snowflakedb/snowflake-connector-python>
- WEB: <https://github.com/snowflakedb/snowflake-connector-python/releases/tag/v4.8.1>
- WEB: <https://www.snowflake.com/en/why-snowflake/snowflake-security-hub/security-bulletins/CVE-2026-123859>
