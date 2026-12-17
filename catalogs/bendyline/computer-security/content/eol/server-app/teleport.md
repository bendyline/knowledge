---
id: "eol-teleport"
title: "Teleport end-of-life and support dates"
aliases:
  - "Teleport"
  - "teleport"
eol:
  product: "teleport"
  category: "server-app"
---

# Teleport end-of-life and support dates

> [Teleport](https://goteleport.com/) is an identity-based access platform that secures servers, Kubernetes clusters, databases, internal applications, and desktops
> using short-lived certificates, detailed audit logging, and fine-grained role-based access controls.

Teleport adheres to [semantic versioning](https://goteleport.com/docs/upcoming-releases/#version-compatibility).
Major releases occur annually.
Each major version is supported for 24 months.
Support for bug and security fixes covers the two most recent major versions, with new features exclusively added to the latest major release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 19 | 2026-11-24 | No | 2028-11-30 | 19.0.2 | 2026-11-30 | <https://github.com/gravitational/teleport/releases/tag/v19.0.2> |
| 18 | 2025-07-04 | 2026-11-24 | 2027-11-30 | 18.11.10 | 2026-11-13 | <https://github.com/gravitational/teleport/releases/tag/v18.11.10> |
| 17 | 2024-11-15 | 2025-07-04 | 2026-11-30 | 17.7.34 | 2026-11-06 | <https://github.com/gravitational/teleport/releases/tag/v17.7.34> |
| 16 | 2024-06-13 | 2024-11-15 | 2025-10-31 | 16.5.18 | 2025-09-29 | <https://github.com/gravitational/teleport/releases/tag/v16.5.18> |

Changelog link template: `https://github.com/gravitational/teleport/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-12-14
- **category**: server-app
- **permalink**: /teleport
- **versionCommand**: teleport version
- **releasePolicyLink**: <https://goteleport.com/docs/upcoming-releases/>
- **eoasColumn**: true

### Identifiers

- **purl**: `pkg:github/gravitational/teleport`
- **repology**: teleport
- **cpe**: `cpe:2.3:a:goteleport:teleport`

### Auto

- **methods**:
  - **git**: <https://github.com/gravitational/teleport.git>
  - release_table: <https://goteleport.com/docs/upcoming-releases/#supported-releases>; **selector**: table
    - **fields**:
      - **releaseCycle**:
        - **column**: Release
        - **regex**: `^v(?P<value>\d+)\.x$`
      - **eol**: EOL
