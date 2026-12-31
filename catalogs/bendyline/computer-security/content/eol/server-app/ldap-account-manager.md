---
id: "eol-ldap-account-manager"
title: "LDAP Account Manager end-of-life and support dates"
aliases:
  - "LDAP Account Manager"
  - "ldap-account-manager"
  - "lam"
  - "ldapaccountmanager"
eol:
  product: "ldap-account-manager"
  category: "server-app"
---

# LDAP Account Manager end-of-life and support dates

> [LDAP Account Manager (LAM)](https://www.ldap-account-manager.org/) is a web frontend for managing
> entries (such as users, groups, DHCP settings) stored in an LDAP directory.

LAM is published under the GNU General Public License; LAM Pro is a commercial extended version of
LAM. Both follow the same release cycle:

- there is a new minor release every 3 months
- there are patch versions for the latest release cycle as needed
- each new release cycle ends the previous one

Upcoming release dates and progress can be found on the
[GitHub milestones page](https://github.com/LDAPAccountManager/lam/milestones).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 9.8 | 2026-12-09 | No | 9.8 | 2026-12-09 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.8> |
| 9.7 | 2026-10-02 | 2026-12-09 | 9.7 | 2026-10-02 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.7> |
| 9.6 | 2026-06-12 | 2026-10-02 | 9.6.1 | 2026-06-17 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.6.1> |
| 9.5 | 2026-03-17 | 2026-06-12 | 9.5.2 | 2026-04-01 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.5.2> |
| 9.4 | 2025-12-13 | 2026-03-17 | 9.4 | 2025-12-13 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.4> |
| 9.3 | 2025-09-15 | 2025-12-13 | 9.3 | 2025-09-15 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.3> |
| 9.2 | 2025-06-06 | 2025-09-15 | 9.2 | 2025-06-06 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.2> |
| 9.1 | 2025-03-13 | 2025-06-06 | 9.1 | 2025-03-13 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.1> |
| 9.0 | 2024-12-17 | 2025-03-13 | 9.0 | 2024-12-17 | <https://github.com/LDAPAccountManager/lam/releases/tag/9.0> |
| 8.9 | 2024-09-24 | 2024-12-17 | 8.9 | 2024-09-24 | <https://github.com/LDAPAccountManager/lam/releases/tag/8.9> |
| 8.8 | 2024-06-22 | 2024-09-24 | 8.8 | 2024-06-22 | <https://github.com/LDAPAccountManager/lam/releases/tag/8.8> |
| 8.7 | 2024-03-16 | 2024-06-22 | 8.7 | 2024-03-16 | <https://github.com/LDAPAccountManager/lam/releases/tag/8.7> |
| 8.6 | 2023-12-18 | 2024-03-16 | 8.6 | 2023-12-18 | <https://github.com/LDAPAccountManager/lam/releases/tag/8.6> |
| 8.5 | 2023-09-29 | 2023-12-18 | 8.5 | 2023-09-29 | <https://github.com/LDAPAccountManager/lam/releases/tag/8.5> |

Changelog link template: `https://github.com/LDAPAccountManager/lam/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2025-05-10
- **category**: server-app
- **permalink**: /ldap-account-manager

### Alternate urls

- /lam
- /ldapaccountmanager

### Identifiers

- **purl**: `pkg:github/ldapaccountmanager/lam`
- **repology**: ldap-account-manager
- **cpe**: `cpe:2.3:a:ldap-account-manager:ldap_account_manager`

### Auto

- **methods**:
  - **git**: <https://github.com/LDAPAccountManager/lam.git>
    - **regex**:
      - `^(?P<major>\d+)\.(?P<minor>\d+)(?:\.(?P<patch>\d+))?$`
      - `^lam_(?P<major>\d+)_(?P<minor>\d+)(?:_(?P<patch>\d+))?$`
