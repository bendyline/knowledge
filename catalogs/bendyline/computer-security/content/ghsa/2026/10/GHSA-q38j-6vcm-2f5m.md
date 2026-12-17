---
id: "ghsa-q38j-6vcm-2f5m"
title: "GHSA-q38j-6vcm-2f5m: Backstage: Improper validation of MkDocs plugin configuration in TechDocs"
aliases:
  - "GHSA-q38j-6vcm-2f5m"
  - "CVE-2026-106455"
order: 79738992
ghsa:
  id: "GHSA-q38j-6vcm-2f5m"
  severity: "HIGH"
  published: "2026-10-07T20:25:19Z"
  modified: "2026-10-07T20:25:19Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-techdocs-node"
  cwes:
    - "CWE-918"
---

# GHSA-q38j-6vcm-2f5m: Backstage: Improper validation of MkDocs plugin configuration in TechDocs

| Field | Value |
| --- | --- |
| Advisory | GHSA-q38j-6vcm-2f5m |
| Aliases | CVE-2026-106455 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-10-07T20:25:19Z |
| Modified | 2026-10-07T20:25:19Z |
| Reviewed by GitHub | 2026-10-07T20:25:19Z |
| Published by NVD | 2026-10-06T21:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-techdocs-node | introduced 0.11.12, fixed 1.14.7 |  |
| npm | @backstage/plugin-techdocs-node | introduced 1.15.0, fixed 1.15.5 |  |

## Details

##### Impact

An authenticated attacker with control over a TechDocs source repository could cause a documentation build to retrieve and publish data from network locations reachable by the build environment. Exposure depends on deployment topology, build mode, and target endpoint protections. Modern cloud metadata services that require tokens or special headers are not directly accessible through the affected behavior.

##### Patches

Upgrade `@backstage/plugin-techdocs-node` to a patched version for the applicable release line:

- `1.14.x`: upgrade to `1.14.7` or later in that line, available in [Backstage v1.50.6](https://github.com/backstage/backstage/releases/tag/v1.50.6).
- `1.15.x`: upgrade to `1.15.5` or later, available in [Backstage v1.54.8](https://github.com/backstage/backstage/releases/tag/v1.54.8).
- Current mainline: upgrade to `2.0.0` or later, available in [Backstage v1.55.0](https://github.com/backstage/backstage/releases/tag/v1.55.0).

The update removes MkDocs plugins outside the built-in allowlist. To retain additional plugins, review them and configure `techdocs.generator.mkdocs.dangerouslyAllowAdditionalPlugins`, or supply `dangerouslyAllowAdditionalPlugins` when creating the generator directly. Plugins supplied through `defaultPlugins` remain permitted.

##### Workarounds

- Restrict control of TechDocs source repositories and catalog registration to trusted maintainers.
- Run documentation builders with outbound access to private and link-local networks denied.
- Require token- or header-protected cloud instance metadata services.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-q38j-6vcm-2f5m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106455>
- WEB: <https://github.com/backstage/backstage/commit/28aa82ae2815988721dd7bbf43cd69c431dcd71b>
- WEB: <https://github.com/backstage/backstage/commit/9f76ea445088961f68c364764cc4b7734f368fc0>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.50.6>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.8>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.55.0>
