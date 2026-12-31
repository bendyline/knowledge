---
id: "ghsa-q57w-g8rw-8595"
title: "GHSA-q57w-g8rw-8595: Snowflake drivers: Workload identity attestation generated before login host validation"
aliases:
  - "GHSA-q57w-g8rw-8595"
  - "CVE-2026-86600"
order: 79738777
ghsa:
  id: "GHSA-q57w-g8rw-8595"
  severity: "HIGH"
  published: "2026-12-22T19:45:53Z"
  modified: "2026-12-22T19:45:55Z"
  ecosystems:
    - "npm"
    - "PyPI"
    - "Maven"
    - "Go"
    - "NuGet"
  packages:
    - "snowflake-sdk"
    - "snowflake-connector-python"
    - "net.snowflake:snowflake-jdbc"
    - "net.snowflake:snowflake-jdbc-thin"
    - "net.snowflake:snowflake-jdbc-fips"
    - "github.com/snowflakedb/gosnowflake"
    - "Snowflake.Data"
    - "github.com/snowflakedb/gosnowflake/v2"
  cwes:
    - "CWE-441"
    - "CWE-522"
---

# GHSA-q57w-g8rw-8595: Snowflake drivers: Workload identity attestation generated before login host validation

| Field | Value |
| --- | --- |
| Advisory | GHSA-q57w-g8rw-8595 |
| Aliases | CVE-2026-86600 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-441](https://cwe.mitre.org/data/definitions/441.html), [CWE-522](https://cwe.mitre.org/data/definitions/522.html) |
| Published | 2026-12-22T19:45:53Z |
| Modified | 2026-12-22T19:45:55Z |
| Reviewed by GitHub | 2026-12-22T19:45:53Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | snowflake-sdk | introduced 2.1.1, fixed 3.3.0 |  |
| PyPI | snowflake-connector-python | introduced 3.14.1, fixed 4.7.3 |  |
| Maven | `net.snowflake:snowflake-jdbc` | introduced 3.24.0, fixed 4.3.4 |  |
| Maven | `net.snowflake:snowflake-jdbc-thin` | introduced 3.24.0, fixed 4.3.4 |  |
| Maven | `net.snowflake:snowflake-jdbc-fips` | introduced 3.24.0, fixed 4.3.4 |  |
| Go | github.com/snowflakedb/gosnowflake | introduced 1.15.0, last_affected 1.19.1 |  |
| NuGet | Snowflake.Data | introduced 4.7.0, fixed 6.1.0 |  |
| Go | github.com/snowflakedb/gosnowflake/v2 | introduced 0, fixed 2.2.0 |  |

## Details

In affected Snowflake drivers, WORKLOAD_IDENTITY authentication requests a cloud workload-identity token and attaches it to the login request without verifying that the configured host is a Snowflake endpoint. An attacker who can modify the connection configuration can cause the driver to mint a fresh attestation and send it to a host they control. The captured token can be replayed to Snowflake for its remaining lifetime in accounts where that workload identity is already registered. On Azure, the token audience is also taken from connection configuration. Combined with an attacker-controlled host, the driver can request a Managed Identity access token scoped to a non-Snowflake Azure resource and deliver it to the attacker. That path is the only case in which impact extends beyond Snowflake; it is bounded by the token lifetime and the managed identity’s permissions. Successful exploitation requires WORKLOAD_IDENTITY authentication on a workload that already has an ambient cloud identity. Patched driver versions restrict this authenticator to recognized Snowflake hosts. Users must manually upgrade.

## References

- WEB: <https://github.com/snowflakedb/snowflake-connector-nodejs/security/advisories/GHSA-q57w-g8rw-8595>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-86600>
- WEB: <https://github.com/snowflakedb/snowflake-connector-nodejs/pull/1472>
- WEB: <https://github.com/snowflakedb/snowflake-connector-nodejs/commit/070d9fec38a4b08ece05a9b247e411a0c601d2a6>
- WEB: <https://docs.snowflake.com/en/release-notes/clients-drivers/dotnet-2026#version-610-september-3-2026>
- WEB: <https://docs.snowflake.com/en/release-notes/clients-drivers/golang-2026#version-220-sep-03-2026>
- WEB: <https://docs.snowflake.com/en/release-notes/clients-drivers/jdbc-2026#version-434-sep-03-2026>
- WEB: <https://docs.snowflake.com/en/release-notes/clients-drivers/nodejs-2026#version-330-september-3-2026>
- WEB: <https://github.com/snowflakedb/gosnowflake/releases/tag/v2.2.0>
- WEB: <https://github.com/snowflakedb/pdo_snowflake/releases/tag/v4.2.0>
- PACKAGE: <https://github.com/snowflakedb/snowflake-connector-nodejs>
- WEB: <https://github.com/snowflakedb/snowflake-connector-nodejs/releases/tag/v3.3.0>
- WEB: <https://github.com/snowflakedb/snowflake-connector-python/releases/tag/v4.7.3>
