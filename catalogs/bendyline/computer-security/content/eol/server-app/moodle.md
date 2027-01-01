---
id: "eol-moodle"
title: "Moodle end-of-life and support dates"
aliases:
  - "Moodle"
  - "moodle"
eol:
  product: "moodle"
  category: "server-app"
---

# Moodle end-of-life and support dates

> [Moodle](https://moodle.org/) is a Learning Platform or course management system (CMS) — a free
> Open Source software package designed to help educators create effective online courses based on
> sound pedagogical principles.

Major (e.g. 4.x) releases are made every 6 months, Second Monday of May and November. Minor (e.g.
4.x.y) releases are made every 2 months, Second Monday of July, September, November, January, March
and May.

The end of support, both general and security, happens on the second Monday
of May and November, observing the 12, 18... month periods, no matter if the major release was
delayed or not.

## PHP Support




For details about PHP support, see [Moodle's PHP page](https://moodledev.io/general/development/policies/php).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | supportedPhpVersions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5.3 | 2026-10-05 | Yes | 2027-10-04 | 2029-10-01 | 5.3.2 | 2026-12-04 | 8.3 - 8.4 |
| 5.2 | 2026-04-20 |  | 2027-04-19 | 2027-10-04 | 5.2.6 | 2026-12-04 | 8.2 - 8.4 |
| 5.1 | 2025-10-06 |  | 2026-10-05 | 2027-04-19 | 5.1.10 | 2026-12-04 | 8.2 - 8.4 |
| 5.0 | 2025-04-14 |  | 2026-04-20 | 2026-10-05 | 5.0.12 | 2026-11-12 | 8.1 - 8.4 |
| 4.5 | 2024-10-07 | Yes | 2025-10-06 | 2027-10-04 | 4.5.17 | 2026-12-04 | 8.1 - 8.3 |
| 4.4 | 2024-04-22 |  | 2025-04-21 | 2025-12-08 | 4.4.12 | 2025-12-07 | 8.1 - 8.3 |
| 4.3 | 2023-10-07 |  | 2024-10-07 | 2025-04-21 | 4.3.12 | 2025-04-13 | 8.0 - 8.2 |
| 4.2 | 2023-04-22 |  | 2024-04-22 | 2024-10-07 | 4.2.11 | 2024-10-05 | 8.0 - 8.2 |
| 4.1 | 2022-11-28 | Yes | 2023-12-11 | 2025-12-08 | 4.1.22 | 2025-12-07 | 7.4 - 8.1 |
| 4.0 | 2022-04-17 |  | 2023-05-08 | 2023-11-13 | 4.0.12 | 2023-12-08 | 7.3 - 8.0 |
| 3.11 | 2021-05-15 |  | 2022-11-14 | 2023-11-13 | 3.11.18 | 2023-12-08 | 7.3 - 8.0 |
| 3.10 | 2020-11-07 |  | 2021-11-08 | 2022-05-09 | 3.10.11 | 2022-05-07 | 7.2 - 7.4 |
| 3.9 | 2020-06-13 | Yes | 2021-05-10 | 2023-11-13 | 3.9.25 | 2023-12-08 | 7.2 - 7.4 |
| 3.8 | 2019-11-16 |  | 2020-11-09 | 2021-05-10 | 3.8.9 | 2021-05-08 | 7.1 - 7.4 |

Changelog link template: `https://moodledev.io/general/releases/__RELEASE_CYCLE__{% if '__RELEASE_CYCLE__.0'!='__LATEST__' %}/__LATEST__{% endif %}`

## Product details

- **addedAt**: 2021-10-28
- **category**: server-app
- **tags**: php-runtime
- **iconSlug**: moodle
- **permalink**: /moodle
- **releasePolicyLink**: <https://moodledev.io/general/releases>
- **eoasColumn**: true

### Custom fields

- **name**: supportedPhpVersions; **display**: api-only; **label**: PHP; **description**: Supported PHP versions; **link**: <https://moodledev.io/general/development/policies/php>

### Identifiers

- **purl**: `pkg:github/moodle/moodle`
- **repology**: moodle
- **cpe**: `cpe:/a:moodle:moodle`
- **cpe**: `cpe:2.3:a:moodle:moodle`

### Auto

- **methods**:
  - **git**: <https://github.com/moodle/moodle.git>
  - release_table: <https://moodledev.io/general/releases>
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **releaseDate**: Initial release date
      - **eoas**: General support ends
      - **eol**: Security support ends
