---
id: "eol-silverstripe"
title: "Silverstripe CMS end-of-life and support dates"
aliases:
  - "Silverstripe CMS"
  - "silverstripe"
  - "silverstripe-cms"
  - "silverstripe-framework"
eol:
  product: "silverstripe"
  category: "server-app"
---

# Silverstripe CMS end-of-life and support dates

> [Silverstripe](https://www.silverstripe.org/) is a free and open-source content management CMS
> and Framework written in PHP and distributed under the BSD License.

For major releases that are in "Active development" or "Full support", minor versions are released
approximately every three months, and their End-of-Life (EOL) is announced at least six months in
advance. The latest minor release is supported as long as its underlying major release.

Silverstripe 5 will receive security fixes till April 2027.

Bug and security fixes are managed differently depending on whether the underlying major release is
in "Full support" or "Limited support". For more information, read the
[Release Process](https://docs.silverstripe.org/en/5/contributing/release_process/) documentation.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Development | Security Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 6.3 | 2026-10-28 | 2027-04-30 | 2027-10-31 | 6.3.0 | 2026-10-28 |  |
| 6.2 | 2026-04-17 | 2026-10-28 | 2027-04-29 | 6.2.0 | 2026-04-17 |  |
| 6.1 | 2025-10-13 | 2026-04-17 | 2026-10-18 | 6.1.0 | 2025-10-13 |  |
| 6.0 | 2025-06-10 | 2025-10-13 | 2026-04-14 | 6.0.0 | 2025-06-10 |  |
| 5.4 | 2025-04-10 | 2026-04-11 | 2027-04-30 | 5.4.0 | 2025-04-10 |  |
| 5.3 | 2024-11-04 | 2025-04-10 | 2025-10-11 | 5.3.0 | 2024-11-04 |  |
| 5.2 | 2024-04-15 | 2024-11-04 | 2025-05-05 | 5.2.0 | 2024-04-15 |  |
| 5.1 | 2023-10-17 | 2024-04-17 | 2024-10-17 | 5.1.0 | 2023-10-16 |  |
| 5.0 | 2023-05-08 | 2023-10-17 | 2024-04-17 | 5.0.0 | 2023-05-04 |  |
| 4.13 | 2023-04-26 | 2024-04-27 | 2025-06-10 | 4.13.0 | 2023-04-26 |  |
| 4.12 | 2022-12-19 | 2023-04-26 | 2023-10-26 | 4.12.1 | 2022-12-21 |  |
| 4.11 | 2022-06-28 | 2022-12-19 | 2023-05-19 | 4.11.2 | 2022-06-29 |  |
| 4.10 | 2022-01-27 | 2022-06-30 | 2022-12-31 | 4.10.0 | 2022-01-25 |  |
| 3.7 | 2018-06-08 | Yes | 2021-09-30 | 3.7.5 | 2020-07-15 |  |
| 3.1 | 2013-10-01 | Yes | 2016-12-31 | 3.1.21 | 2016-11-18 |  |
| 3.0 | 2012-06-28 | Yes | 2015-10-12 | 3.0.14 | 2015-05-28 |  |
| 2.4 | 2011-02-02 | Yes | 2015-03-31 | 2.4.13 | 2013-09-26 | None |
| 2.3 | 2009-02-23 | Yes | Yes | 2.3.13 | 2011-10-18 | None |

Changelog link template: `https://docs.silverstripe.org/en/{{'__RELEASE_CYCLE__'|split:'.'|first}}/changelogs/__RELEASE_CYCLE__.0/`

## Product details

- **addedAt**: 2023-06-07
- **category**: server-app
- **tags**: php-runtime
- **permalink**: /silverstripe
- **versionCommand**: composer info silverstripe/cms
- **releasePolicyLink**: <https://www.silverstripe.org/software/roadmap/>
- **eoasColumn**: Active Development
- **eolColumn**: Security Support

### Alternate urls

- /silverstripe-cms
- /silverstripe-framework

### Identifiers

- **purl**: `pkg:composer/silverstripe/cms`
- **purl**: `pkg:github/silverstripe/silverstripe-installer`

### Auto

- **methods**:
  - **git**: <https://github.com/silverstripe/silverstripe-installer.git>
  - json_releases: <https://raw.githubusercontent.com/silverstripe/roadmap/refs/heads/main/data.json>; **selector**: `$.data[*]`
    - **fields**:
      - **releaseCycle**: version
      - **releaseDate**: releaseDate
      - **eoas**: partialSupport
      - **eol**: supportEnds
