---
id: "ghsa-4488-j8vj-vqqv"
title: "GHSA-4488-j8vj-vqqv: Backstage: Remote code execution via crafted markdown_extensions in TechDocs mkdocs.yml"
aliases:
  - "GHSA-4488-j8vj-vqqv"
  - "CVE-2026-106510"
order: 79738992
ghsa:
  id: "GHSA-4488-j8vj-vqqv"
  severity: "HIGH"
  published: "2026-10-07T18:03:22Z"
  modified: "2026-10-07T18:03:22Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-techdocs-node"
  cwes:
    - "CWE-183"
    - "CWE-470"
---

# GHSA-4488-j8vj-vqqv: Backstage: Remote code execution via crafted markdown_extensions in TechDocs mkdocs.yml

| Field | Value |
| --- | --- |
| Advisory | GHSA-4488-j8vj-vqqv |
| Aliases | CVE-2026-106510 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:C/C:H/I:L/A:L` |
| Weaknesses | [CWE-183](https://cwe.mitre.org/data/definitions/183.html), [CWE-470](https://cwe.mitre.org/data/definitions/470.html) |
| Published | 2026-10-07T18:03:22Z |
| Modified | 2026-10-07T18:03:22Z |
| Reviewed by GitHub | 2026-10-07T18:03:22Z |
| Published by NVD | 2026-10-07T15:17:12Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-techdocs-node | introduced 0, fixed 1.15.4 |  |

## Details

##### Impact

An authenticated user who can register catalog entities can provide a crafted `mkdocs.yml` causing arbitrary OS command execution on the TechDocs build host when the docs are built.

##### Patches

Patched in `@backstage/plugin-techdocs-node`, version `1.15.4`.

##### Workarounds

If you cannot upgrade immediately:

- Switch to `techdocs.builder: external` to isolate TechDocs builds in a container.
- Restrict who can register catalog entities with TechDocs annotations.
- Audit existing catalog entities for suspicious `markdown_extensions` values in their `mkdocs.yml` files.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-4488-j8vj-vqqv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106510>
- WEB: <https://github.com/backstage/backstage/commit/02cd7cdbb18b687446277b5602adaee7f1d53cbb>
- WEB: <https://github.com/backstage/backstage/commit/a900a9953c8f7ad3ba1906d1d257725a9996cc9d>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.5>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
