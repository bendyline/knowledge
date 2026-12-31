---
id: "eol-linux-kernel"
title: "Linux Kernel end-of-life and support dates"
aliases:
  - "Linux Kernel"
  - "linux-kernel"
  - "linuxkernel"
eol:
  product: "linux-kernel"
  category: "os"
---

# Linux Kernel end-of-life and support dates

> The Linux kernel is a free and open-source, monolithic, modular, multitasking, Unix-like operating
> system kernel. Linux is deployed on a wide variety of computing systems, such as embedded devices,
> mobile devices (including Android), personal computers, servers, mainframes, and supercomputers.

There are several main categories into which kernel releases may fall:

- **Prepatch or "RC"** kernels are mainline kernel pre-releases that are mostly aimed at other
  kernel developers and Linux enthusiasts. They must be compiled from source and usually contain new
  features that must be tested before they can be put into a stable release.

- **Mainline** is the tree where all new features are introduced and where all the exciting new
  development happens. New mainline kernels are released every 9–10 weeks.

- **Stable** is labeled after each mainline kernel is released. Any bug fixes for a stable kernel
  are backported from the mainline tree and applied by a designated stable kernel maintainer.
  There are usually only a few bugfix kernel releases until next mainline kernel becomes available
  — unless it is designated a "long-term maintenance kernel." Stable kernel updates are released on
  an as-needed basis, usually once a week.

- **Long-term (LTS)** are usually several "long-term maintenance" kernel releases provided for
  backporting bugfixes for older kernel trees. Only important bugfixes are applied to
  such kernels, and they don't usually see very frequent releases, especially for older trees.

The "projected EOL" dates are not set in stone. Each new long-term kernel usually starts with only a
2-year projected EOL (as opposed to the 4 months of a non-LTS release) that can be extended further
if there is enough interest from the industry at large to [help support it](http://www.kroah.com/log/blog/2021/02/03/helping-out-with-lts-kernel-releases)
for a longer period of time.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 7.4 | 2026-12-20 |  | No | 7.4 | 2026-12-20 | <https://kernelnewbies.org/Linux_7.4> |
| 7.3 | 2026-10-18 | Yes | 2028-10-31 | 7.3.11 | 2026-12-23 | <https://kernelnewbies.org/Linux_7.3> |
| 7.2 | 2026-08-16 |  | 2026-11-01 | 7.2.15 | 2026-11-01 | <https://kernelnewbies.org/Linux_7.2> |
| 7.1 | 2026-06-14 |  | 2026-09-02 | 7.1.13 | 2026-09-02 | <https://kernelnewbies.org/Linux_7.1> |
| 7.0 | 2026-04-12 |  | 2026-06-27 | 7.0.14 | 2026-06-27 | <https://kernelnewbies.org/Linux_7.0> |
| 6.19 | 2026-02-08 |  | 2026-04-22 | 6.19.14 | 2026-04-22 | <https://kernelnewbies.org/Linux_6.19> |
| 6.18 | 2025-11-30 | Yes | 2028-12-31 | 6.18.71 | 2026-12-23 | <https://kernelnewbies.org/Linux_6.18> |
| 6.17 | 2025-09-28 |  | 2025-12-18 | 6.17.13 | 2025-12-18 | <https://kernelnewbies.org/Linux_6.17> |
| 6.16 | 2025-07-27 |  | 2025-10-12 | 6.16.12 | 2025-10-12 | <https://kernelnewbies.org/Linux_6.16> |
| 6.15 | 2025-05-25 |  | 2025-08-20 | 6.15.11 | 2025-08-20 | <https://kernelnewbies.org/Linux_6.15> |
| 6.14 | 2025-03-24 |  | 2025-06-10 | 6.14.11 | 2025-06-10 | <https://kernelnewbies.org/Linux_6.14> |
| 6.13 | 2025-01-19 |  | 2025-04-20 | 6.13.12 | 2025-04-20 | <https://kernelnewbies.org/Linux_6.13> |
| 6.12 | 2024-11-17 | Yes | 2028-12-31 | 6.12.124 | 2026-12-30 | <https://kernelnewbies.org/Linux_6.12> |
| 6.11 | 2024-09-15 |  | 2024-12-05 | 6.11.11 | 2024-12-05 | <https://kernelnewbies.org/Linux_6.11> |
| 6.10 | 2024-07-14 |  | 2024-10-10 | 6.10.14 | 2024-10-10 | <https://kernelnewbies.org/Linux_6.10> |
| 6.9 | 2024-05-12 |  | 2024-07-27 | 6.9.12 | 2024-07-27 | <https://kernelnewbies.org/Linux_6.9> |
| 6.8 | 2024-03-10 |  | 2024-05-30 | 6.8.12 | 2024-05-30 | <https://kernelnewbies.org/Linux_6.8> |
| 6.7 | 2024-01-07 |  | 2024-04-03 | 6.7.12 | 2024-04-03 | <https://kernelnewbies.org/Linux_6.7> |
| 6.6 | 2023-10-30 | Yes | 2027-12-31 | 6.6.167 | 2026-12-30 | <https://kernelnewbies.org/Linux_6.6> |
| 6.5 | 2023-08-27 |  | 2023-11-28 | 6.5.13 | 2023-11-28 | <https://kernelnewbies.org/Linux_6.5> |
| 6.4 | 2023-06-25 |  | 2023-09-13 | 6.4.16 | 2023-09-13 | <https://kernelnewbies.org/Linux_6.4> |
| 6.3 | 2023-04-23 |  | 2023-07-11 | 6.3.13 | 2023-07-11 | <https://kernelnewbies.org/Linux_6.3> |
| 6.2 | 2023-02-19 |  | 2023-05-17 | 6.2.16 | 2023-05-17 | <https://kernelnewbies.org/Linux_6.2> |
| 6.1 | 2022-12-11 | Yes | 2027-12-31 | 6.1.197 | 2026-12-30 | <https://kernelnewbies.org/Linux_6.1> |
| 6.0 | 2022-10-02 |  | 2023-01-12 | 6.0.19 | 2023-01-12 | <https://kernelnewbies.org/Linux_6.0> |
| 5.19 | 2022-07-31 |  | 2022-10-24 | 5.19.17 | 2022-10-24 | <https://kernelnewbies.org/Linux_5.19> |
| 5.18 | 2022-05-22 |  | 2022-08-21 | 5.18.19 | 2022-08-21 | <https://kernelnewbies.org/Linux_5.18> |
| 5.17 | 2022-03-20 |  | 2022-06-14 | 5.17.15 | 2022-06-14 | <https://kernelnewbies.org/Linux_5.17> |
| 5.16 | 2022-01-09 |  | 2022-04-13 | 5.16.20 | 2022-04-13 | <https://kernelnewbies.org/Linux_5.16> |
| 5.15 | 2021-10-31 | Yes | 2026-12-01 | 5.15.227 | 2026-12-01 | <https://kernelnewbies.org/Linux_5.15> |
| 5.14 | 2021-08-29 |  | 2021-11-21 | 5.14.21 | 2021-11-21 | <https://kernelnewbies.org/Linux_5.14> |
| 5.13 | 2021-06-27 |  | 2021-09-18 | 5.13.19 | 2021-09-18 | <https://kernelnewbies.org/Linux_5.13> |
| 5.12 | 2021-04-25 |  | 2021-07-20 | 5.12.19 | 2021-07-20 | <https://kernelnewbies.org/Linux_5.12> |
| 5.11 | 2021-02-14 |  | 2021-05-19 | 5.11.22 | 2021-05-19 | <https://kernelnewbies.org/Linux_5.11> |
| 5.10 | 2020-12-13 | Yes | 2026-12-01 | 5.10.276 | 2026-12-01 | <https://kernelnewbies.org/Linux_5.10> |
| 5.4 | 2019-11-25 | Yes | 2025-12-03 | 5.4.302 | 2025-12-03 | <https://kernelnewbies.org/Linux_5.4> |
| 4.19 | 2018-10-22 | Yes | 2024-12-05 | 4.19.325 | 2024-12-05 | <https://kernelnewbies.org/Linux_4.19> |
| 4.14 | 2017-11-12 | Yes | 2024-01-10 | 4.14.336 | 2024-01-10 | <https://kernelnewbies.org/Linux_4.14> |
| 4.9 | 2016-12-11 | Yes | 2023-01-07 | 4.9.337 | 2023-01-07 | <https://kernelnewbies.org/Linux_4.9> |

Changelog link template: `https://kernelnewbies.org/Linux___RELEASE_CYCLE__`

## Product details

- **addedAt**: 2021-08-29
- **category**: os
- **tags**: linux-foundation
- **iconSlug**: linux
- **permalink**: /linux
- **versionCommand**: uname -r
- **releasePolicyLink**: <https://www.kernel.org/>

### Alternate urls

- /linuxkernel
- /linux-kernel

### Auto

- **methods**:
  - github_tags: gregkh/linux

### Identifiers

- **cpe**: `cpe:/o:linux:linux_kernel`
- **cpe**: `cpe:2.3:o:linux:linux_kernel`
