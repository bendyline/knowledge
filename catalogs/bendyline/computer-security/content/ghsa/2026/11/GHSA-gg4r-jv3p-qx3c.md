---
id: "ghsa-gg4r-jv3p-qx3c"
title: "GHSA-gg4r-jv3p-qx3c: Mongoose: Connection-level sanitizeFilter not applied"
aliases:
  - "GHSA-gg4r-jv3p-qx3c"
  - "CVE-2026-125119"
order: 79738889
ghsa:
  id: "GHSA-gg4r-jv3p-qx3c"
  severity: "HIGH"
  published: "2026-11-10T19:56:12Z"
  modified: "2026-11-10T19:56:12Z"
  ecosystems:
    - "npm"
  packages:
    - "mongoose"
  cwes:
    - "CWE-943"
---

# GHSA-gg4r-jv3p-qx3c: Mongoose: Connection-level sanitizeFilter not applied

| Field | Value |
| --- | --- |
| Advisory | GHSA-gg4r-jv3p-qx3c |
| Aliases | CVE-2026-125119 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-943](https://cwe.mitre.org/data/definitions/943.html) |
| Published | 2026-11-10T19:56:12Z |
| Modified | 2026-11-10T19:56:12Z |
| Reviewed by GitHub | 2026-11-10T19:56:12Z |
| Published by NVD | 2026-11-09T23:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mongoose | introduced 6.0.0, fixed 6.13.12 |  |
| npm | mongoose | introduced 7.0.0, fixed 7.8.13 |  |
| npm | mongoose | introduced 8.0.0, fixed 8.24.7 |  |
| npm | mongoose | introduced 9.0.0, fixed 9.11.4 |  |

## Details

##### Summary

sanitizeFilter exists to stop query selector injection: it wraps operator objects such as `{ $ne: null }` in filter values in `$eq`, so they are matched literally. Set on a connection with `mongoose.connect()` or `createConnection(uri, { sanitizeFilter: true })`, the connection reports it as enabled but queries never apply it. An application that relies on the connection-level option and passes an attacker-controlled object into a filter therefore remains open to selector injection, and a password value of `{ $ne: null }` returns the account record without the password.

##### Details

`NativeConnection#createClient()` at `lib/drivers/node-mongodb-native/connection.js:270-272` moves `options.sanitizeFilter` into `Connection.config` and deletes the original option. `Query#_castConditions()` at `lib/query.js:2413-2423` checks `Connection.options`, the global `options`, and the per-query options, but never `Connection.config`. The defense therefore does not run even though `Connection#get('sanitizeFilter')` returns true. This storage was introduced in Mongoose 6.0.0 and the same mismatch is present in 9.11.2.

##### Proof of concept

```javascript
import mongoose from 'mongoose'

const conn = await mongoose.createConnection('<MONGODB_URI>', { sanitizeFilter: true }).asPromise()
const User = conn.model('User', new mongoose.Schema({
  username: String,
  password: String,
  marker: String
}))

await User.create({
  username: 'victim',
  password: 'correct-password',
  marker: 'PROTECTED_RECORD'
})

const filter = { username: 'victim', password: { $ne: null } }
console.log(conn.get('sanitizeFilter'))
console.log((await User.findOne(filter).lean()).marker)
```

A control query with a literal wrong password returned no document in the same run, confirming the filter is otherwise enforced.

##### Impact

Connection-level `sanitizeFilter` option is not respected. Any user that relies on connection-level config and `sanitizeFilter` to defend against query selector injection is affected. Users that set `sanitizeFilter` globally using `mongoose.set('sanitizeFilter')` or on specific queries using `Model.find().sanitizeFilter()` are not affected.

## References

- WEB: <https://github.com/Automattic/mongoose/security/advisories/GHSA-gg4r-jv3p-qx3c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-125119>
- WEB: <https://github.com/Automattic/mongoose/commit/4bb659478be2f30655a7bdd78bc251bdf111cd29>
- WEB: <https://github.com/Automattic/mongoose/commit/4f4f9a79f860786a54133bee2c9af967ec691491>
- WEB: <https://github.com/Automattic/mongoose/commit/83eda6af1489e9ef60bb8eee8cf9ee005771b9d5>
- WEB: <https://github.com/Automattic/mongoose/commit/b8970c25998c23fbccd17f76c0398b902ff4911d>
- PACKAGE: <https://github.com/Automattic/mongoose>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/6.13.12>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/7.8.13>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/8.24.7>
- WEB: <https://github.com/Automattic/mongoose/releases/tag/9.11.4>
