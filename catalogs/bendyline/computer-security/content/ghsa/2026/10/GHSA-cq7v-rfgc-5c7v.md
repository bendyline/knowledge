---
id: "ghsa-cq7v-rfgc-5c7v"
title: "GHSA-cq7v-rfgc-5c7v: Backstage: Improper preservation of access restrictions during service credential delegation"
aliases:
  - "GHSA-cq7v-rfgc-5c7v"
  - "CVE-2026-106492"
order: 79738992
ghsa:
  id: "GHSA-cq7v-rfgc-5c7v"
  severity: "HIGH"
  published: "2026-10-07T17:59:43Z"
  modified: "2026-10-07T17:59:44Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/backend-defaults"
  cwes:
    - "CWE-269"
    - "CWE-863"
---

# GHSA-cq7v-rfgc-5c7v: Backstage: Improper preservation of access restrictions during service credential delegation

| Field | Value |
| --- | --- |
| Advisory | GHSA-cq7v-rfgc-5c7v |
| Aliases | CVE-2026-106492 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:H/A:L` |
| Weaknesses | [CWE-269](https://cwe.mitre.org/data/definitions/269.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-07T17:59:43Z |
| Modified | 2026-10-07T17:59:44Z |
| Reviewed by GitHub | 2026-10-07T17:59:43Z |
| Published by NVD | 2026-10-06T21:17:18Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/backend-defaults | introduced 0, fixed 0.17.8 |  |

## Details

##### Impact

An external service credential configured with access restrictions (e.g., read-only) could bypass those restrictions by routing requests through plugin delegation paths. This could allow a restricted service to perform operations beyond its intended scope, including write operations on plugins it was restricted to read-only access for.

##### Patches

Patched in `@backstage/backend-defaults` version `0.17.8`

##### Workarounds

If you're unable to upgrade immediately:

- If practical, replace restricted credentials with separate, purpose-specific unrestricted credentials scoped to trusted consumers.
- Restrict network-level access to Backstage backend API endpoints to trusted callers only.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-cq7v-rfgc-5c7v>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106492>
- WEB: <https://github.com/backstage/backstage/commit/40346245c53e1bf26dee56601e95c5c4ab9cc124>
- WEB: <https://github.com/backstage/backstage/commit/bc80ffdafbc92ff7b8c72347eace13cb8688fd33>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.49.6>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
