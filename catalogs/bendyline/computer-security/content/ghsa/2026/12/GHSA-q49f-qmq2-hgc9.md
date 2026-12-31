---
id: "ghsa-q49f-qmq2-hgc9"
title: "GHSA-q49f-qmq2-hgc9: OpenAM: Pre-authentication LDAP injection (certificate authentication)"
aliases:
  - "GHSA-q49f-qmq2-hgc9"
  - "CVE-2026-63488"
order: 79738777
ghsa:
  id: "GHSA-q49f-qmq2-hgc9"
  severity: "HIGH"
  published: "2026-12-22T19:40:30Z"
  modified: "2026-12-22T19:40:31Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.openam:openam-core"
  cwes:
    - "CWE-90"
---

# GHSA-q49f-qmq2-hgc9: OpenAM: Pre-authentication LDAP injection (certificate authentication)

| Field | Value |
| --- | --- |
| Advisory | GHSA-q49f-qmq2-hgc9 |
| Aliases | CVE-2026-63488 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:L` |
| Weaknesses | [CWE-90](https://cwe.mitre.org/data/definitions/90.html) |
| Published | 2026-12-22T19:40:30Z |
| Modified | 2026-12-22T19:40:31Z |
| Reviewed by GitHub | 2026-12-22T19:40:30Z |
| Published by NVD | 2026-12-11T23:17:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.openam:openam-core` | introduced 0, fixed 16.1.2 | \<= 16.1.1 |

## Details

#### Summary

The certificate authentication module builds LDAP search filters from certificate Subject DN attribute values (e.g. CN, UID) by direct string concatenation, without RFC 4515 escaping (`AMCertStore.setSearchFilter`). An attacker who can present a client certificate with LDAP filter metacharacters (`*`, `(`, `)`, `\`) in its Subject DN can inject into the filter. This occurs **pre-authentication**, since certificate authentication is itself the authentication step (notably exploitable with portal-gateway certificate authentication).

#### Impact

- Authentication bypass — a payload such as `*)(objectClass=*` can match arbitrary directory entries.
- Directory enumeration via blind LDAP injection techniques.
- Denial of service through expensive wildcard queries.

#### Affected / Fix

- Affects OpenAM releases up to and including **16.1.1**.

#### Mitigation (before upgrading)

- Disable certificate authentication (especially portal-gateway certificate authentication) where it is not required.
- Accept client certificates only from a trusted CA, and ensure any gateway-supplied client-certificate header cannot be spoofed by untrusted clients.

#### Credit

Vulnerability independently discovered and responsibly disclosed by Zhixi "Jace" Sun (@manus-use).

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/security/advisories/GHSA-q49f-qmq2-hgc9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63488>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/commit/ecfbb6d1e8d9eb51703e2a992ed9dced4979e472>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenAM>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/releases/tag/16.1.2>
