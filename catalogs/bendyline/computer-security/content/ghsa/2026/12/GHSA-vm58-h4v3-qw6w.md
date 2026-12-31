---
id: "ghsa-vm58-h4v3-qw6w"
title: "GHSA-vm58-h4v3-qw6w: OpenAM: LDAP injection in entitlement REST API"
aliases:
  - "GHSA-vm58-h4v3-qw6w"
  - "CVE-2026-63487"
order: 79738777
ghsa:
  id: "GHSA-vm58-h4v3-qw6w"
  severity: "HIGH"
  published: "2026-12-22T19:40:22Z"
  modified: "2026-12-22T19:40:23Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.openidentityplatform.openam:openam-entitlements"
  cwes:
    - "CWE-90"
---

# GHSA-vm58-h4v3-qw6w: OpenAM: LDAP injection in entitlement REST API

| Field | Value |
| --- | --- |
| Advisory | GHSA-vm58-h4v3-qw6w |
| Aliases | CVE-2026-63487 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-90](https://cwe.mitre.org/data/definitions/90.html) |
| Published | 2026-12-22T19:40:22Z |
| Modified | 2026-12-22T19:40:23Z |
| Reviewed by GitHub | 2026-12-22T19:40:22Z |
| Published by NVD | 2026-12-11T23:17:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.openidentityplatform.openam:openam-entitlements` | introduced 0, fixed 16.1.2 | \<= 16.1.1 |

## Details

#### Summary

The entitlement REST API (`/ws/1/entitlement/privilege`) builds LDAP search filters by directly concatenating the user-supplied `filter` query-parameter value, without RFC 4515 escaping (`SearchFilter.getFilter`). Any authenticated user can inject LDAP filter metacharacters (`*`, `(`, `)`, `\`) into the entitlement/policy search filter.

#### Impact

- LDAP filter injection allowing enumeration of entitlement privilege names and metadata.
- Directory data extraction via blind LDAP injection techniques.
- Potential authorization impact on policy searches/evaluation.
- Exploitable by **any authenticated user** (not only administrators).

#### Affected / Fix

- Affects OpenAM releases up to and including **16.1.1**.
- A fix is prepared: the search value is placed into the LDAP filter via safe, RFC 4515-escaped construction (`Filter.equality(...)`).

#### Mitigation (before upgrading)

- Restrict access to the entitlement REST endpoint (`/ws/1/entitlement/privilege`) to trusted callers at the reverse proxy / network layer.
- Limit which accounts can authenticate to and query the entitlement/policy REST API.

#### Credit

Vulnerability independently discovered and responsibly disclosed by Zhixi "Jace" Sun (@manus-use).

## References

- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/security/advisories/GHSA-vm58-h4v3-qw6w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63487>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/commit/6a5bd8ae0346a6656ab644d31cc3ccf49b1aed64>
- PACKAGE: <https://github.com/OpenIdentityPlatform/OpenAM>
- WEB: <https://github.com/OpenIdentityPlatform/OpenAM/releases/tag/16.1.2>
