---
id: "eol-clamav"
title: "ClamAV end-of-life and support dates"
aliases:
  - "ClamAV"
  - "clamav"
eol:
  product: "clamav"
  category: "app"
---

# ClamAV end-of-life and support dates

> [ClamAV](https://www.clamav.net/) is an open source antivirus engine for detecting trojans,
> viruses, malware and other malicious threats.

LTS releases are supported for at least three years, and new LTS releases are identified
approximately every two years. Each LTS release is supported with critical patch versions and
access to download signatures.

Regular (non-LTS) releases are supported with critical patch versions for at least four months from
the initial publication date of the next release, or until the next-next release is published.
Non-LTS releases are allowed access to download signatures until at least four months after the
next-next release is published.

A [Version Support Matrix](https://docs.clamav.net/faq/faq-eol.html#version-support-matrix) is
available for information about unsupported releases that are actively blocked from downloading new
software updates or signatures.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 1.5 | 2025-10-07 |  | No | 1.5.5 | 2026-11-18 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-1.5.5> |
| 1.4 | 2024-08-15 | Yes | 2027-08-15 | 1.4.7 | 2026-11-18 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-1.4.7> |
| 1.3 | 2024-02-07 |  | 2026-02-07 | 1.3.2 | 2024-09-04 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-1.3.2> |
| 1.2 | 2023-08-27 |  | 2024-12-15 | 1.2.3 | 2024-04-17 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-1.2.3> |
| 1.1 | 2023-05-01 |  | 2024-06-07 | 1.1.3 | 2023-10-25 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-1.1.3> |
| 1.0 | 2022-11-28 | Yes | 2025-11-28 | 1.0.9 | 2025-06-18 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-1.0.9> |
| 0.105 | 2022-05-04 |  | 2023-09-01 | 0.105.2 | 2023-02-15 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-0.105.2> |
| 0.104 | 2021-09-02 |  | 2023-03-28 | 0.104.4 | 2022-07-26 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-0.104.4> |
| 0.103 | 2020-09-11 | Yes | 2024-09-14 | 0.103.12 | 2024-09-04 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-0.103.12> |
| 0.102 | 2019-10-02 |  | 2022-01-03 | 0.102.4 | 2020-07-15 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-0.102.4> |
| 0.101 | 2018-12-02 |  | 2022-01-03 | 0.101.5 | 2019-11-20 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-0.101.5> |
| 0.100 | 2018-04-04 |  | 2021-10-29 | 0.100.3 | 2019-03-26 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-0.100.3> |
| 0.99 | 2015-11-25 |  | 2021-03-01 | 0.99.4 | 2018-03-01 | <https://github.com/Cisco-Talos/clamav/releases/tag/clamav-0.99.4> |

Changelog link template: `https://github.com/Cisco-Talos/clamav/releases/tag/clamav-__LATEST__`

## Product details

- **addedAt**: 2022-12-15
- **category**: app
- **permalink**: /clamav
- **versionCommand**: clamscan --version
- **releasePolicyLink**: <https://docs.clamav.net/faq/faq-eol.html>

### Identifiers

- **purl**: `pkg:github/cisco-talos/clamav`
- **repology**: clamav
- **cpe**: `cpe:2.3:a:clamav:clamav`
- **cpe**: `cpe:/a:clamav:clamav`
- **cpe**: `cpe:2.3:a:cisco:clam_antivirus`
- **cpe**: `cpe:/a:cisco:clam_antivirus`
- **cpe**: `cpe:2.3:a:cisco:clamav`
- **cpe**: `cpe:/a:cisco:clamav`
- **cpe**: `cpe:2.3:a:clam_anti-virus:clamav`
- **cpe**: `cpe:/a:clam_anti-virus:clamav`

### Auto

- **methods**:
  - **git**: <https://github.com/Cisco-Talos/clamav.git>; **regex**: `^clamav-(?P<major>[0-9]+)\.(?P<minor>[0-9]+)(\.(?P<patch>[0-9]+))?$`
