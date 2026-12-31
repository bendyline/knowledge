---
id: "eol-ansible-core"
title: "Ansible-core end-of-life and support dates"
aliases:
  - "Ansible-core"
  - "ansible-core"
eol:
  product: "ansible-core"
  category: "framework"
---

# Ansible-core end-of-life and support dates

> [Ansible](https://www.ansible.com/) is an open-source software provisioning, configuration
> management and application-deployment tool enabling infrastructure as code. It runs on many
> Unix-like systems, and can configure both Unix-like systems and Microsoft Windows.

The `ansible-core` package has a graduated maintenance structure that extends to three major
releases. For detailed information, see Ansible [Releases and maintenance](https://docs.ansible.com/projects/ansible/devel/reference_appendices/release_and_maintenance.html).

See the [ansible-core Roadmap](https://docs.ansible.com/projects/ansible-core/devel/roadmap/ansible_core_roadmap_index.html)
for upcoming release details.

## [Compatibility](https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#support-life)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date | pythonVersionsControlNode | pythonVersionsManagedNode | powershellVersionsManagedNode | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2.22 | 2026-11-30 | 2028-05-31 | 2.22.1 | 2026-11-30 | 3.13 - 3.15 | 3.9 - 3.15 | 5.1 - 7 | <https://github.com/ansible/ansible/blob/stable-2.22/changelogs/CHANGELOG-v2.22.rst> |
| 2.21 | 2026-05-31 | 2027-11-30 | 2.21.7 | 2026-11-30 | 3.12 - 3.14 | 3.9 - 3.14 | 5.1 - 7 | <https://github.com/ansible/ansible/blob/stable-2.21/changelogs/CHANGELOG-v2.21.rst> |
| 2.20 | 2025-11-03 | 2027-05-31 | 2.20.12 | 2026-11-30 | 3.12 - 3.14 | 3.9 - 3.14 | 5.1 | <https://github.com/ansible/ansible/blob/stable-2.20/changelogs/CHANGELOG-v2.20.rst> |
| 2.19 | 2025-07-21 | 2026-11-30 | 2.19.15 | 2026-11-02 | 3.11 - 3.13 | 3.8 - 3.13 | 5.1 | <https://github.com/ansible/ansible/blob/stable-2.19/changelogs/CHANGELOG-v2.19.rst> |
| 2.18 | 2024-11-04 | 2026-05-31 | 2.18.20 | 2026-11-02 | 3.11 - 3.13 | 3.8 - 3.13 | 5.1 | <https://github.com/ansible/ansible/blob/stable-2.18/changelogs/CHANGELOG-v2.18.rst> |
| 2.17 | 2024-05-20 | 2025-11-30 | 2.17.14 | 2025-09-08 | 3.10 - 3.12 | 3.7 - 3.12 | 5.1 | <https://github.com/ansible/ansible/blob/stable-2.17/changelogs/CHANGELOG-v2.17.rst> |
| 2.16 | 2023-11-06 | 2025-07-31 | 2.16.20 | 2026-11-02 | 3.10 - 3.12 | 2.7 / 3.6 - 3.12 | 5.1 | <https://github.com/ansible/ansible/blob/stable-2.16/changelogs/CHANGELOG-v2.16.rst> |
| 2.15 | 2023-05-22 | 2024-11-30 | 2.15.13 | 2024-11-04 | 3.9 - 3.11 | 2.7 / 3.5 - 3.11 | 3 - 5.1 | <https://github.com/ansible/ansible/blob/stable-2.15/changelogs/CHANGELOG-v2.15.rst> |
| 2.14 | 2022-11-07 | 2024-05-20 | 2.14.18 | 2024-11-04 | 3.9 - 3.11 | 2.7 / 3.5 - 3.11 | 3 - 5.1 | <https://github.com/ansible/ansible/blob/stable-2.14/changelogs/CHANGELOG-v2.14.rst> |
| 2.13 | 2022-05-23 | 2023-11-06 | 2.13.13 | 2023-10-09 | 3.8 - 3.10 | 2.7 / 3.5 - 3.10 | 3 - 5.1 | <https://github.com/ansible/ansible/blob/stable-2.13/changelogs/CHANGELOG-v2.13.rst> |
| 2.12 | 2021-11-08 | 2023-05-22 | 2.12.10 | 2022-10-11 | 3.8 - 3.10 | 2.6 - 2.7 / 3.5 - 3.10 | 3 - 5.1 | <https://github.com/ansible/ansible/blob/stable-2.12/changelogs/CHANGELOG-v2.12.rst> |
| 2.11 | 2021-04-26 | 2022-11-07 | 2.11.12 | 2022-05-23 | 2.7 / 3.5 - 3.9 | 2.6 - 2.7 / 3.5 - 3.9 | 3 - 5.1 | <https://github.com/ansible/ansible/blob/stable-2.11/changelogs/CHANGELOG-v2.11.rst> |
| 2.10 | 2020-08-13 | 2022-05-23 | 2.10.17 | 2022-01-31 | 2.7 / 3.5 - 3.9 | 2.6 - 2.7 / 3.5 - 3.9 | 3 - 5.1 | <https://github.com/ansible/ansible/blob/stable-2.10/changelogs/CHANGELOG-v2.10.rst> |
| 2.9 | 2019-10-31 | 2022-05-23 | 2.9.27 | 2021-10-11 | 2.7 / 3.5 - 3.8 | 2.6 - 2.7 / 3.5 - 3.8 | 3 - 5.1 | <https://github.com/ansible/ansible/blob/stable-2.9/changelogs/CHANGELOG-v2.9.rst> |

Changelog link template: `https://github.com/ansible/ansible/blob/stable-__RELEASE_CYCLE__/changelogs/CHANGELOG-v__RELEASE_CYCLE__.rst`

## Product details

- **addedAt**: 2022-10-12
- **category**: framework
- **tags**: python-runtime red-hat
- **iconSlug**: ansible
- **permalink**: /ansible-core
- **versionCommand**: ansible --version
- **releasePolicyLink**: <https://docs.ansible.com/projects/ansible-core/devel/reference_appendices/release_and_maintenance.html>
- **eolColumn**: Supported

### Custom fields

- **name**: pythonVersionsControlNode; **display**: api-only; **label**: Control node Python; **description**: Control node Python support; **link**: <https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs>
- **name**: pythonVersionsManagedNode; **display**: api-only; **label**: Managed node Python; **description**: Managed node Python support; **link**: <https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs>
- **name**: powershellVersionsManagedNode; **display**: api-only; **label**: Managed node PowerShell; **description**: Managed node PowerShell support; **link**: <https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs>

### Identifiers

- **purl**: `pkg:github/ansible/ansible`
- **repology**: ansible-core
- **cpe**: `cpe:/a:redhat:ansible_engine`
- **cpe**: `cpe:/a:ansible:ansible`
- **cpe**: `cpe:/a:redhat:ansible`
- **cpe**: `cpe:2.3:a:redhat:ansible`

### Auto

- **methods**:
  - **git**: <https://github.com/ansible/ansible.git>
  - release_table: <https://github.com/ansible/ansible-documentation/blob/devel/docs/docsite/rst/reference_appendices/release_and_maintenance.rst>
    - **fields**:
      - **releaseCycle**: Version
      - **releaseDate**:
        - **column**: Support
        - **regex**: ^GA:\\s+(?P\<value\>(\\d+ )?\\w+ \\d+).\*\$
      - **eol**:
        - **column**: End Of Life
        - **regex**: `^(EOL\s*)?(?P<value>.+)$`
