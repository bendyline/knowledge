---
id: "ghsa-f5p5-6xmx-p252"
title: "GHSA-f5p5-6xmx-p252: Keycloak vulnerable to authorization bypass via incorrect uri comparison"
aliases:
  - "GHSA-f5p5-6xmx-p252"
  - "CVE-2026-9800"
order: 79738970
ghsa:
  id: "GHSA-f5p5-6xmx-p252"
  severity: "HIGH"
  published: "2026-10-29T16:37:26Z"
  modified: "2026-10-29T16:37:26Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.keycloak:keycloak-services"
    - "org.keycloak:keycloak-policy-enforcer"
  cwes:
    - "CWE-1025"
---

# GHSA-f5p5-6xmx-p252: Keycloak vulnerable to authorization bypass via incorrect uri comparison

| Field | Value |
| --- | --- |
| Advisory | GHSA-f5p5-6xmx-p252 |
| Aliases | CVE-2026-9800 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-1025](https://cwe.mitre.org/data/definitions/1025.html) |
| Published | 2026-10-29T16:37:26Z |
| Modified | 2026-10-29T16:37:26Z |
| Reviewed by GitHub | 2026-10-29T16:37:26Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.keycloak:keycloak-services` | introduced 0, fixed 26.6.4 |  |
| Maven | `org.keycloak:keycloak-policy-enforcer` | introduced 0, fixed 26.0.10 |  |

## Details

##### Description
A flaw was found in Keycloak Policy Enforcer. This vulnerability allows any authenticated user to bypass all authorization policies, including role, scope, and User-Managed Access (UMA) permission checks. By including the configured access-denied page path within a request URL, either as a path segment or a query parameter, an attacker can gain unauthorized access to protected resources.

## References

- WEB: <https://github.com/keycloak/keycloak/security/advisories/GHSA-f5p5-6xmx-p252>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-9800>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30049>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30050>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30083>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30084>
- WEB: <https://access.redhat.com/errata/RHSA-2026:36002>
- WEB: <https://access.redhat.com/errata/RHSA-2026:36013>
- WEB: <https://access.redhat.com/errata/RHSA-2026:50846>
- WEB: <https://access.redhat.com/errata/RHSA-2026:50847>
- WEB: <https://access.redhat.com/security/cve/CVE-2026-9800>
- WEB: <https://bugzilla.redhat.com/show_bug.cgi?id=2482472>
- PACKAGE: <https://github.com/keycloak/keycloak>
- WEB: <https://security.access.redhat.com/data/csaf/v2/vex/2026/cve-2026-9800.json>
