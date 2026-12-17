---
id: "eol-cos"
title: "Google Container-Optimized OS (COS) end-of-life and support dates"
aliases:
  - "Google Container-Optimized OS (COS)"
  - "cos"
  - "google-cos"
  - "container-optimized-os"
eol:
  product: "cos"
  category: "os"
---

# Google Container-Optimized OS (COS) end-of-life and support dates

> [Google Container-Optimized OS (COS)](https://docs.cloud.google.com/container-optimized-os/docs/concepts/features-and-benefits)
> is an operating system image for [GCP Compute Engine VMs](https://cloud.google.com/compute) which
> is optimized for running Docker containers. It is maintained by Google and is based on the open
> source [Chromium OS](https://www.chromium.org/chromium-os) project.

## Support policy

Container-Optimized OS is tested and qualified for running various container workloads on Google
Cloud. It is actively patched with security updates (CVEs) and bug-fixes to address issues that
impact Google Cloud users. Users get access to these fixes via image releases in the `cos-cloud`
project.

Container-Optimized OS image support is available for Long-Term Supported (LTS) family of images in
the `cos-cloud` project. A description of available image families is available at the
[Versioning Scheme](https://docs.cloud.google.com/container-optimized-os/docs/concepts/versioning#image_families)
doc. The following support commitment applies only to the LTS family of images.

## Support duration

Approximately twice each year, the Container-Optimized OS team releases a Long-Term Supported (LTS)
milestone on its `cos-[MILESTONE]-lts` and `cos-arm64-[MILESTONE]-lts` image families. Once a
milestone is introduced on the LTS families, it is supported for **2 years**.

During this support window:

- The milestone is actively patched for any critical bugs.
- The milestone is actively scanned for security vulnerabilities, and security fixes are applied regularly.
- New releases containing high-priority bug and security fixes are released on-demand.
- New releases containing medium and low-priority bug and security fixes are released every 3
  months.
- To maintain stability, no new breaking features are introduced.
- All changes in the image are documented on a dedicated [release notes](https://docs.cloud.google.com/container-optimized-os/docs/release-notes)
  page.

## Deprecation

At the end of a milestone's support window, the corresponding `cos-[MILESTONE]-lts` and
`cos-arm64-[MILESTONE]-lts` families are deprecated. Specifically, the [DEPRECATED flag](https://docs.cloud.google.com/compute/docs/reference/rest/v1/images/deprecate)
is set on images in that milestone and those images stop appearing in the active list of images in
the `cos-cloud` project.

{: .warning}

> Any [Image Family API](https://docs.cloud.google.com/compute/docs/reference/rest/v1/images/getFromFamily)
> references to the deprecated image family will return errors and break any workflows depending on
> it. You should not use this API to create production instances.

Deprecated images are still accessible and usable when accessed directly by name using the
[`images get API`](https://docs.cloud.google.com/compute/docs/reference/rest/v1/images/get).
However, any issues with those images might not be fixed or will only be fixed in newer milestones.
Issues reported against deprecated images may be fixed only in newer image milestones.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support Status | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| cos-133 | 2026-09-28 | Yes | 2028-11-01 | cos-133-19999-372-19 | 2026-12-07 |
| cos-129 | 2026-05-21 | Yes | 2028-07-01 | cos-129-19506-739-12 | 2026-12-07 |
| cos-125 | 2025-10-09 | Yes | 2028-02-01 | cos-125-19216-903-17 | 2026-12-07 |
| cos-121 | 2025-04-14 | Yes | 2027-03-01 | cos-121-18867-757-13 | 2026-12-07 |
| cos-117 | 2024-10-02 | Yes | 2026-09-01 | cos-117-18613-767-2 | 2026-09-28 |
| cos-113 | 2024-04-15 | Yes | 2026-03-01 | cos-113-18244-582-104 | 2026-05-12 |
| cos-109 | 2023-09-27 | Yes | 2025-09-01 | cos-109-17800-570-50 | 2025-09-24 |
| cos-105 | 2023-04-03 | Yes | 2025-03-01 | cos-105-17412-535-98 | 2025-03-31 |
| cos-101 | 2022-09-15 | Yes | 2024-10-01 | cos-101-17162-528-64 | 2024-10-21 |
| cos-97 | 2022-03-29 | Yes | 2024-04-01 | cos-97-16919-450-41 | 2024-03-27 |
| cos-93 | 2021-10-18 | Yes | 2023-10-01 | cos-93-16623-461-42 | 2023-10-24 |
| cos-89 | 2021-04-07 | Yes | 2023-03-01 | cos-89-16108-798-22 | 2023-04-03 |
| cos-85 | 2020-09-24 | Yes | 2022-09-01 | cos-85-13310-1498-13 | 2022-08-22 |
| cos-81 | 2020-03-27 | Yes | 2022-01-10 | cos-81-12871-1317-8 | 2022-01-10 |
| cos-77 | 2019-09-27 | Yes | 2021-04-01 | cos-77-12371-1109-0 | 2021-01-11 |
| cos-73 | 2019-03-25 | Yes | 2020-06-01 | cos-73-11647-656-0 | 2020-09-05 |
| cos-69 | 2018-09-18 | Yes | 2019-12-01 | cos-69-10895-385-0 | 2019-10-08 |

Changelog link template: `https://cloud.google.com/container-optimized-os/docs/release-notes/m{{'__RELEASE_CYCLE__'|split:'-'|last}}`

## Product details

- **addedAt**: 2022-11-14
- **category**: os
- **tags**: google
- **iconSlug**: googlecloud
- **permalink**: /cos
- **versionCommand**: cat /etc/os-release /etc/lsb-release
- **releasePolicyLink**: <https://docs.cloud.google.com/container-optimized-os/docs/resources/support-policy>
- **releaseLabel**: \{\{'\_\_RELEASE_CYCLE\_\_' \| split:'-' \| last\}\}
- **eolColumn**: Support Status

### Alternate urls

- /google-cos
- /container-optimized-os

### Identifiers

- **cpe**: `cpe:2.3:o:google:container-optimized_os`
- **cpe**: `cpe:/o:google:container-optimized_os`

### Auto

- **methods**:
  - **cos**: <https://docs.cloud.google.com/container-optimized-os/docs/release-notes/>
  - release_table: <https://docs.cloud.google.com/container-optimized-os/docs/release-notes/#Current>; **selector**: #Current \~ table
    - **fields**:
      - **releaseCycle**:
        - **column**: OS version
        - **regex**: ^COS (?P\<value\>\\d+) LTS\$
        - **template**: `cos-{{value}}`
      - **eol**:
        - **column**: End of support
        - **regex**: ^(?P\<month\>\\w+) (?P\<year\>\\d\{4\})\$
        - **template**: \{\{month\}\} 1 \{\{year\}\}
  - release_table: <https://docs.cloud.google.com/container-optimized-os/docs/release-notes/#Archived>; **selector**: #Archived \~ table
    - **fields**:
      - **releaseCycle**:
        - **column**: OS version
        - **regex**: ^COS (?P\<value\>\\d+) LTS\$
        - **template**: `cos-{{value}}`
      - **eol**:
        - **column**: Deprecation date
        - **regex**: ^(?P\<month\>\\w+) (?P\<year\>\\d\{4\})\$
        - **template**: \{\{month\}\} 1 \{\{year\}\}
