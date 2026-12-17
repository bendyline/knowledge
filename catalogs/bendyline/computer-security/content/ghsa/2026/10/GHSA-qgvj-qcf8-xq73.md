---
id: "ghsa-qgvj-qcf8-xq73"
title: "GHSA-qgvj-qcf8-xq73: Backstage: Improper URL validation in catalog entity placeholder resolution"
aliases:
  - "GHSA-qgvj-qcf8-xq73"
  - "CVE-2026-106498"
order: 79738992
ghsa:
  id: "GHSA-qgvj-qcf8-xq73"
  severity: "HIGH"
  published: "2026-10-07T17:59:24Z"
  modified: "2026-10-07T17:59:24Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-catalog-backend"
  cwes:
    - "CWE-863"
    - "CWE-918"
---

# GHSA-qgvj-qcf8-xq73: Backstage: Improper URL validation in catalog entity placeholder resolution

| Field | Value |
| --- | --- |
| Advisory | GHSA-qgvj-qcf8-xq73 |
| Aliases | CVE-2026-106498 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-10-07T17:59:24Z |
| Modified | 2026-10-07T17:59:24Z |
| Reviewed by GitHub | 2026-10-07T17:59:24Z |
| Published by NVD | 2026-10-06T22:17:04Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-catalog-backend | introduced 0, fixed 3.9.1 |  |

## Details

##### Impact

An authenticated Backstage user could craft a catalog entity with placeholder directives that reference resources outside the entity's source repository. Under certain configurations, this could allow access to data not intended to be available to the user.

##### Patches

Patched in `@backstage/plugin-catalog-backend` version `3.9.1`

##### Workarounds

If you're not able to update immediately:

- Limit the scope of integration credentials (e.g., GitHub tokens) to only the repositories that Backstage needs to access.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-qgvj-qcf8-xq73>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106498>
- WEB: <https://github.com/backstage/backstage/commit/0b0f6fc89b4eb4872c76a498abbe1dc65998bb6e>
- WEB: <https://github.com/backstage/backstage/commit/286bfc1f9cc3608a073b41016be302785be385d1>
- WEB: <https://github.com/backstage/backstage/commit/61a10f19926aeda7f4a32de48d733e6710584634>
- WEB: <https://github.com/backstage/backstage/commit/99729e925fd2bd40ba210022351a0ee6318e6197>
- WEB: <https://github.com/backstage/backstage/commit/e786ac309ed2d775daf2309393c015c43902d6f6>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.49.6>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.51.3>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.53.2>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
