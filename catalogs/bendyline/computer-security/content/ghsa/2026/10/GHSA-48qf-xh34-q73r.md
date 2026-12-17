---
id: "ghsa-48qf-xh34-q73r"
title: "GHSA-48qf-xh34-q73r: MariaDB Connector/Node.js exposes uninitialized process memory through malformed GeoJSON parameters"
aliases:
  - "GHSA-48qf-xh34-q73r"
  - "CVE-2026-107383"
order: 79738991
ghsa:
  id: "GHSA-48qf-xh34-q73r"
  severity: "HIGH"
  published: "2026-10-08T19:42:11Z"
  modified: "2026-10-08T19:42:11Z"
  ecosystems:
    - "npm"
  packages:
    - "mariadb"
  cwes:
    - "CWE-200"
---

# GHSA-48qf-xh34-q73r: MariaDB Connector/Node.js exposes uninitialized process memory through malformed GeoJSON parameters

| Field | Value |
| --- | --- |
| Advisory | GHSA-48qf-xh34-q73r |
| Aliases | CVE-2026-107383 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Published | 2026-10-08T19:42:11Z |
| Modified | 2026-10-08T19:42:11Z |
| Reviewed by GitHub | 2026-10-08T19:42:11Z |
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
When encoding a GeoJSON Polygon or MultiPolygon parameter for the binary protocol, the connector sized its output buffer from the length property of each ring, then wrote each ring only if it was a real array. The two loops disagreed: any non-array ring carrying a numeric length (a string, or an object such as {"length": 4000}) still reserved 4 + 16 * length bytes, but wrote none of them. The buffer came from Buffer.allocUnsafe() and was returned in full regardless of how far the write position had advanced, so every reserved-but-unwritten byte was uninitialized Node.js heap.

The sibling LineString case handled this correctly, aborting with null on the first malformed point, so no reserved byte could escape unwritten.

The only gate on this path is value.type naming a GeoJSON type, so any object shaped like {"type": "Polygon", ...} reached the encoder.

##### Impact
An application that passes an attacker-influenced object as a parameter to execute() or batch() writes uninitialized process memory into the database, where it is readable by anyone who can read that row and persists into backups and replicas. Applications accepting GeoJSON for map or location features are the natural case, as the attacker controls coordinates directly.

The disclosed memory is not scoped to the requesting user: in a shared Node.js process the heap may hold other users' request and response bodies, session tokens and cookies, database credentials and TLS key material. The leak is silent — the insert succeeds and the column simply holds more bytes than it should.

No non-default connector option and no particular server configuration are required. query() is not affected: the text encoder builds geometry as strings rather than through Buffer.allocUnsafe().

##### Resolution
Both the Polygon and MultiPolygon encoders now reject a non-array ring before reserving space for it, so no byte of the allocation can be left uninitialized by the writing loop, matching the existing LineString behaviour.

##### 
Workarounds
Validate that GeoJSON coordinates are properly nested arrays of numbers before passing the object as a parameter, or use query(), until upgraded.

## References

- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/security/advisories/GHSA-48qf-xh34-q73r>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/2314c03b785db482599d2befd06f4992e5fc46b3>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/a4aa048b57dc47309b80e5cc25a4a8eedb32fd9f>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/b2ca628864b0fc2e3e94ea96910f6b693ad5bd30>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/commit/faa27d1b2b7753a54000f586d5148089b60d1284>
- PACKAGE: <https://github.com/mariadb-corporation/mariadb-connector-nodejs>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.2.5>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.3.4>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.4.7>
- WEB: <https://github.com/mariadb-corporation/mariadb-connector-nodejs/releases/tag/3.5.4>
- WEB: <https://jira.mariadb.org/browse/CONJS-367>
