---
id: "ghsa-xq74-c7jx-8w5j"
title: "GHSA-xq74-c7jx-8w5j: Duplicate Advisory: vm2 NodeVM can replace the host process TLS trust store"
aliases:
  - "GHSA-xq74-c7jx-8w5j"
order: 79739082
ghsa:
  id: "GHSA-xq74-c7jx-8w5j"
  severity: "CRITICAL"
  published: "2026-09-17T15:32:15Z"
  modified: "2026-10-01T15:27:12Z"
  withdrawn: "2026-10-01T15:27:12Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-732"
---

# GHSA-xq74-c7jx-8w5j: Duplicate Advisory: vm2 NodeVM can replace the host process TLS trust store

> This advisory was withdrawn on 2026-10-01T15:27:12Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-xq74-c7jx-8w5j |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:L` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:L/SC:H/SI:H/SA:L/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-732](https://cwe.mitre.org/data/definitions/732.html) |
| Published | 2026-09-17T15:32:15Z |
| Modified | 2026-10-01T15:27:12Z |
| Withdrawn | 2026-10-01T15:27:12Z |
| Reviewed by GitHub | 2026-10-01T15:27:12Z |
| Published by NVD | 2026-09-17T14:17:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 3.11.3, last_affected 3.11.6 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-98xx-8mx4-x7cm. This link is maintained to preserve external references.

#### Original Description
vm2 versions from 3.11.3 before 3.11.7 expose the host tls module to NodeVM sandbox code, allowing attackers to call tls.setDefaultCACertificates() and replace process-wide certificate authorities. Attackers with access to allowed tls and url builtins can use URLSearchParams to create host-realm arrays and manipulate the TLS trust store, enabling subsequent host HTTPS clients to accept attacker-controlled certificates.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-98xx-8mx4-x7cm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-92941>
- WEB: <https://www.vulncheck.com/advisories/vm2-3.11.3-before-3.11.7-tls-trust-store-manipulation>

## Additional data

- **aliases**: (none)
