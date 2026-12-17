---
id: "ghsa-6q48-6c7w-9gw2"
title: "GHSA-6q48-6c7w-9gw2: certifi bundles emSign root CAs with compromised intermediate CA keys"
aliases:
  - "GHSA-6q48-6c7w-9gw2"
  - "CVE-2026-144304"
order: 79738979
ghsa:
  id: "GHSA-6q48-6c7w-9gw2"
  severity: "CRITICAL"
  published: "2026-10-20T19:35:05Z"
  modified: "2026-12-03T17:53:20Z"
  ecosystems:
    - "PyPI"
  packages:
    - "certifi"
  cwes:
    - "CWE-295"
---

# GHSA-6q48-6c7w-9gw2: certifi bundles emSign root CAs with compromised intermediate CA keys

| Field | Value |
| --- | --- |
| Advisory | GHSA-6q48-6c7w-9gw2 |
| Aliases | CVE-2026-144304 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-10-20T19:35:05Z |
| Modified | 2026-12-03T17:53:20Z |
| Reviewed by GitHub | 2026-10-20T19:35:05Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | certifi | introduced 2019.03.09, fixed 2026.10.18 |  |

## Details

Certifi versions before 2026.10.18 include the `emSign ECC Root CA - G3` root certificate in their bundled CA store. Eight eMudhra intermediate CA certificates that chain to this root have compromised private keys and the CA has revoked them. 

An attacker with one of the compromised keys can issue valid-looking certificates for any hostname. If the attacker is also on-path, they can intercept or modify TLS traffic from clients that trust the certifi bundle. Examples include `requests`, `urllib3` and `pip`, and the Python.org macOS installer.

Certifi 2026.10.18 removed all emSign roots from the bundle. Certifi 2026.10.19 restored the emSign roots that are not affected. Upgrade to 2026.10.19 or later, and rebuild container images that vendor certifi.

## References

- WEB: <https://github.com/certifi/python-certifi/security/advisories/GHSA-6q48-6c7w-9gw2>
- WEB: <https://discuss.python.org/t/information-for-python-users-regarding-emudhra-emsign-ca-certificate-security-incident/109576>
- WEB: <https://emudhra.we-have-a-problem.com>
- PACKAGE: <https://github.com/certifi/python-certifi>
