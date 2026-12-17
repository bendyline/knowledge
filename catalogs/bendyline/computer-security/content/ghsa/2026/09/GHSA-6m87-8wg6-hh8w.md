---
id: "ghsa-6m87-8wg6-hh8w"
title: "GHSA-6m87-8wg6-hh8w: Duplicate Advisory: Authlib: empty signatures validation in JWS JSON deserialization"
aliases:
  - "GHSA-6m87-8wg6-hh8w"
order: 79739071
ghsa:
  id: "GHSA-6m87-8wg6-hh8w"
  severity: "CRITICAL"
  published: "2026-09-28T21:31:18Z"
  modified: "2026-10-27T14:50:09Z"
  withdrawn: "2026-10-27T14:50:09Z"
  ecosystems:
    - "PyPI"
  packages:
    - "authlib"
  cwes:
    - "CWE-20"
---

# GHSA-6m87-8wg6-hh8w: Duplicate Advisory: Authlib: empty signatures validation in JWS JSON deserialization

> This advisory was withdrawn on 2026-10-27T14:50:09Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-6m87-8wg6-hh8w |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html) |
| Published | 2026-09-28T21:31:18Z |
| Modified | 2026-10-27T14:50:09Z |
| Withdrawn | 2026-10-27T14:50:09Z |
| Reviewed by GitHub | 2026-10-27T14:50:09Z |
| Published by NVD | 2026-09-28T20:17:11Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | authlib | introduced 0 | \< 1.9.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-6v38-4h7w-rj9h. This link is maintained to preserve external references.

#### Original Description
Authlib (v1.7.2 and below) contains a signature verification bypass vulnerability. The JsonWebSignature.deserialize_json() method accepts a JSON Serialization JWS object and returns the payload as successfully verified without checking for a signature and without requiring a cryptographic key.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-96760>
- WEB: <https://github.com/authlib/authlib>
- WEB: <https://kb.cert.org/vuls/id/762428>
- WEB: <https://www.kb.cert.org/vuls/id/762428>

## Additional data

- **aliases**: (none)
