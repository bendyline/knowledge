---
id: "eol-red-hat-ansible-automation-platform"
title: "Red Hat Ansible Automation Platform end-of-life and support dates"
aliases:
  - "Red Hat Ansible Automation Platform"
  - "red-hat-ansible-automation-platform"
  - "ansible-automation-platform"
  - "aap"
eol:
  product: "red-hat-ansible-automation-platform"
  category: "server-app"
---

# Red Hat Ansible Automation Platform end-of-life and support dates

> [Red hat Ansible Automation Platform](https://www.redhat.com/en/technologies/management/ansible) is a software that enables organizations to automate IT processes in enterprise environments
> and uses a subscription-based pricing model with annual licensing fees determined by the number of nodes managed.
> The platform includes a controller with a web console and REST API, analytics, Execution Environments, role-based access control (RBAC),
> a multi-playbook workflow builder and visualizer, logging & auditing and integrates in existing authentication sources.

The product life cycle for Red Hat Ansible Automation Platform is divided into three phases of maintenance:
**Full Support**, **Maintenance Support 1** and **Maintenance Support 2**.

The **Full Support** phase begins at the GA/release.
During the Full Support Phase, Qualified critical security fixes, Critical **and** important severity issue fixes will be released as they become available;
as well as fixes to _Security Errata_ ([RHEA][DEFINITION]) and _Bug Fix Errata_ ([RHBAs][DEFINITION]).
Software Enhancements and new features are released when made available.

The **Maintenance Support 1** phase starts after the Full Support phase.
During this phase, Qualified critical security fixes, Critical severity issue fixes will be released as they become available;
as well as fixes to _Security Errata_ ([RHEA][DEFINITION]) and _Bug Fix Errata_ ([RHBAs][DEFINITION]).
Software Enhancements or new features are not part of this Life Cycle phase.

The **Maintenance Support 2** phase starts after the Maintenance Support 1 phase.
Qualified critical security fixes and fixes to _Security Errata_ ([RHEA][DEFINITION]) are released as they become available.
Bug fixes by severity or _Bug Fix Errata_ ([RHBAs][DEFINITION]) are not part of this Life Cycle phase; neither are Software Enhancements nor new features.

The Ansible Automation Platform consists of multiple major services, each with their own versions.



The latest version for each component can be found in the release notes under the _Patch releases_ section.

[DEFINITION]: https://access.redhat.com/articles/explaining_redhat_errata

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | General Availability | Full Support | Maintenance Support 1 | Maintenance Support 2 | Changelog | ansibleCoreVersion | aapPLatformUIVersion | automationControllerVersion | automationHubVersion | eventDrivenAnsibleVersion | platformGatewayVersion |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2.6 | 2025-10-01 | 2026-10-01 | 2027-10-01 | 2028-10-01 | <https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.6/html/release_notes/patch_releases> | 2.16 | 2.6.1 | 4.7.10 | 4.11.7 | 1.2.7 | 2.6.20251001 |
| 2.5 | 2024-09-30 | 2025-10-02 | 2026-10-02 | 2027-10-02 | <https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.5/html/release_notes/patch_releases> | 2.16 | 1.1 | 4.6.27 | 4.10.13 | 1.1.17 | N/A |
| 2.4 | 2023-06-27 | 2024-10-01 | 2025-10-01 | 2026-06-30 | <https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.4/html/red_hat_ansible_automation_platform_release_notes/asynchronous_updates> | 2.15 | N/A | 4.5.30 | 4.9.5 | 1.0.8 | N/A |
| 2.3 | 2022-11-29 | 2023-06-30 | 2023-11-29 | 2024-05-31 | <https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.3/html/red_hat_ansible_automation_platform_release_notes/platform-introduction#whats-included> | 2.14 | N/A | 4.3 | 4.6 | N/A | N/A |

## Product details

- **addedAt**: 2026-03-07
- **category**: server-app
- **tags**: red-hat
- **iconSlug**: redhat
- **permalink**: /red-hat-ansible-automation-platform
- **releasePolicyLink**: <https://access.redhat.com/support/policy/updates/ansible-automation-platform>
- **eoasColumn**: Full Support
- **eolColumn**: Maintenance Support 1
- **eoesColumn**: Maintenance Support 2
- **latestColumn**: false
- **releaseDateColumn**: General Availability

### Alternate urls

- /ansible-automation-platform
- /aap

### Custom fields

- **name**: ansibleCoreVersion; **display**: api-only; **label**: Ansible-Core version
- **name**: aapPLatformUIVersion; **display**: api-only; **label**: Ansible Automation Platform UI version
- **name**: automationControllerVersion; **display**: api-only; **label**: Automation Controller version
- **name**: automationHubVersion; **display**: api-only; **label**: Automation Hub version
- **name**: eventDrivenAnsibleVersion; **display**: api-only; **label**: Event-Driven Ansible version
- **name**: platformGatewayVersion; **display**: api-only; **label**: Platform Gateway version

### Identifiers

- **cpe**: `cpe:/a:redhat:ansible_automation_platform`
- **cpe**: `cpe:2.3:a:redhat:ansible_automation_platform`
