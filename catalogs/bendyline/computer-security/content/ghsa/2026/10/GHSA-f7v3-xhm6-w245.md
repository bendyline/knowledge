---
id: "ghsa-f7v3-xhm6-w245"
title: "GHSA-f7v3-xhm6-w245: Backstage has improper input validation in TechDocs Markdown extension configuration"
aliases:
  - "GHSA-f7v3-xhm6-w245"
  - "CVE-2026-106557"
order: 79738992
ghsa:
  id: "GHSA-f7v3-xhm6-w245"
  severity: "HIGH"
  published: "2026-10-07T16:22:58Z"
  modified: "2026-10-07T16:22:58Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-techdocs-node"
  cwes:
    - "CWE-22"
    - "CWE-918"
---

# GHSA-f7v3-xhm6-w245: Backstage has improper input validation in TechDocs Markdown extension configuration

| Field | Value |
| --- | --- |
| Advisory | GHSA-f7v3-xhm6-w245 |
| Aliases | CVE-2026-106557 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-10-07T16:22:58Z |
| Modified | 2026-10-07T16:22:58Z |
| Reviewed by GitHub | 2026-10-07T16:22:58Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-techdocs-node | introduced 0, fixed 1.15.4 |  |

## Details

##### Impact

An authenticated user who can register or modify documentation sources may cause a TechDocs build to access resources outside the intended documentation boundary. Depending on deployment configuration, this may expose sensitive backend-host data or internal network resources.

##### Patches

Patched in `@backstage/plugin-techdocs-node` version `1.15.4`.

Adopters must also use `pymdown-extensions` version `10.21.3` or newer, normally through `mkdocs-techdocs-core` version `1.7.0` or newer. `@backstage/plugin-techdocs-node` does not control the Python dependencies used by the generator; with an older PyMdown release, snippets may remain vulnerable to file inclusion even after their configuration is sanitized.

##### Workarounds

- Generate TechDocs only from trusted repositories with reviewed MkDocs configuration.
- Use isolated build environments with restricted filesystem access and network egress.
- Prefer externally generated TechDocs with appropriately sandboxed CI.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-f7v3-xhm6-w245>
- WEB: <https://github.com/backstage/backstage/commit/017ace52d9b327ededc6704cf17799c875ae0f29>
- WEB: <https://github.com/backstage/backstage/commit/2d9de4ca117a529de4b6ed7dfb7aa507ca7b3f91>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
