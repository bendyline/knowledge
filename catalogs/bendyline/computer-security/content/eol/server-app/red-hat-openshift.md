---
id: "eol-red-hat-openshift"
title: "Red Hat OpenShift end-of-life and support dates"
aliases:
  - "Red Hat OpenShift"
  - "red-hat-openshift"
  - "openshift"
  - "rh-openshift"
eol:
  product: "red-hat-openshift"
  category: "server-app"
---

# Red Hat OpenShift end-of-life and support dates

> [OpenShift](https://www.redhat.com/en/technologies/cloud-computing/openshift) is a family of
> containerization software products developed by Red Hat. Its flagship product is the OpenShift
> Container Platform — a hybrid cloud platform as a service built around Linux containers
> orchestrated and managed by Kubernetes on a foundation of Red Hat Enterprise Linux.

Red Hat provides three different phases of support: Full Support, Maintenance Support and Extended
Update Support.

The **Full Support** phase begins at the GA/release of the minor version and ends after a 6-month
period OR 90 days after the GA of the superseding minor release, whichever is later. During the Full
Support Phase, qualified Critical and Important Security Advisories ([RHSAs][DEFINITION]) and Urgent
and Selected High Priority Bug Fix Advisories ([RHBAs][DEFINITION]) will be released as they become
available; all other available fix and qualified patches may be released via periodic updates.

The **Maintenance Support** phase starts after the Full Support phase for the respective minor
version and ends at 18 months after GA. During the Maintenance Support phase, qualified Critical and
Important Security Advisories (RHSAs) and Urgent and Selected High Priority Bug Fix Advisories
(RHBAs) may be released as they become available. Other Bug Fix and Enhancement Advisories
([RHEA][DEFINITION]) may be released at Red Hat’s discretion, but should not be expected.

The **Extended Update Support** phase starts after the Full Support phase for even numbered minor
releases (e.g. 4.8, 4.10, 4.12). In addition to the full support and maintenance support phases,
which also apply to EUS releases, upgrades between EUS releases will cause fewer reboots of nodes.
This was the only benefit of EUS releases before version 4.12. Starting from 4.12, Red Hat will
additionally include a six-month EUS phase. The EUS phase will follow the maintenance phase for
the given release (18 months from GA date). This results in a total support time of 24 months for
EUS releases.

[DEFINITION]: https://access.redhat.com/articles/explaining_redhat_errata

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Full Support | Maintenance Support | Extended Update Support | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- | --- |
| 5.0 | 2026-11-03 | 2027-11-30 | 2028-11-30 |  | 5.0.3 | 2026-11-30 |
| 4.22 | 2026-06-09 | 2026-12-31 | 2027-12-31 | 2028-06-30 | 4.22.24 | 2026-11-30 |
| 4.21 | 2026-02-03 | 2026-09-09 | 2027-08-03 |  | 4.21.44 | 2026-11-30 |
| 4.20 | 2025-10-21 | 2026-05-03 | 2027-04-21 | 2027-10-21 | 4.20.48 | 2026-12-01 |
| 4.19 | 2025-06-17 | 2026-01-21 | 2026-12-17 |  | 4.19.55 | 2026-11-09 |
| 4.18 | 2025-02-25 | 2025-09-17 | 2026-08-25 | 2027-02-25 | 4.18.61 | 2026-12-03 |
| 4.17 | 2024-10-01 | 2025-05-25 | 2026-04-01 |  | 4.17.60 | 2026-11-11 |
| 4.16 | 2024-06-27 | 2025-01-01 | 2025-12-27 | 2026-06-27 | 4.16.76 | 2026-12-03 |
| 4.15 | 2024-02-27 | 2024-09-27 | 2025-08-27 |  | 4.15.71 | 2026-11-11 |
| 4.14 | 2023-10-31 | 2024-05-27 | 2025-05-01 | 2025-10-31 | 4.14.79 | 2026-12-03 |
| 4.13 | 2023-05-17 | 2024-01-31 | 2024-11-17 |  | 4.13.73 | 2026-11-11 |
| 4.12 | 2023-01-17 | 2023-08-17 | 2024-07-17 | 2025-01-17 | 4.12.104 | 2026-12-03 |
| 4.11 | 2022-08-10 | 2023-04-17 | 2024-02-10 |  | 4.11.59 | 2024-03-27 |
| 4.10 | 2022-03-10 | 2022-11-10 | 2023-09-10 |  | 4.10.67 | 2023-09-06 |
| 4.9 | 2021-10-18 | 2022-06-10 | 2023-04-18 |  | 4.9.59 | 2023-04-05 |
| 4.8 | 2021-07-27 | 2022-01-27 | 2023-01-27 | 2023-04-27 | 4.8.57 | 2023-01-25 |
| 4.7 | 2021-02-24 | 2021-10-27 | 2022-08-24 |  | 4.7.60 | 2022-11-10 |
| 4.6 | 2020-11-09 | 2021-03-24 | 2022-10-27 |  | 4.6.62 | 2022-11-10 |
| 4.5 | 2020-07-16 | 2020-11-27 | 2021-07-27 |  | 4.5.41 | 2021-06-30 |
| 4.4 | 2020-05-18 | 2020-08-13 | 2021-02-24 |  | 4.4.33 | 2021-02-02 |
| 4.3 | 2020-02-12 | 2020-06-05 | 2020-10-27 |  | 4.3.40 | 2020-10-20 |
| 4.2 | 2019-10-29 | 2020-02-23 | 2020-07-13 |  | 4.2.36 | 2020-07-01 |
| 4.1 | 2019-06-18 | 2019-11-16 | 2020-05-05 |  | 4.1.41 | 2020-04-22 |

Changelog link template: `https://docs.redhat.com/en/documentation/openshift_container_platform/__RELEASE_CYCLE__/html/release_notes/ocp-{{"__RELEASE_CYCLE__"| replace:'.','-'}}-release-notes`

## Product details

- **addedAt**: 2023-03-24
- **category**: server-app
- **tags**: red-hat
- **iconSlug**: redhatopenshift
- **permalink**: /red-hat-openshift
- **versionCommand**: oc version
- **releasePolicyLink**: <https://access.redhat.com/support/policy/updates/openshift>
- **eoasColumn**: Full Support
- **eolColumn**: Maintenance Support
- **eoesColumn**: Extended Update Support

### Alternate urls

- /openshift
- /rh-openshift

### Identifiers

- **repology**: openshift
- **cpe**: `cpe:/a:redhat:openshift`
- **cpe**: `cpe:2.3:a:redhat:openshift`

### Auto

- **methods**:
  - **red-hat-openshift**: <https://github.com/openshift/openshift-docs.git>
