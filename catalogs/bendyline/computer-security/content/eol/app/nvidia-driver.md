---
id: "eol-nvidia-driver"
title: "NVIDIA Driver end-of-life and support dates"
aliases:
  - "NVIDIA Driver"
  - "nvidia-driver"
eol:
  product: "nvidia-driver"
  category: "app"
---

# NVIDIA Driver end-of-life and support dates

> Nvidia designs graphics processing units (GPUs) for the gaming and professional markets, as well
> as system on a chip units (SoCs) for the mobile computing and automotive market. This page tracks
> Nvidia drivers, which provide support for their various GPU lineups and are [available for Windows,
> Linux, Solaris, and FreeBSD](https://www.nvidia.com/drivers/).

Nvidia drivers are released in various release branches, with varying support timelines and GPU support.

- 32-bit operating systems are [no longer supported.](https://nvidia.custhelp.com/app/answers/detail/a_id/4604)
  32-bit applications running on x86_64 are still supported.
- There is a well-defined release cadence and software lifecycle for [datacenter GPU drivers](https://docs.nvidia.com/datacenter/tesla/drivers/latest/index.html#lifecycle).
- A feature deprecation schedule is [available for Unix drivers](https://forums.developer.nvidia.com/t/unix-graphics-feature-deprecation-schedule/60588).

Since LTSB branches are also production branches, it may be listed as a production branch in driver
searches until the next driver branch is released. It is best to use the latest driver branch
supported by your hardware.

## GPU Support

GPUs supported by any given branch are dependent on the operating system.

- GKxxx ("Kepler") Desktop GPUs are supported on Windows and Linux via the `R470` [legacy driver
  series](https://nvidia.custhelp.com/app/answers/detail/a_id/5202/kw/kepler%20support) through
  September 2024.
- A list of [GPUs no longer supported on Windows](https://nvidia.custhelp.com/app/answers/detail/a_id/3473)
  is available.
- Usually on Linux driver support per branch is indicated by architecture, but on Windows only
  specific models are supported. For example, the R390 branch mainly existed simply to provide
  security updates to the Fermi architecture, but while on [Linux all Fermi GPUs were
  supported](https://us.download.nvidia.com/XFree86/Linux-x86_64/390.144/README/supportedchips.html),
  on Windows very [few specific GPUs were supported](https://uk.download.nvidia.com/Windows/Quadro_Certified/392.65/392.65-win10-quadro-release-notes.pdf).

## Cadence

The following table explains the release cadence and lifecycle for [datacenter GPU drivers](https://docs.nvidia.com/datacenter/tesla/drivers/latest/index.html#lifecycle):

|  | New Feature Branch (NFB) | Production Branch (PB) | Long Term Support Branch |
| --- | --- | --- | --- |
| Target Customers | Early adopters who want to evaluate new features | Use in production for enterprise/datacenter GPUs | Use in production for enterprise/datacenter GPUs and for customers looking for a longer cycle of support. |
| Major Release Cadence | At least once every 3 months | Twice a year. | At least once per hardware architecture. |
| Length of support | N/A | 1 year | 3 years |
| Minor release | N/A | Yes. Quarterly bug and security releases for 1 year. | Yes. Quarterly bug and security releases for 1 year. |

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | LTS | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| r620-linux | R620-Linux | 2026-11-04 | Yes | 2027-11-04 | 2029-11-04 | 620.70.10 | 2026-11-23 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-620-70-10/index.html> |
| r620-windows | R620-Windows | 2026-11-04 | Yes | 2027-11-04 | 2029-11-04 | 621.14 | 2026-11-04 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-620-70-06/index.html> |
| r615-windows | R615-Windows (NFB) | 2026-09-09 |  | Yes | 2027-09-09 | 616.92 | 2026-09-09 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-615-71-09/index.html> |
| r615-linux | R615-Windows (NFB) | 2026-09-09 |  | Yes | 2027-09-09 | 615.71.10 | 2026-10-19 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-615-71-10/index.html> |
| r610-windows | R610-Windows (NFB) | 2026-08-03 |  | Yes | 2027-08-03 | 610.88 | 2026-08-03 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-610-57-04/index.html> |
| r610-linux | R610-Linux (NFB) | 2026-08-03 |  | Yes | 2027-08-03 | 610.57.04 | 2026-08-03 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-610-57-04/index.html> |
| r595-windows | R595-Windows (PB) | 2026-03-24 |  | 2027-03-24 | 2027-03-24 | 597.30 | 2026-10-22 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-595-112-07/index.html> |
| r595-linux | R595-Linux (PB) | 2026-03-24 |  | 2027-03-24 | 2027-03-24 | 595.112.13 | 2026-11-23 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-595-112-13/index.html> |
| r590-windows | R590-Windows (NFB) | 2025-12-22 |  | Yes | 2026-12-22 | 591.59 | 2025-12-22 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-590-48-01/index.html> |
| r590-linux | R590-Linux (NFB) | 2025-12-22 |  | Yes | 2026-12-22 | 590.48.01 | 2025-12-22 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-590-48-01/index.html> |
| r580-linux | R580-Linux | 2025-08-04 | Yes | 2026-08-04 | 2028-08-04 | 580.196.11 | 2026-11-23 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-580-196-11/index.html> |
| r580-windows | R580-Windows | 2025-06-03 | Yes | 2026-08-04 | 2028-08-04 | 582.99 | 2026-10-21 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-580-196-07/index.html> |
| r575-linux | R575-Linux (NFB) | 2025-06-03 |  | Yes | 2026-06-03 | 575.57.08 | 2025-06-03 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-575-57-08/index.html> |
| r575-windows | R575-Windows (NFB) | 2025-06-03 |  | Yes | 2026-06-03 | 576.57 | 2025-06-03 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-575-57-08/index.html> |
| r570-linux | R570-Linux (PB) | 2025-01-27 |  | 2026-01-27 | 2026-01-27 | 570.211.01 | 2026-01-13 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-570-211-01/index.html> |
| r570-windows | R570-Windows (PB) | 2025-01-27 |  | 2026-01-27 | 2026-01-27 | 573.76 | 2025-09-30 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-570-195-03/index.html> |
| r565-linux | R565-Linux (PB) | 2024-10-29 |  | 2025-10-01 | 2025-10-01 | 565.57.01 | 2024-10-29 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-565-57-01/index.html> |
| r565-windows | R565-Windows (PB) | 2024-10-22 |  | 2025-10-01 | 2025-10-01 | 566.03 | 2024-10-29 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-565-57-01/index.html> |
| r560-linux | R560-Linux (PB) | 2024-08-22 |  | 2025-08-22 | 2025-08-22 | 560.35.03 | 2024-08-22 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-560-35-03/index.html> |
| r560-windows | R560-Windows (PB) | 2024-07-30 |  | 2025-07-30 | 2025-07-30 | 560.94 | 2024-08-22 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-560-35-03/index.html> |
| r555-linux | R555-Linux (NFB) | 2024-06-04 |  | Yes | 2025-06-01 | 555.58.02 | 2024-07-01 | <https://www.nvidia.com/Download/driverResults.aspx/228410/> |
| r555-windows | R555-Windows (NFB) | 2024-06-04 |  | Yes | 2025-06-01 | 555.99 | 2024-06-04 | <https://www.nvidia.com/download/driverResults.aspx/228179/> |
| r550-linux | R550-Linux (PB) | 2024-02-23 |  | 2025-02-01 | 2025-04-17 | 550.163.01 | 2025-04-17 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-550-163-01/index.html> |
| r550-windows | R550-Windows (PB) | 2024-02-22 |  | 2025-02-01 | 2025-04-17 | 553.74 | 2025-04-17 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-550-163-01/index.html> |
| r545-linux | R545-Linux (NFB) | 2023-10-31 |  | Yes | 2024-10-01 | 545.29.06 | 2023-11-22 | <https://www.nvidia.com/download/driverResults.aspx/216530/> |
| r545-windows | R545-Windows (NFB) | 2023-10-17 |  | Yes | 2024-10-01 | 546.01 | 2023-10-31 | <https://www.nvidia.com/Download/driverResults.aspx/216365/> |
| r535-linux | R535-Linux | 2023-06-14 | Yes | 2024-06-01 | 2026-06-01 | 535.309.01 | 2026-04-28 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-535-309-01/index.html> |
| r535-windows | R535-Windows | 2023-05-30 | Yes | 2024-06-01 | 2026-06-01 | 539.72 | 2026-04-28 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-535-309-01/index.html> |
| r530-linux | R530-Linux (NFB) | 2023-03-23 |  | Yes | 2023-06-24 | 530.41.03 | 2023-03-23 | <https://www.nvidia.com/Download/driverResults.aspx/200481/> |
| r530-windows | R530-Windows (NFB) | 2023-02-28 |  | Yes | 2023-06-24 | 531.79 | 2023-05-02 | <https://www.nvidia.com/Download/driverResults.aspx/204772/> |
| r525-windows | R525-Windows (PB) | 2022-11-10 |  | 2023-12-01 | 2023-12-01 | 529.19 | 2023-10-31 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-525-147-05/index.html> |
| r525-linux | R525-Linux (PB) | 2022-11-10 |  | 2023-12-01 | 2023-12-01 | 525.147.05 | 2023-10-31 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-525-147-05/index.html> |
| r520-linux | R520-Linux (NFB) | 2022-10-12 |  | Yes | 2023-10-01 | 520.56.06 | 2022-10-07 | <https://download.nvidia.com/XFree86/Linux-x86_64/520.56.06/README/> |
| r515-windows | R515-Windows (PB) | 2022-05-11 |  | 2023-05-01 | 2023-05-01 | 518.03 | 2023-03-30 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-515-105-01/index.html> |
| r515-linux | R515-Linux (PB) | 2022-05-11 |  | 2023-05-01 | 2023-05-01 | 515.105.01 | 2023-03-30 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-515-105-01/index.html> |
| r510-windows | R510-Windows (PB) | 2022-01-14 |  | 2023-01-01 | 2023-01-01 | 514.08 | 2022-12-20 | <https://www.nvidia.com/download/driverResults.aspx/197675/> |
| r510-linux | R510-Linux (PB) | 2022-01-14 |  | 2023-01-01 | 2023-01-01 | 510.108.03 | 2022-11-22 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-510-108-03/index.html> |
| r495-linux | R495-Linux (NFB) | 2021-10-26 |  | Yes | 2022-10-12 | 495.46 | 2021-12-13 | <https://www.nvidia.com/Download/driverResults.aspx/184248/> |
| r495-windows | R495-Windows (NFB) | 2021-10-12 |  | Yes | 2022-01-14 | 497.29 | 2021-12-20 | <https://www.nvidia.com/Download/driverResults.aspx/184717/> |
| r470-linux | R470-Linux | 2021-07-19 | Yes | 2021-10-26 | 2024-07-20 | 470.256.02 | 2024-06-04 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-470-256-02/index.html> |
| r470-windows | R470-Windows | 2021-06-22 | Yes | 2021-09-20 | 2024-07-09 | 475.14 | 2024-07-09 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-475-14/> |
| r465-linux | R465-Linux (NFB) | 2021-04-19 |  | Yes | 2022-04-19 | 465.24.02 | 2021-04-19 | <https://download.nvidia.com/XFree86/Linux-x86_64/465.24.02/README/> |
| r460-linux | R460-Linux (PB) | 2021-01-07 |  | 2021-07-19 | 2022-01-01 | 460.106.00 | 2021-10-26 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-460-106-00/index.html> |
| r460-windows | R460-Windows (PB) | 2020-12-15 |  | 2021-06-23 | 2022-01-01 | 463.15 | 2021-10-26 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-460-106-00/index.html> |
| r450-windows | R450-Windows | 2020-06-24 | Yes | 2020-12-15 | 2023-07-01 | 454.23 | 2023-06-26 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-450-248-02/index.html> |
| r450-linux | R450-Linux | 2020-06-24 | Yes | 2020-10-07 | 2023-07-01 | 450.248.02 | 2023-06-26 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-450-248-02/index.html> |
| r418-windows | R418-Windows | 2019-02-04 | Yes | 2019-04-23 | 2022-03-01 | 427.45 | 2021-04-20 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-418-19702/> |
| r418-linux | R418-Linux | 2019-01-30 | Yes | 2019-03-20 | 2022-03-01 | 418.197.02 | 2021-04-19 | <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-418-19702/> |
| r390-windows | R390-Windows | 2018-01-08 | Yes | 2018-07-31 | 2021-10-26 | 392.68 | 2021-10-26 | <https://www.nvidia.com/download/driverResults.aspx/181267/> |
| r390-linux | R390-Linux | 2018-01-04 | Yes | 2018-03-10 | 2022-11-22 | 390.157 | 2022-11-22 | <https://www.nvidia.com/Download/driverResults.aspx/196214/> |

## Product details

- **addedAt**: 2021-09-02
- **category**: app
- **tags**: nvidia
- **iconSlug**: nvidia
- **permalink**: /nvidia
- **versionCommand**: nvidia-smi
- **releasePolicyLink**: <https://www.nvidia.com/drivers/>
- **LTSLabel**: \<abbr title='Long Term Support Branch'\>LTSB\</abbr\>
- **eoasColumn**: true

### Alternate urls

- /nvidia-driver

### Identifiers

- **cpe**: `cpe:2.3:a:nvidia:gpu_display_driver`

### Auto

- **methods**:
  - **nvidia-releases**: <https://docs.nvidia.com/datacenter/tesla/drivers/releases.json>
  - **declare**: nvidia-driver
    - **releases**:
      - **name**: r470-windows; **latest**: 475.14; **latestReleaseDate**: 2024-07-09; **link**: <https://docs.nvidia.com/datacenter/tesla/tesla-release-notes-475-14/>
      - **name**: r495-linux; **latest**: 495.46; **latestReleaseDate**: 2021-12-13; **link**: <https://www.nvidia.com/Download/driverResults.aspx/184248/>
      - **name**: r510-windows; **latest**: 514.08; **latestReleaseDate**: 2022-12-20; **link**: <https://www.nvidia.com/download/driverResults.aspx/197675/>
