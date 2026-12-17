---
id: "ghsa-98qm-wvgf-w4cf"
title: "GHSA-98qm-wvgf-w4cf: MongoDB Python Driver: Out-of-bounds read in BSON decoding via a malformed Regex element"
aliases:
  - "GHSA-98qm-wvgf-w4cf"
  - "CVE-2026-106435"
order: 79738972
ghsa:
  id: "GHSA-98qm-wvgf-w4cf"
  severity: "HIGH"
  published: "2026-10-27T15:36:35Z"
  modified: "2026-10-27T15:36:36Z"
  ecosystems:
    - "PyPI"
  packages:
    - "pymongo"
  cwes:
    - "CWE-125"
---

# GHSA-98qm-wvgf-w4cf: MongoDB Python Driver: Out-of-bounds read in BSON decoding via a malformed Regex element

| Field | Value |
| --- | --- |
| Advisory | GHSA-98qm-wvgf-w4cf |
| Aliases | CVE-2026-106435 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-125](https://cwe.mitre.org/data/definitions/125.html) |
| Published | 2026-10-27T15:36:35Z |
| Modified | 2026-10-27T15:36:36Z |
| Reviewed by GitHub | 2026-10-27T15:36:35Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | pymongo | introduced 3.9.0, fixed 4.18.3 | \<= 4.18.2 |

## Details

##### Impact
The C extension's BSON decoder scans a Regex element's pattern and flags strings with strlen before checking the document's remaining length, so a crafted truncated Regex element can read past the end of the caller's buffer. bson.decode and bson.decode_all accept mmap and array buffers, which carry no NUL sentinel; the read can cross into unmapped memory and kill the process with an uncatchable SIGSEGV. Any application decoding untrusted BSON from such buffers is affected — impact is availability only, since the out-of-bounds bytes are never returned as content. NUL-terminated buffers (bytes, bytearray) raise `InvalidBSON` at worst; the driver's own transport and pure-Python installs are not affected. All releases through 4.18.2 are affected when the C extension is loaded.

##### Patches
Fixed in PyMongo 4.18.3. Malformed Regex elements now raise InvalidBSON on every accepted buffer type; valid documents decode unchanged.

#####  Workarounds
Decode untrusted BSON only from NUL-terminated buffers — bytes or bytearray — and copy mmap input first, e.g. bytes(mm[\:size]).

## References

- WEB: <https://github.com/mongodb/mongo-python-driver/security/advisories/GHSA-98qm-wvgf-w4cf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106435>
- WEB: <https://github.com/mongodb/mongo-python-driver/pull/3109>
- WEB: <https://github.com/mongodb/mongo-python-driver/commit/bb8d4e195275e75bd94ebeffb53cc747d357fcf4>
- PACKAGE: <https://github.com/mongodb/mongo-python-driver>
- WEB: <https://github.com/mongodb/mongo-python-driver/releases/tag/4.18.3>
- WEB: <https://jira.mongodb.org/browse/PYTHON-6110>
