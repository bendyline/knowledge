---
id: "eol-ansible"
title: "Ansible end-of-life and support dates"
aliases:
  - "Ansible"
  - "ansible"
eol:
  product: "ansible"
  category: "app"
---

# Ansible end-of-life and support dates

> [Ansible](https://www.ansible.com/) is an open-source software provisioning, configuration
> management and application-deployment tool enabling infrastructure as code. `ansible` extends the
> basic `ansible-core` with additional modules by delivering several collections in an
> easy-to-consume PyPI package.

The `ansible` community package typically gets 2 major releases every year. A new minor version is
released every 4 weeks. Maintenance fixes are guaranteed for only the latest major release.

See the [Ansible Roadmap](https://docs.ansible.com/projects/ansible/devel/roadmap/ansible_roadmap_index.html)
for upcoming release details.

## [Compatibility](https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date | Changelog | ansibleCoreVersion | pythonVersionsControlNode | pythonVersionsManagedNode | powershellVersionsManagedNode |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 15 | 2026-11-17 | No | 15.1.0 | 2026-12-01 | <https://github.com/ansible-community/ansible-build-data/blob/main/15/CHANGELOG-v15.rst> | 2.22 | 3.13 - 3.15 | 3.9 - 3.15 | 5.1 - 7 |
| 14 | 2026-06-02 | 2026-12-01 | 14.7.0 | 2026-12-01 | <https://github.com/ansible-community/ansible-build-data/blob/main/14/CHANGELOG-v14.rst> | 2.21 | 3.12 - 3.14 | 3.9 - 3.14 | 5.1 - 7 |
| 13 | 2025-11-19 | 2026-06-18 | 13.8.0 | 2026-06-18 | <https://github.com/ansible-community/ansible-build-data/blob/main/13/CHANGELOG-v13.rst> | 2.20 | 3.12 - 3.14 | 3.9 - 3.14 | 5.1 |
| 12 | 2025-09-09 | 2025-12-09 | 12.3.0 | 2025-12-09 | <https://github.com/ansible-community/ansible-build-data/blob/main/12/CHANGELOG-v12.rst> | 2.19 | 3.11 - 3.13 | 3.8 - 3.13 | 5.1 |
| 11 | 2024-11-19 | 2025-12-09 | 11.13.0 | 2025-12-09 | <https://github.com/ansible-community/ansible-build-data/blob/main/11/CHANGELOG-v11.rst> | 2.18 | 3.11 - 3.13 | 3.8 - 3.13 | 5.1 |
| 10 | 2024-06-04 | 2024-12-03 | 10.7.0 | 2024-12-03 | <https://github.com/ansible-community/ansible-build-data/blob/main/10/CHANGELOG-v10.rst> | 2.17 | 3.10 - 3.12 | 3.7 - 3.12 | 3 - 5.1 |
| 9 | 2023-11-21 | 2024-12-03 | 9.13.0 | 2024-12-03 | <https://github.com/ansible-community/ansible-build-data/blob/main/9/CHANGELOG-v9.rst> | 2.16 | 3.10 - 3.12 | 2.7 / 3.6 - 3.12 | 3 - 5.1 |
| 8 | 2023-05-30 | 2023-12-06 | 8.7.0 | 2023-12-06 | <https://github.com/ansible-community/ansible-build-data/blob/main/8/CHANGELOG-v8.rst> | 2.15 | 3.9 - 3.11 | 2.7 / 3.5 - 3.11 | 3 - 5.1 |
| 7 | 2022-11-22 | 2023-06-22 | 7.7.0 | 2023-06-22 | <https://github.com/ansible-community/ansible-build-data/blob/main/7/CHANGELOG-v7.rst> | 2.14 | 3.9 - 3.11 | 2.7 / 3.5 - 3.11 | 3 - 5.1 |
| 6 | 2022-06-21 | 2022-12-06 | 6.7.0 | 2022-12-06 | <https://github.com/ansible-community/ansible-build-data/blob/main/6/CHANGELOG-v6.rst> | 2.13 | 3.8 - 3.10 | 2.7 / 3.5 - 3.10 | 3 - 5.1 |
| 5 | 2021-12-02 | 2022-06-08 | 5.10.0 | 2022-06-28 | <https://github.com/ansible-community/ansible-build-data/blob/main/5/CHANGELOG-v5.rst> | 2.12 | 3.8 - 3.10 | 2.6 - 2.7 / 3.5 - 3.10 | 3 - 5.1 |
| 4 | 2021-05-18 | 2021-12-14 | 4.10.0 | 2021-12-14 | <https://github.com/ansible-community/ansible-build-data/blob/main/4/CHANGELOG-v4.rst> | 2.11 | 2.7 / 3.5 - 3.9 | 2.6 - 2.7 / 3.5 - 3.9 | 3 - 5.1 |
| 3 | 2021-02-18 | 2021-05-11 | 3.4.0 | 2021-05-11 | <https://github.com/ansible-community/ansible-build-data/blob/main/3/CHANGELOG-v3.rst> | 2.10 | 2.7 / 3.5 - 3.9 | 2.6 - 2.7 / 3.5 - 3.9 | 3 - 5.1 |
| 2.10 | 2020-09-22 | 2021-02-09 | 2.10.7 | 2021-02-09 | <https://github.com/ansible-community/ansible-build-data/blob/main/2.10/CHANGELOG-v2.10.rst> | 2.10 | 2.7 / 3.5 - 3.9 | 2.6 - 2.7 / 3.5 - 3.9 | 3 - 5.1 |
| 2.9 | 2019-10-31 | 2022-05-23 | 2.9.27 | 2021-10-11 | <https://github.com/ansible/ansible/blob/stable-2.9/changelogs/CHANGELOG-v2.9.rst> | 2.9 | 2.7 / 3.5 - 3.8 | 2.6 - 2.7 / 3.5 - 3.8 | 3 - 5.1 |

Changelog link template: `https://github.com/ansible-community/ansible-build-data/blob/main/__RELEASE_CYCLE__/CHANGELOG-v__RELEASE_CYCLE__.rst`

## Product details

- **addedAt**: 2021-08-15
- **category**: app
- **tags**: python-runtime red-hat
- **iconSlug**: ansible
- **permalink**: /ansible
- **versionCommand**: ansible-community --version
- **releasePolicyLink**: <https://docs.ansible.com/projects/ansible/devel/reference_appendices/release_and_maintenance.html>
- **eolColumn**: Supported

### Custom fields

- **name**: ansibleCoreVersion; **display**: api-only; **label**: ansible-core; **description**: ansible-core version; **link**: <https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs>
- **name**: pythonVersionsControlNode; **display**: api-only; **label**: Control node Python; **description**: Control node Python support; **link**: <https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs>
- **name**: pythonVersionsManagedNode; **display**: api-only; **label**: Managed node Python; **description**: Managed node Python support; **link**: <https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs>
- **name**: powershellVersionsManagedNode; **display**: api-only; **label**: Managed node PowerShell; **description**: Managed node PowerShell support; **link**: <https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html#ansible-community-changelogs>

### Identifiers

- **purl**: `pkg:pypi/ansible`
- **purl**: `pkg:deb/debian/ansible`
- **purl**: `pkg:apk/alpine/ansible`
- **purl**: `pkg:github/ansible/ansible`
- **repology**: ansible
- **cpe**: `cpe:2.3:a:redhat:ansible`

### Auto

- **methods**:
  - **pypi**: ansible
