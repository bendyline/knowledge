---
id: "ghsa-v3f7-2p4r-mwfw"
title: "GHSA-v3f7-2p4r-mwfw: Keycloak vulnerable to cross-site scripting (xss) via case-insensitive uri validation bypass"
aliases:
  - "GHSA-v3f7-2p4r-mwfw"
  - "CVE-2026-9086"
order: 79738970
ghsa:
  id: "GHSA-v3f7-2p4r-mwfw"
  severity: "HIGH"
  published: "2026-10-29T16:39:03Z"
  modified: "2026-10-29T16:39:03Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.keycloak:keycloak-services"
  cwes:
    - "CWE-79"
---

# GHSA-v3f7-2p4r-mwfw: Keycloak vulnerable to cross-site scripting (xss) via case-insensitive uri validation bypass

| Field | Value |
| --- | --- |
| Advisory | GHSA-v3f7-2p4r-mwfw |
| Aliases | CVE-2026-9086 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-29T16:39:03Z |
| Modified | 2026-10-29T16:39:03Z |
| Reviewed by GitHub | 2026-10-29T16:39:03Z |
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
A flaw was found in Keycloak. A remote attacker with administrative privileges, specifically those with `manage-client` permission or access to client registration endpoints, could bypass client Uniform Resource Identifier (URI) validation. This is achieved by registering a malicious client with a specially crafted redirect URI using a case-insensitive `javascript:` or `data:` scheme. This Cross-Site Scripting (XSS) vulnerability allows for arbitrary code execution in the Keycloak origin when a victim clicks the crafted link, such as in the logout flow or the Admin Console.

## References

- WEB: <https://github.com/keycloak/keycloak/security/advisories/GHSA-v3f7-2p4r-mwfw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-9086>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30049>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30050>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30083>
- WEB: <https://access.redhat.com/errata/RHSA-2026:30084>
- WEB: <https://access.redhat.com/security/cve/CVE-2026-9086>
- WEB: <https://bugzilla.redhat.com/show_bug.cgi?id=2480170>
- PACKAGE: <https://github.com/keycloak/keycloak>
- WEB: <https://security.access.redhat.com/data/csaf/v2/vex/2026/cve-2026-9086.json>
