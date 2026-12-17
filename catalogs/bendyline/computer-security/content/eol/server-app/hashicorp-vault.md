---
id: "eol-hashicorp-vault"
title: "Hashicorp Vault end-of-life and support dates"
aliases:
  - "Hashicorp Vault"
  - "hashicorp-vault"
  - "vault"
eol:
  product: "hashicorp-vault"
  category: "server-app"
---

# Hashicorp Vault end-of-life and support dates

> [Hashicorp Vault](https://developer.hashicorp.com/vault) is a tool for securely accessing secrets. It
> provides a unified interface to any secret, while providing tight access control and recording a
> detailed audit log.

- **Generally Available (GA)** support of the latest minor release. [Community versions](https://github.com/hashicorp/vault/issues/28471#issuecomment-2393714603)
  end when the next release occurs. While the [Enterprise versions](https://support.hashicorp.com/hc/en-us/articles/360021185113-Support-Period-and-End-of-Life-EOL-Policy)
  have extended support.

- [**Long-Term-Support (LTS)**](https://developer.hashicorp.com/vault/docs/enterprise/support)
  releases offer extended maintenance through minor releases for select,
  major **Vault Enterprise** releases. The latest 2 LTS releases are supported at any given time,
  following an N-1 policy.

Since Vault has 3 releases every year, this results in approximately 1 year of
standard maintenance, followed by one year of extended maintenance for the LTS
releases.

## Maintenance Levels

- **Standard Maintenance** includes new features, bug fixes, and security patches to the
  latest minor version.
- **Extended Maintenance** (only available for LTS releases for Vault Enterprise customers) only includes
  patches for bugs that may cause outages and critical vulnerabilities and exposures (CVEs).

## Versioning and Release Cadence

A major release is identified by a change in the first (X) or second (Y) digit in the following
versioning nomenclature: `Version X.Y.Z.` Vault typically has 3 major releases every year. LTS releases
overlap by one year, allowing upgrade time for Enterprise customers. Upgrading from version LTS to LTS+1
may require transitional upgrades to move through the intermediate Vault versions.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Standard Maintenance | Extended Maintenance | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.2 | 2026-10-14 |  | No |  | 2.2.2 | 2026-11-11 | <https://github.com/hashicorp/vault/releases/tag/v2.2.2> |
| 2.1 | 2026-08-31 |  | 2026-10-14 |  | 2.1.2 | 2026-10-06 | <https://github.com/hashicorp/vault/releases/tag/v2.1.2> |
| 2.0 | 2026-04-13 |  | 2026-08-31 |  | 2.0.4 | 2026-08-03 | <https://github.com/hashicorp/vault/releases/tag/v2.0.4> |
| 1.21 | 2025-10-21 |  | 2026-04-13 |  | 1.21.4 | 2026-03-04 | <https://github.com/hashicorp/vault/releases/tag/v1.21.4> |
| 1.20 | 2025-06-23 |  | 2025-10-21 |  | 1.20.4 | 2025-09-23 | <https://github.com/hashicorp/vault/releases/tag/v1.20.4> |
| 1.19 | 2025-03-04 | Yes | 2025-06-23 | No | 1.19.5 | 2025-05-29 | <https://github.com/hashicorp/vault/releases/tag/v1.19.5> |
| 1.18 | 2024-10-08 |  | 2025-03-04 |  | 1.18.5 | 2025-02-24 | <https://github.com/hashicorp/vault/releases/tag/v1.18.5> |
| 1.17 | 2024-06-10 |  | 2024-10-09 |  | 1.17.6 | 2024-09-24 | <https://github.com/hashicorp/vault/releases/tag/v1.17.6> |
| 1.16 | 2024-03-25 | Yes | 2024-06-10 | No | 1.16.3 | 2024-05-29 | <https://github.com/hashicorp/vault/releases/tag/v1.16.3> |
| 1.15 | 2023-09-22 |  | 2024-10-08 |  | 1.15.6 | 2024-02-28 | <https://github.com/hashicorp/vault/releases/tag/v1.15.6> |
| 1.14 | 2023-06-19 |  | 2024-06-10 |  | 1.14.10 | 2024-02-28 | <https://github.com/hashicorp/vault/releases/tag/v1.14.10> |
| 1.13 | 2023-03-01 |  | 2024-03-25 |  | 1.13.13 | 2024-01-29 | <https://github.com/hashicorp/vault/releases/tag/v1.13.13> |
| 1.12 | 2022-10-10 |  | 2023-09-27 |  | 1.12.11 | 2023-09-11 | <https://github.com/hashicorp/vault/releases/tag/v1.12.11> |
| 1.11 | 2022-06-17 |  | 2023-06-21 |  | 1.11.12 | 2023-06-19 | <https://github.com/hashicorp/vault/releases/tag/v1.11.12> |
| 1.10 | 2022-03-21 |  | 2023-03-01 |  | 1.10.11 | 2023-02-24 | <https://github.com/hashicorp/vault/releases/tag/v1.10.11> |
| 1.9 | 2021-11-16 |  | 2022-10-10 |  | 1.9.10 | 2022-09-15 | <https://github.com/hashicorp/vault/releases/tag/v1.9.10> |

Changelog link template: `https://github.com/hashicorp/vault/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2022-07-22
- **category**: server-app
- **tags**: hashicorp
- **iconSlug**: vault
- **permalink**: /hashicorp-vault
- **releasePolicyLink**: <https://support.hashicorp.com/hc/en-us/articles/360021185113-Support-Period-and-End-of-Life-EOL-Policy>
- **eolColumn**: Standard Maintenance
- **eoesColumn**: Extended Maintenance
- **versionCommand**: vault --version

### Alternate urls

- /vault

### Identifiers

- **repology**: vault
- **cpe**: `cpe:/a:hashicorp:vault`
- **cpe**: `cpe:2.3:a:hashicorp:vault`

### Auto

- **methods**:
  - **git**: <https://github.com/hashicorp/vault.git>
