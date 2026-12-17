---
id: "ghsa-v4x9-3549-crwv"
title: "GHSA-v4x9-3549-crwv: PyMongo: PYTHON-5996 Heap out-of-bounds write via signed size overflow in BSON document encoding"
aliases:
  - "GHSA-v4x9-3549-crwv"
  - "CVE-2026-96749"
order: 79738994
ghsa:
  id: "GHSA-v4x9-3549-crwv"
  severity: "HIGH"
  published: "2026-10-05T23:47:10Z"
  modified: "2026-10-05T23:47:11Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pymongo"
  cwes:
    - "CWE-190"
---

# GHSA-v4x9-3549-crwv: PyMongo: PYTHON-5996 Heap out-of-bounds write via signed size overflow in BSON document encoding

| Field | Value |
| --- | --- |
| Advisory | GHSA-v4x9-3549-crwv |
| Aliases | CVE-2026-96749 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-190](https://cwe.mitre.org/data/definitions/190.html) |
| Published | 2026-10-05T23:47:10Z |
| Modified | 2026-10-05T23:47:11Z |
| Reviewed by GitHub | 2026-10-05T23:47:10Z |
| Published by NVD | 2026-09-24T19:17:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pymongo | introduced 0, fixed 4.18.2 |  |

## Details

An integer overflow in the BSON document encoding component of the MongoDB Python Driver's bundled native extension may occur when a single document is built from an unusually large amount of caller-supplied data. Size arithmetic is performed in a signed 32-bit type, and the guard meant to catch the overflow is written in a form whose behavior is not defined by the C language standard. A party with no privileges who can place a very large value into data that an application encodes may, depending on how the native extension was built, cause a write outside the bounds of an allocated buffer inside the application's own process.

## References

- WEB: <https://github.com/mongodb/mongo-python-driver/security/advisories/GHSA-v4x9-3549-crwv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96749>
- WEB: <https://github.com/mongodb/mongo-python-driver/pull/3066>
- WEB: <https://github.com/mongodb/mongo-python-driver/commit/640dd2383a1a2fb1a10e5222d50ebc0b22a61bd7>
- WEB: <https://github.com/mongodb/mongo-python-driver/commit/6ab44be0e97c9d1d5a23725c4978fb25f3249485>
- PACKAGE: <https://github.com/mongodb/mongo-python-driver>
- WEB: <https://github.com/mongodb/mongo-python-driver/blob/4.18.2/doc/changelog.rst>
- WEB: <https://github.com/mongodb/mongo-python-driver/releases/tag/4.18.2>
- WEB: <https://www.mongodb.com/community/forums/t/pymongo-4-18-2-released/343732>
