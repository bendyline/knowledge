---
id: "ghsa-v6pj-gxxw-phfw"
title: "GHSA-v6pj-gxxw-phfw: MariaDB Connector/Node.js: SQL injection through object keys in SET expansion (permitSetMultiParamEntries)"
aliases:
  - "GHSA-v6pj-gxxw-phfw"
  - "CVE-2026-107384"
order: 79738991
ghsa:
  id: "GHSA-v6pj-gxxw-phfw"
  severity: "HIGH"
  published: "2026-10-08T19:42:23Z"
  modified: "2026-10-08T19:42:23Z"
  ecosystems:
    - "npm"
  packages:
    - "mariadb"
  cwes:
    - "CWE-89"
---

# GHSA-v6pj-gxxw-phfw: MariaDB Connector/Node.js: SQL injection through object keys in SET expansion (permitSetMultiParamEntries)

| Field | Value |
| --- | --- |
| Advisory | GHSA-v6pj-gxxw-phfw |
| Aliases | CVE-2026-107384 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-10-08T19:42:23Z |
| Modified | 2026-10-08T19:42:23Z |
| Reviewed by GitHub | 2026-10-08T19:42:23Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mariadb | introduced 3.2.0, fixed 3.2.5 |  |
| npm | mariadb | introduced 3.3.0, fixed 3.3.4 |  |
| npm | mariadb | introduced 3.4.0, fixed 3.4.7 |  |
| npm | mariadb | introduced 3.5.0-rc.0, fixed 3.5.4 |  |

## Details

##### Description
With the non-default permitSetMultiParamEntries option enabled, an object passed as a query parameter is expanded into a SET clause, each key becoming a column name. The three code paths implementing that expansion built the backtick-quoted identifier by hand and wrote the key out unescaped, while only the value was escaped.

A key containing a backtick therefore closed the identifier, and the remainder of the key was parsed as SQL. The connector's own identifier escaper (escapeId, which correctly doubles backticks) existed but was not called from any of the three sites. This is an incomplete fix of GitHub issue #252, which corrected escapeId itself in 2023 but left these hand-built call sites unchanged.

##### Impact

An application that enables permitSetMultiParamEntries and passes an object with attacker-influenced keys into a statement such as conn.query('UPDATE users SET ? WHERE id = ?', [body, id]) allows the caller to write columns the application never intended to expose — a role, balance or password column — and to append arbitrary SQL to the statement, since the injected text is not confined to an assignment.

Exposure requires the option to be enabled: it is off by default, and with it off the object is serialised and escaped as a single string literal, so the key never reaches the SQL grammar. Passing a request body into this API is, however, the ordinary reason to enable the option. An application that enables it is asking for keys to become column names, not for keys to become arbitrary SQL.

##### Resolution
All three expansion sites now route the key through the identifier escaper, doubling backticks before writing the column name. The feature is unchanged for legitimate keys, including reserved words.

##### Workarounds
Disable permitSetMultiParamEntries (the default), or validate object keys against an allow-list of column names before passing them to query(), until upgraded.

##### Credit
Reported by fg0x0.

## References

- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/security/advisories/GHSA-v6pj-gxxw-phfw>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/144b8f4ef29539a9fb4b75d972b9dcdac4088b4e>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/6743b2f4a89b074268b44c650170767f35e1fb5d>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/8eb450972ff0f3826d7d45c071a42240798bc826>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/b9b04ec82a60b2caf2b0c038259ca9aff5d7014a>
- WEB: <https://hackerone.com/reports/3889198>
- PACKAGE: <https://github.com/mariadb-corporation/mariadb-connector-nodejs>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.2.5>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.3.4>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.4.7>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.5.4>
- WEB: <https://jira.mariadb.org/browse/CONJS-369>
