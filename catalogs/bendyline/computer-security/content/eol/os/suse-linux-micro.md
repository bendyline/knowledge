---
id: "eol-suse-linux-micro"
title: "SUSE Linux Micro end-of-life and support dates"
aliases:
  - "SUSE Linux Micro"
  - "suse-linux-micro"
  - "sl-micro"
eol:
  product: "suse-linux-micro"
  category: "os"
---

# SUSE Linux Micro end-of-life and support dates

> [SUSE Linux Micro](https://www.suse.com/products/micro/), formerly known as SUSE Linux Enterprise Micro,
> is a commercial lightweight OS for edge computing and containerized and virtual workloads.

SUSE Linux Micro is included as part of the SUSE Rancher Prime, SUSE Rancher Suite and SUSE Virtualization products.
Each minor version is supported for four years.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | General Support | Changelog |
| --- | --- | --- | --- |
| 6.2 | 2025-11-04 | 2029-11-30 | <https://documentation.suse.com/releasenotes/sle-micro/html/releasenotes_sle-micro_6.2/> |
| 6.1 | 2024-11-26 | 2028-11-30 | <https://www.suse.com/releasenotes/x86_64/SL-Micro/6.1/> |
| 6.0 | 2024-06-06 | 2028-06-30 | <https://www.suse.com/releasenotes/x86_64/SL-Micro/6.0/> |
| 5.5 | 2023-10-12 | 2027-10-31 | <https://www.suse.com/releasenotes/x86_64/SLE-Micro/5.5/> |
| 5.4 | 2023-04-20 | 2027-04-30 | <https://www.suse.com/releasenotes/x86_64/SLE-Micro/5.4/> |
| 5.3 | 2022-10-25 | 2026-10-30 | <https://www.suse.com/releasenotes/x86_64/SLE-Micro/5.3/> |
| 5.2 | 2022-04-14 | 2026-04-30 | <https://www.suse.com/releasenotes/x86_64/SLE-Micro/5.2/> |
| 5.1 | 2021-10-26 | 2025-10-31 | <https://www.suse.com/releasenotes/x86_64/SLE-Micro/5.1/> |
| 5.0 | 2021-03-30 | 2022-03-31 | <https://www.suse.com/releasenotes/x86_64/SLE-Micro/5.0/> |

Changelog link template: `https://www.suse.com/releasenotes/x86_64/SL-Micro/__RELEASE_CYCLE__/`

## Product details

- **addedAt**: 2025-09-09
- **category**: os
- **tags**: linux-distribution suse
- **iconSlug**: suse
- **permalink**: /suse-linux-micro
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://www.suse.com/lifecycle>
- **latestColumn**: false
- **eolColumn**: General Support

### Alternate urls

- /sl-micro

### Identifiers

- **cpe**: `cpe:/o:suse:linux_enterprise_micro`
- **cpe**: `cpe:2.3:o:suse:linux_enterprise_micro`

### Auto

- **methods**:
  - release_table: <https://www.suse.com/lifecycle/>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Service Pack Release
        - **regex**: SUSE Linux Micro (?P\<value\>\\d+\\.\\d+)
      - **releaseDate**: FCS Date
      - **eol**: General Ends
