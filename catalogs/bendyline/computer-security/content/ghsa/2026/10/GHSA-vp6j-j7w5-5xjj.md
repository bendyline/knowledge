---
id: "ghsa-vp6j-j7w5-5xjj"
title: "GHSA-vp6j-j7w5-5xjj: PyMongo: PYTHON-5986 Host injection in PyMongo connection string parsing via percent-encoded delimiters"
aliases:
  - "GHSA-vp6j-j7w5-5xjj"
  - "CVE-2026-96748"
order: 79738994
ghsa:
  id: "GHSA-vp6j-j7w5-5xjj"
  severity: "HIGH"
  published: "2026-10-05T23:47:07Z"
  modified: "2026-10-05T23:47:07Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pymongo"
  cwes:
    - "CWE-177"
---

# GHSA-vp6j-j7w5-5xjj: PyMongo: PYTHON-5986 Host injection in PyMongo connection string parsing via percent-encoded delimiters

| Field | Value |
| --- | --- |
| Advisory | GHSA-vp6j-j7w5-5xjj |
| Aliases | CVE-2026-96748 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:H/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:L/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-177](https://cwe.mitre.org/data/definitions/177.html) |
| Published | 2026-10-05T23:47:07Z |
| Modified | 2026-10-05T23:47:07Z |
| Reviewed by GitHub | 2026-10-05T23:47:07Z |
| Published by NVD | 2026-09-24T19:17:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pymongo | introduced 3.5.0, fixed 4.18.2 | \<= 4.18.1 |

## Details

##### Summary

PyMongo percent-decoded the entire host section of a connection string before splitting it into individual `host:port` entries. A percent-encoded `,` or `:` in a hostname therefore decoded into a real delimiter, injecting an additional attacker-chosen host and port into the client's seed list.

##### Impact

An application that interpolates untrusted input into a MongoDB connection string -- for example, a tenant name or hostname fragment taken from a request -- could be made to add an attacker-controlled server to the seed list. Because `%2C` and `%3A` survive most URL-safety checks and only become delimiters inside PyMongo's parser, input that looks like a single hostname to the application becomes two hosts to the driver. The client may then perform topology discovery and authentication against the attacker's host, exposing credentials, or route operations to it.

Unix domain socket paths, the only host identifiers that legitimately require percent-encoding, are not affected.

##### Patches

Fixed in PyMongo 4.18.2. Percent-decoding was moved into `split_hosts` and now applies only to Unix domain socket paths, identified by an unescaped `.sock` suffix before decoding, and only after splitting on `,`.

##### Workarounds

Do not interpolate untrusted input into the host portion of a connection string. If unavoidable, reject or percent-decode-and-validate the value before building the URI.

##### Details

The decoding was introduced in PyMongo 3.5.0 (PYTHON-1282), where `unquote_plus` was applied to the whole host section in `_validate_uri` and, later, `_parse_srv`, before the string was split on `,` and `:`.

## References

- WEB: <https://github.com/mongodb/mongo-python-driver/security/advisories/GHSA-vp6j-j7w5-5xjj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96748>
- WEB: <https://github.com/mongodb/mongo-python-driver/pull/3066>
- WEB: <https://github.com/mongodb/mongo-python-driver/commit/1e7a56db4649b14c4c9a6ac20aa4a8d0d1bb238a>
- WEB: <https://github.com/mongodb/mongo-python-driver/commit/640dd2383a1a2fb1a10e5222d50ebc0b22a61bd7>
- PACKAGE: <https://github.com/mongodb/mongo-python-driver>
- WEB: <https://github.com/mongodb/mongo-python-driver/blob/4.18.2/doc/changelog.rst>
- WEB: <https://github.com/mongodb/mongo-python-driver/releases/tag/4.18.2>
- WEB: <https://www.mongodb.com/community/forums/t/pymongo-4-18-2-released/343732>
