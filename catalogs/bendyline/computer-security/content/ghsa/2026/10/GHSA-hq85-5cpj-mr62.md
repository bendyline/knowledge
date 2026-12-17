---
id: "ghsa-hq85-5cpj-mr62"
title: "GHSA-hq85-5cpj-mr62: uv's bundled CA store trusts an emSign root whose intermediate CA keys are compromised"
aliases:
  - "GHSA-hq85-5cpj-mr62"
order: 79738979
ghsa:
  id: "GHSA-hq85-5cpj-mr62"
  severity: "CRITICAL"
  published: "2026-10-20T19:37:52Z"
  modified: "2026-10-20T19:37:53Z"
  ecosystems:
    - "PyPI"
  packages:
    - "uv"
  cwes:
    - "CWE-295"
---

# GHSA-hq85-5cpj-mr62: uv's bundled CA store trusts an emSign root whose intermediate CA keys are compromised

| Field | Value |
| --- | --- |
| Advisory | GHSA-hq85-5cpj-mr62 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-10-20T19:37:52Z |
| Modified | 2026-10-20T19:37:53Z |
| Reviewed by GitHub | 2026-10-20T19:37:52Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | uv | introduced 0, fixed 0.13.4 |  |

## Details

By default, uv verifies TLS connections against a vendored copy of the `webpki-root-certs` bundle. Versions before 0.13.4 include the `emSign ECC Root CA - G3` root. Eight eMudhra intermediate CA certificates that chain to that root have compromised private keys, and the CA has revoked them.

An attacker with one of the compromised keys can issue certificates that uv accepts for any hostname, and can be used to issue certificates to enable MITM attacks.

uv 0.13.4 removes the root from its vendored bundle, following `webpki-root-certs` 1.0.10. Upgrade to 0.13.4 or later.

## References

- WEB: <https://github.com/astral-sh/uv/security/advisories/GHSA-hq85-5cpj-mr62>
- WEB: <https://github.com/certifi/python-certifi/security/advisories/GHSA-6q48-6c7w-9gw2>
- WEB: <https://emudhra.we-have-a-problem.com>
- PACKAGE: <https://github.com/astral-sh/uv>
- WEB: <https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/0R3XLJL6FuE/m/0XofdebrAAAJ>

## Additional data

- **aliases**: (none)
