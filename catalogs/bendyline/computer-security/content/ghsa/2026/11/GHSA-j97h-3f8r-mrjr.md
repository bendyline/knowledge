---
id: "ghsa-j97h-3f8r-mrjr"
title: "GHSA-j97h-3f8r-mrjr: Keycloak has authentication bypass via jwt algorithm confusion"
aliases:
  - "GHSA-j97h-3f8r-mrjr"
  - "CVE-2026-11800"
order: 79738896
ghsa:
  id: "GHSA-j97h-3f8r-mrjr"
  severity: "HIGH"
  published: "2026-11-03T17:24:27Z"
  modified: "2026-11-03T17:24:27Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.keycloak:keycloak-services"
  cwes:
    - "CWE-347"
---

# GHSA-j97h-3f8r-mrjr: Keycloak has authentication bypass via jwt algorithm confusion

| Field | Value |
| --- | --- |
| Advisory | GHSA-j97h-3f8r-mrjr |
| Aliases | CVE-2026-11800 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-11-03T17:24:27Z |
| Modified | 2026-11-03T17:24:27Z |
| Reviewed by GitHub | 2026-11-03T17:24:27Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.keycloak:keycloak-services` | introduced 0, fixed 26.6.4 |  |

## Details

##### Description
A flaw was found in Keycloak. This JWT algorithm confusion vulnerability in the JWT Authorization Grant flow allows an attacker with valid client credentials to bypass signature verification. By forging an assertion, the attacker can create unauthorized access tokens. This enables the attacker to impersonate any federated user linked to the affected Identity Provider, leading to unauthorized access and potential privilege escalation.

## References

- WEB: <https://github.com/keycloak/keycloak/security/advisories/GHSA-j97h-3f8r-mrjr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-11800>
- WEB: <https://github.com/keycloak/keycloak/issues/50357>
- WEB: <https://github.com/keycloak/keycloak/pull/50374>
- WEB: <https://github.com/keycloak/keycloak/commit/6d61885f20ac59a2ff8b823fc9ed1f1ef1019951>
- WEB: <https://github.com/keycloak/keycloak/commit/d343c7373dcc7bfeb9dc14de2309836299c81837>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30083>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30084>
- WEB: <https://access.redhat.com/security/cve/CVE-2026-11800>
- WEB: <https://bugzilla.redhat.com/show_bug.cgi?id=2487006>
- PACKAGE: <https://github.com/keycloak/keycloak>
- WEB: <https://github.com/keycloak/keycloak/releases/tag/26.6.4>
- WEB: <https://security.access.redhat.com/data/csaf/v2/vex/2026/cve-2026-11800.json>
