---
id: "ghsa-9qhm-wq3j-j774"
title: "GHSA-9qhm-wq3j-j774: Forge: Host name check of forge.http ignores the names in subjectAltName"
aliases:
  - "GHSA-9qhm-wq3j-j774"
  - "CVE-2026-159117"
order: 79738771
ghsa:
  id: "GHSA-9qhm-wq3j-j774"
  severity: "HIGH"
  published: "2026-12-28T21:48:26Z"
  modified: "2026-12-28T21:48:27Z"
  ecosystems:
    - "npm"
  packages:
    - "node-forge"
  cwes:
    - "CWE-297"
---

# GHSA-9qhm-wq3j-j774: Forge: Host name check of forge.http ignores the names in subjectAltName

| Field | Value |
| --- | --- |
| Advisory | GHSA-9qhm-wq3j-j774 |
| Aliases | CVE-2026-159117 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-297](https://cwe.mitre.org/data/definitions/297.html) |
| Published | 2026-12-28T21:48:26Z |
| Modified | 2026-12-28T21:48:27Z |
| Reviewed by GitHub | 2026-12-28T21:48:26Z |
| Published by NVD | 2026-12-28T17:24:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | node-forge | introduced 1.4.3, fixed 1.5.0 |  |

## Details

##### Summary
The default certificate check of `forge.http` compared the host of a URL only with the subject's common name (CN), and ignored subjectAltName. A CA with name constraints could issue a certificate that was accepted for a host outside of its constraints. Fixed in node-forge 1.5.0.

##### Details
Name constraints apply to the CN only if a certificate has no DNS names in subjectAltName. `pki.verifyCertificateChain()` follows this rule, like OpenSSL. The default `verify` callback of `forge.http.createClient()`, which `forge.xhr` uses too, didn't. A certificate with the CN `victim.example` and the DNS name `x.attacker.example`, issued by a CA that is constrained to `x.attacker.example`, was valid and accepted for `https://victim.example`.

The `forge.tls` client example in the README had the same check. Applications that copied it are affected in the same way.

With the fix, the host is compared with the DNS names in subjectAltName, with support for wildcards, and with the CN only if there are none. IP addresses must be in subjectAltName.

##### Patches
Fixed in node-forge 1.5.0.

##### Workarounds
Pass a `verify` callback that checks subjectAltName to `forge.http.createClient()`, `forge.xhr` or `forge.tls.createConnection()`. The README of node-forge 1.5.0 has an example.

##### Impact
Affected are applications that use `forge.http` or `forge.xhr` with the default `verify` callback, and `forge.tls` clients with the check from the README. `forge.http` and `forge.xhr` are not part of `require('node-forge')`.

An attacker needs a CA certificate, constrained to other names, from a CA that the application trusts, and must be able to intercept the connection. They could then impersonate any host, and read and change the data.

## References

- WEB: <https://github.com/digitalbazaar/forge/security/advisories/GHSA-9qhm-wq3j-j774>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-159117>
- WEB: <https://github.com/digitalbazaar/forge/commit/9e6e469120a3924fbc4ff7f20c8a4e04517b2503>
- PACKAGE: <https://github.com/digitalbazaar/forge>
- WEB: <https://github.com/digitalbazaar/forge/releases/tag/v1.5.0>
