---
id: "ghsa-77w5-j825-v4qm"
title: "GHSA-77w5-j825-v4qm: MongoDB Node.js driver timeout can expose other users’ database replies"
aliases:
  - "GHSA-77w5-j825-v4qm"
  - "CVE-2026-119179"
order: 79738791
ghsa:
  id: "GHSA-77w5-j825-v4qm"
  severity: "HIGH"
  published: "2026-12-08T23:19:11Z"
  modified: "2026-12-08T23:19:12Z"
  ecosystems:
    - "npm"
  packages:
    - "mongodb"
  cwes:
    - "CWE-226"
---

# GHSA-77w5-j825-v4qm: MongoDB Node.js driver timeout can expose other users’ database replies

| Field | Value |
| --- | --- |
| Advisory | GHSA-77w5-j825-v4qm |
| Aliases | CVE-2026-119179 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:L/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-226](https://cwe.mitre.org/data/definitions/226.html) |
| Published | 2026-12-08T23:19:11Z |
| Modified | 2026-12-08T23:19:12Z |
| Reviewed by GitHub | 2026-12-08T23:19:11Z |
| Published by NVD | 2026-11-03T14:17:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mongodb | introduced 6.11.0, fixed 6.22.0 |  |
| npm | mongodb | introduced 7.0.0, fixed 7.8.0 |  |

## Details

##### Impact

Applications that set `timeoutMS` (the experimental Client-Side Operation Timeout feature) are affected. If a write uses almost all of its `timeoutMS` budget on a slow link to the database, the driver throws `MongoOperationTimeoutError` after the command was already sent, but in versions >= 6.11.0 through < 6.22.0 and >= 7.0.0 through < 7.8.0 it did not close the connection. The connection returned to the pool with the server's reply unread, so later operations on it received the previous operation's reply, with no error. In a multi-user application this can expose one user's data to another.

Applications that never set `timeoutMS` are **not** affected.

##### Workarounds
Do not pass `timeoutMS` anywhere (client options, connection string, `Db`, `Collection`, etc.).

The only other mitigation is upgrading to v7.8.0 (for users on 7.x) or v6.22.0 (for users on 6.x), where `timeoutMS` is deprecated and has no effect.

##### Proof of Concept
1. Create a client with `timeoutMS` set and `maxPoolSize: 1`.
2. Add latency between the application and the database so the driver measures a round-trip time above 0.
3. Run a write that uses nearly all of the `timeoutMS` budget. It fails with `MongoOperationTimeoutError: Server roundtrip time is greater than the time remaining`.
4. Run another operation. On an affected version it receives the reply to the earlier write.
5. On v7.8.0 `timeoutMS` is ignored, so each operation receives its own reply.

## References

- WEB: <https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-77w5-j825-v4qm>
- WEB: <https://github.com/mongodb/node-mongodb-native/pull/5085>
- WEB: <https://github.com/mongodb/node-mongodb-native/pull/5091>
- WEB: <https://github.com/mongodb/node-mongodb-native/commit/389fb72694bf8407b41ee153a3a9f3554d7e0e0b>
- WEB: <https://github.com/mongodb/node-mongodb-native/commit/8345fe18cc7a22028e662c590ce49b1c48ded9bc>
- PACKAGE: <https://github.com/mongodb/node-mongodb-native>
- WEB: <https://github.com/mongodb/node-mongodb-native/releases/tag/v6.22.0>
- WEB: <https://github.com/mongodb/node-mongodb-native/releases/tag/v7.8.0>
- WEB: <https://jira.mongodb.org/browse/NODE-7929>
- WEB: <https://jira.mongodb.org/browse/NODE-7958>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-119179>
