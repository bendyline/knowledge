---
id: "eol-netapp-ontap"
title: "NetApp ONTAP end-of-life and support dates"
aliases:
  - "NetApp ONTAP"
  - "netapp-ontap"
  - "ontap"
  - "ontap-os"
eol:
  product: "netapp-ontap"
  category: "os"
---

# NetApp ONTAP end-of-life and support dates

> [NetApp ONTAP](https://docs.netapp.com/us-en/netapp-solutions-containers/openshift/os-netapp-ontap.html#netapp-platforms) is a storage operating system designed for managing and protecting data across hybrid cloud environments.
> It offers features like data protection, storage efficiency, and seamless scalability.

NetApp typically provides major releases of ONTAP twice per year.
Each release is supported for 3 years (Full support), with technical support, root cause analysis, security vulnerability evaluation, BlueXP Digital Advisor, documentation, software available online and service Updates (P-releases).

Following the full support phase, there is also 2 years of limited support and 3 years of self-service support.
Given those do not provide any software update, they are not documented on this page and versions in those phases are considered EOL.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Full Support |
| --- | --- | --- |
| 9.19.1 | 2026-07-01 | 2029-07-31 |
| 9.18.1 | 2026-02-04 | 2029-01-31 |
| 9.17.1 | 2026-01-15 | 2028-09-30 |
| 9.16.1 | 2025-01-01 | 2028-02-26 |
| 9.15.1 | 2024-05-01 | 2027-07-31 |
| 9.14.1 | 2024-01-01 | 2027-01-31 |
| 9.13.1 | 2023-06-01 | 2026-06-30 |
| 9.12.1 | 2023-02-01 | 2026-02-28 |
| 9.11.1 | 2022-07-01 | 2025-07-31 |
| 9.10.1 | 2022-01-01 | 2025-01-31 |
| 9.9.1 | 2021-06-01 | 2024-06-30 |
| 9.8 | 2020-10-01 | 2023-12-31 |
| 9.7 | 2019-11-01 | 2023-07-31 |
| 9.6 | 2019-05-01 | 2022-06-30 |
| 9.5 | 2018-11-01 | 2022-01-31 |
| 9.4 | 2018-06-28 | 2019-06-30 |
| 9.3 | 2018-01-11 | 2021-01-31 |
| 9.2 | 2017-06-29 | 2018-07-31 |
| 9.1 | 2017-01-12 | 2020-01-31 |
| 9.0 | 2016-09-01 | 2017-12-31 |

Changelog link template: `https://docs.netapp.com/us-en/ontap/release-notes/whats-new-{{'__RELEASE_CYCLE__'|replace:'.',''}}.html`

## Product details

- **addedAt**: 2025-04-14
- **category**: os
- **tags**: netapp
- **iconSlug**: netapp
- **permalink**: /netapp-ontap
- **versionCommand**: system-get-version
- **releasePolicyLink**: <https://mysupport.netapp.com/site/info/version-support>
- **eolColumn**: Full Support
- **latestColumn**: false

### Alternate urls

- /ontap
- /ontap-os

### Auto

- **methods**:
  - release_table: <https://kb.netapp.com/on-prem/ontap/Ontap_OS/OS-KBs/What_are_the_ONTAP_Software_Version_Support_dates>; rows_selector: tbody tr\:first-child
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>9\.\d+(?:\.1)?)$`
      - **eol**: End of Full Support
  - release_table: <https://kb.netapp.com/on-prem/ontap/Ontap_OS/OS-KBs/What_are_the_ONTAP_Software_Version_Support_dates>; rows_selector: tbody tr\:not(\:first-child)
    - **fields**:
      - **releaseCycle**:
        - **column**: Product
        - **regex**: `^(?P<value>9\.\d+(?:\.1)?)$`
      - **eol**: Version
