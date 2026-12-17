---
id: "ghsa-r3rv-jm3r-62q2"
title: "GHSA-r3rv-jm3r-62q2: MariaDB Connector/Node.js: SQL injection in the text protocol when the session uses NO_BACKSLASH_ESCAPES"
aliases:
  - "GHSA-r3rv-jm3r-62q2"
  - "CVE-2026-107385"
order: 79738991
ghsa:
  id: "GHSA-r3rv-jm3r-62q2"
  severity: "HIGH"
  published: "2026-10-08T19:42:28Z"
  modified: "2026-10-08T19:42:29Z"
  ecosystems:
    - "npm"
  packages:
    - "mariadb"
  cwes:
    - "CWE-89"
---

# GHSA-r3rv-jm3r-62q2: MariaDB Connector/Node.js: SQL injection in the text protocol when the session uses NO_BACKSLASH_ESCAPES

| Field | Value |
| --- | --- |
| Advisory | GHSA-r3rv-jm3r-62q2 |
| Aliases | CVE-2026-107385 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:H/A:H` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-10-08T19:42:28Z |
| Modified | 2026-10-08T19:42:29Z |
| Reviewed by GitHub | 2026-10-08T19:42:28Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mariadb | introduced 0, fixed 3.2.5 |  |
| npm | mariadb | introduced 3.3.0, fixed 3.3.4 |  |
| npm | mariadb | introduced 3.4.0, fixed 3.4.7 |  |
| npm | mariadb | introduced 3.5.0-rc.0, fixed 3.5.4 |  |

## Details

##### Description
When escaping string and binary parameters for the text protocol, the connector always escaped the quote character with a backslash, without ever consulting the session's NO_BACKSLASH_ESCAPES SQL mode. The server status flag was declared (STATUS_NO_BACKSLASH_ESCAPES) but never read.

Under a server or session running with NO_BACKSLASH_ESCAPES, the backslash is an ordinary character and the quote must be escaped by doubling it. The escaped value produced by the connector therefore closed the string literal, and a value passed through a placeholder was interpreted as SQL.

All text-protocol escaping entry points were affected, including Connection.escape().

##### Impact
An attacker able to influence any value the application passes as a query parameter could execute arbitrary SQL with the privileges of the application's database user: read, modify or delete any data reachable by that connection.

Exposure requires a deployment where NO_BACKSLASH_ESCAPES is enabled — server-wide, through the connector's sessionVariables / initSql options, or by an application-issued SET sql_mode. It is not implied by the ANSI, ORACLE or TRADITIONAL compound modes on MariaDB 11.4, so it has to be set deliberately. Where it is enabled, no unusual application code is needed: the standard placeholder API is the injection point.

execute() and batch() are not affected: the binary prepared-statement and bulk protocols send parameter values out of band.

##### Resolution
The escaping routines now branch on the session status flag, doubling the quote and leaving the backslash untouched when NO_BACKSLASH_ESCAPES is set

##### Workarounds
Use execute() or batch(), or do not enable NO_BACKSLASH_ESCAPES, until upgraded.

##### Credit
Reported by fg0x0.

## References

- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/security/advisories/GHSA-r3rv-jm3r-62q2>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/6995c8cf8e51b2ad055de63dcaa4094eebbef5ce>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/7670d90949307e735c0ae148d80b3776478a599d>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/95886df9fa0cca991e2be339caa6c3979be61553>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/e5a9d732d9574177749488336319b73074072779>
- WEB: <https://hackerone.com/reports/3889197>
- PACKAGE: <https://github.com/mariadb-corporation/mariadb-connector-nodejs>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.2.5>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.3.4>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.4.7>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.5.4>
- WEB: <https://jira.mariadb.org/browse/CONJS-368>
