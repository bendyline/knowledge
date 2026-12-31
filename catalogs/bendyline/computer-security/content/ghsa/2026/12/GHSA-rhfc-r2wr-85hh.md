---
id: "ghsa-rhfc-r2wr-85hh"
title: "GHSA-rhfc-r2wr-85hh: Keycloak: Authentication bypass via Identity Provider brokering and password reset"
aliases:
  - "GHSA-rhfc-r2wr-85hh"
  - "CVE-2026-127227"
order: 79738784
ghsa:
  id: "GHSA-rhfc-r2wr-85hh"
  severity: "CRITICAL"
  published: "2026-12-15T18:33:56Z"
  modified: "2026-12-31T00:17:05Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.keycloak:keycloak-services"
  cwes:
    - "CWE-841"
---

# GHSA-rhfc-r2wr-85hh: Keycloak: Authentication bypass via Identity Provider brokering and password reset

| Field | Value |
| --- | --- |
| Advisory | GHSA-rhfc-r2wr-85hh |
| Aliases | CVE-2026-127227 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-841](https://cwe.mitre.org/data/definitions/841.html) |
| Published | 2026-12-15T18:33:56Z |
| Modified | 2026-12-31T00:17:05Z |
| Reviewed by GitHub | 2026-12-31T00:17:04Z |
| Published by NVD | 2026-12-15T16:18:04Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.keycloak:keycloak-services` | introduced 0, fixed 26.8.3 |  |

## Details

A flaw was found in Keycloak. When completing an identity provider broker login flow, Keycloak records that the flow was finished in the authentication session without tracking which user completed it. A remote attacker with a valid brokered account can manipulate the active user in the session to bypass authentication, allowing them to log in as any local user—including realm administrators—without requiring the victim's password or multi-factor authentication (MFA).

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-127227>
- WEB: <https://github.com/keycloak/keycloak/pull/56300>
- WEB: <https://github.com/keycloak/keycloak/commit/af9472e700d3d63fef7aa6cbebf183c7a19e2890>
- WEB: <https://www.keycloak.org/2026/12/keycloak-2683-released>
- WEB: <https://news.ycombinator.com/item?id=50942394>
- WEB: <https://github.com/keycloak/keycloak/releases#release-26.8.3>
- PACKAGE: <https://github.com/keycloak/keycloak>
- WEB: <https://github.com/dinosn/CVE-2026-127227>
- WEB: <https://github.com/Snizi/CVE-2026-127227-Exploitation-Guide>
- WEB: <https://bugzilla.redhat.com/show_bug.cgi?id=2572646>
- WEB: <https://access.redhat.com/security/cve/CVE-2026-127227>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115641>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115640>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115637>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115636>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115635>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115628>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115627>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115617>
- WEB: <https://access.redhat.com/errata/RHSA-2026:115616>
