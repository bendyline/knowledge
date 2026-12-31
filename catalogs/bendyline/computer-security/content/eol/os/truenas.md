---
id: "eol-truenas"
title: "TrueNAS end-of-life and support dates"
aliases:
  - "TrueNAS"
  - "truenas"
eol:
  product: "truenas"
  category: "os"
---

# TrueNAS end-of-life and support dates

> [TrueNAS](https://www.truenas.com/) is a family of enterprise network-attached storage (NAS)
> products developed by iXsystems Inc. based on Debian. TrueNAS is released in two editions:
> Enterprise and Community Edition.

Historically, iXsystems provides a FreeBSD-based TrueNAS Core but it's discontinued and entered into maintenance mode.
TrueNAS Scale, a Debian-based OS was released in 2022 and is the only actively maintained offering going forward. In January
2025, iXsystems announced that TrueNAS Scale reached full feature parity with Core, and renamed TrueNAS Scale as "Community Edition"

Releases of TrueNAS get a development codename ("Goldeye") and are versioned by the year and month of delivery —
for example, TrueNAS 25.10 was released in Oct 2025.

The support policy is not documented, but based on the
[software status page](https://www.truenas.com/docs/softwarestatus/), only the two most recent releases
are actively maintained. The policy is the same for both editions: the Enterprise edition adds features and
a support SLA on top of the same releases.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Codename | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 27 |  |  | 2026-12-08 | No | 27.0.0 | 2026-12-08 | <https://www.truenas.com/docs/scale/27/gettingstarted/versionnotes/#27.0.0> |
| 25.10 | \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_) | Goldeye | 2025-10-28 | No | 25.10.10 | 2026-12-22 | <https://www.truenas.com/docs/scale/25.10/gettingstarted/versionnotes/> |
| 25.04 | \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_) | Fangtooth | 2025-04-15 | 2025-10-30 | 25.04.2.6 | 2025-10-30 | <https://www.truenas.com/docs/scale/25.04/gettingstarted/scalereleasenotes/> |
| 24.10 | \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_) | Electric Eel | 2024-10-29 | 2025-08-07 | 24.10.2.4 | 2025-08-07 | <https://www.truenas.com/docs/scale/24.10/gettingstarted/scalereleasenotes/> |
| 24.04 | \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_) | Dragonfish | 2024-04-23 | Yes | 24.04.2.5 | 2024-11-08 | <https://www.truenas.com/docs/scale/24.04/gettingstarted/scalereleasenotes/> |
| 23.10 | \_\_RELEASE_CYCLE\_\_ (\_\_CODENAME\_\_) | Cobia | 2023-10-24 | Yes | 23.10.2 | 2024-02-22 | <https://www.truenas.com/docs/scale/23.10/gettingstarted/scalereleasenotes/> |

## Product details

- **addedAt**: 2026-08-23
- **category**: os
- **tags**: linux-distribution
- **iconSlug**: truenas
- **permalink**: /truenas
- **versionCommand**: cat /etc/os-release
- **releasePolicyLink**: <https://www.truenas.com/docs/software-status/>

### Auto

- **methods**:
  - xml_versions: <https://www.truenas.com/docs/software-status/>; **features**: html5lib; **selector**: div.major-version-content.truenas-downloads-major-version-content dt; **date**: `span.gdoc-props__tag:not(.note)`
    - **name**:
      - **selector**: `a.gdoc-props__title`
      - **regex**: `^(?P<value>\d+\.\d+(?:\.\d+){0,2})$`
