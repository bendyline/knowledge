---
id: "eol-wagtail"
title: "Wagtail end-of-life and support dates"
aliases:
  - "Wagtail"
  - "wagtail"
eol:
  product: "wagtail"
  category: "framework"
---

# Wagtail end-of-life and support dates

> [Wagtail](https://wagtail.org/) is an open source content management system built on Django, with
> a strong community and commercial support. It's focused on user experience, and offers precise
> control for designers and developers.

Minor/Feature releases of Wagtail are released every three months. A feature release will usually
stop receiving patch release updates when the next feature release comes out. LTS releases receive
fixes for security and data-loss related issues. Typically, an LTS release will happen every
four feature releases and receive updates for six feature releases, giving a support period of
eighteen months with a six-month overlap. LTS releases will ensure compatibility with at least
one [Django LTS release](https://www.djangoproject.com/download/#supported-versions).

The Wagtail team provides [official security support](https://docs.wagtail.org/en/stable/contributing/security.html#supported-versions) for:

- The two most recent Wagtail release series.
- The latest LTS release.

## [Compatible Django / Python versions](https://docs.wagtail.org/en/stable/releases/upgrading.html#compatible-django-python-versions)



*[LTS]: Long-Term Support

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | supportedDjangoVersions | supportedPythonVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 8.1 | 2026-11-02 |  | 2027-02-02 | 2027-05-04 | 8.1.1 | 2026-12-07 | 5.2, 6.0, 6.1 | 3.11, 3.12, 3.13, 3.14, 3.15 | <https://docs.wagtail.org/en/stable/releases/8.1.1.html> |
| 8.0 | 2026-08-25 |  | 2026-11-03 | 2027-02-02 | 8.0.2 | 2026-12-07 | 5.2, 6.0, 6.1 | 3.10, 3.11, 3.12, 3.13, 3.14 | <https://docs.wagtail.org/en/stable/releases/8.0.2.html> |
| 7.4 | 2026-05-04 | Yes | 2027-11-02 | 2027-11-02 | 7.4.5 | 2026-12-07 | 5.2, 6.0 | 3.10, 3.11, 3.12, 3.13, 3.14 | <https://docs.wagtail.org/en/stable/releases/7.4.5.html> |
| 7.3 | 2026-02-02 |  | 2026-05-04 | 2026-08-25 | 7.3.4 | 2026-08-20 | 4.2, 5.2, 6.0 | 3.10, 3.11, 3.12, 3.13, 3.14 | <https://docs.wagtail.org/en/stable/releases/7.3.4.html> |
| 7.2 | 2025-11-05 |  | 2026-02-02 | 2026-05-04 | 7.2.3 | 2026-03-03 | 4.2, 5.1, 5.2, 6.0 | 3.10, 3.11, 3.12, 3.13, 3.14 | <https://docs.wagtail.org/en/stable/releases/7.2.3.html> |
| 7.1 | 2025-08-04 |  | 2025-11-05 | 2026-02-02 | 7.1.3 | 2026-02-03 | 4.2, 5.1, 5.2 | 3.9, 3.10, 3.11, 3.12, 3.13 | <https://docs.wagtail.org/en/stable/releases/7.1.3.html> |
| 7.0 | 2025-05-06 | Yes | 2026-11-02 | 2026-11-02 | 7.0.10 | 2026-10-20 | 4.2, 5.1, 5.2 | 3.9, 3.10, 3.11, 3.12, 3.13 | <https://docs.wagtail.org/en/stable/releases/7.0.10.html> |
| 6.4 | 2025-02-03 |  | 2025-05-06 | 2025-08-04 | 6.4.2 | 2025-06-12 | 4.2, 5.0, 5.1, 5.2 | 3.9, 3.10, 3.11, 3.12, 3.13 | <https://docs.wagtail.org/en/stable/releases/6.4.2.html> |
| 6.3 | 2024-11-01 | Yes | 2026-05-01 | 2026-05-01 | 6.3.8 | 2026-03-03 | 4.2, 5.0, 5.1, 5.2\[1\] | 3.9, 3.10, 3.11, 3.12, 3.13 | <https://docs.wagtail.org/en/stable/releases/6.3.8.html> |
| 6.2 | 2024-08-01 |  | 2024-11-01 | 2025-02-03 | 6.2.4 | 2025-06-17 | 4.2, 5.0 | 3.8, 3.9, 3.10, 3.11, 3.12 | <https://docs.wagtail.org/en/stable/releases/6.2.4.html> |
| 6.1 | 2024-05-01 |  | 2024-08-01 | 2024-11-01 | 6.1.3 | 2024-07-11 | 4.2, 5.0 | 3.8, 3.9, 3.10, 3.11, 3.12 | <https://docs.wagtail.org/en/stable/releases/6.1.3.html> |
| 6.0 | 2024-02-07 |  | 2024-05-01 | 2024-08-01 | 6.0.6 | 2024-07-11 | 4.2, 5.0 | 3.8, 3.9, 3.10, 3.11, 3.12 | <https://docs.wagtail.org/en/stable/releases/6.0.6.html> |
| 5.2 | 2023-11-01 | Yes | 2025-05-06 | 2025-05-06 | 5.2.8 | 2025-02-03 | 3.2, 4.1, 4.2, 5.0\[1\] | 3.8, 3.9, 3.10, 3.11, 3.12 | <https://docs.wagtail.org/en/stable/releases/5.2.8.html> |
| 5.1 | 2023-08-01 |  | 2023-11-01 | 2024-02-01 | 5.1.3 | 2023-10-19 | 3.2, 4.1, 4.2 | 3.8, 3.9, 3.10, 3.11 | <https://docs.wagtail.org/en/stable/releases/5.1.3.html> |
| 5.0 | 2023-05-02 |  | 2023-08-01 | 2023-11-01 | 5.0.5 | 2023-10-19 | 3.2, 4.1, 4.2 | 3.7, 3.8, 3.9, 3.10, 3.11 | <https://docs.wagtail.org/en/stable/releases/5.0.5.html> |
| 4.2 | 2023-02-01 |  | 2023-05-02 | 2023-08-01 | 4.2.4 | 2023-05-25 | 3.2, 4.0, 4.1 | 3.7, 3.8, 3.9, 3.10, 3.11 | <https://docs.wagtail.org/en/stable/releases/4.2.4.html> |
| 4.1 | 2022-11-01 | Yes | 2024-02-01 | 2024-02-01 | 4.1.9 | 2023-10-19 | 3.2, 4.0, 4.1 | 3.7, 3.8, 3.9, 3.10, 3.11 | <https://docs.wagtail.org/en/stable/releases/4.1.9.html> |
| 4.0 | 2022-08-31 |  | 2022-11-01 | 2023-02-01 | 4.0.4 | 2022-10-18 | 3.2, 4.0, 4.1 | 3.7, 3.8, 3.9, 3.10 | <https://docs.wagtail.org/en/stable/releases/4.0.4.html> |
| 3.0 | 2022-05-16 |  | 2022-08-31 | 2022-11-01 | 3.0.3 | 2022-09-05 | 3.2, 4.0 | 3.7, 3.8, 3.9, 3.10 | <https://docs.wagtail.org/en/stable/releases/3.0.3.html> |
| 2.16 | 2022-02-07 |  | 2022-05-01 | 2022-08-01 | 2.16.3 | 2022-09-05 | 3.2, 4.0 | 3.7, 3.8, 3.9, 3.10 | <https://docs.wagtail.org/en/stable/releases/2.16.3.html> |
| 2.15 | 2021-11-04 | Yes | 2023-02-01 | 2023-02-01 | 2.15.6 | 2022-09-05 | 3.0, 3.1, 3.2 | 3.6, 3.7, 3.8, 3.9, 3.10 | <https://docs.wagtail.org/en/stable/releases/2.15.6.html> |
| 2.14 | 2021-08-01 |  | 2021-11-04 | 2022-02-07 | 2.14.2 | 2021-10-14 | 3.0, 3.1, 3.2 | 3.6, 3.7, 3.8, 3.9 | <https://docs.wagtail.org/en/stable/releases/2.14.2.html> |
| 2.13 | 2021-05-12 |  | 2021-08-01 | 2021-11-04 | 2.13.5 | 2021-10-14 | 2.2, 3.0, 3.1, 3.2 | 3.6, 3.7, 3.8, 3.9 | <https://docs.wagtail.org/en/stable/releases/2.13.5.html> |
| 2.12 | 2021-02-02 |  | 2021-05-12 | 2021-08-01 | 2.12.6 | 2021-07-13 | 2.2, 3.0, 3.1 | 3.6, 3.7, 3.8, 3.9 | <https://docs.wagtail.org/en/stable/releases/2.12.6.html> |
| 2.11 | 2020-11-02 | Yes | 2022-02-01 | 2022-02-01 | 2.11.9 | 2022-01-24 | 2.2, 3.0, 3.1 | 3.6, 3.7, 3.8 | <https://docs.wagtail.org/en/stable/releases/2.11.9.html> |
| 2.10 | 2020-08-11 |  | 2020-11-01 | 2021-02-02 | 2.10.2 | 2020-09-25 | 2.2, 3.0, 3.1 | 3.6, 3.7, 3.8 | <https://docs.wagtail.org/en/stable/releases/2.10.2.html> |
| 2.9 | 2020-05-04 |  | 2020-08-11 | 2020-11-02 | 2.9.3 | 2020-07-20 | 2.2, 3.0 | 3.5, 3.6, 3.7, 3.8 | <https://docs.wagtail.org/en/stable/releases/2.9.3.html> |
| 2.8 | 2020-02-03 |  | 2020-05-04 | 2020-08-11 | 2.8.2 | 2020-05-04 | 2.1, 2.2, 3.0 | 3.5, 3.6, 3.7, 3.8 | <https://docs.wagtail.org/en/stable/releases/2.8.2.html> |
| 2.7 | 2019-11-06 | Yes | 2021-02-03 | 2021-02-03 | 2.7.4 | 2020-07-20 | 2.0, 2.1, 2.2 | 3.5, 3.6, 3.7, 3.8 | <https://docs.wagtail.org/en/stable/releases/2.7.4.html> |
| 2.6 | 2019-08-01 |  | 2019-11-01 | 2020-02-03 | 2.6.3 | 2019-10-22 | 2.0, 2.1, 2.2 | 3.5, 3.6, 3.7 | <https://docs.wagtail.org/en/stable/releases/2.6.3.html> |
| 2.5 | 2019-04-24 |  | 2019-08-01 | 2019-11-06 | 2.5.2 | 2019-08-01 | 2.0, 2.1, 2.2 | 3.4, 3.5, 3.6, 3.7 | <https://docs.wagtail.org/en/stable/releases/2.5.2.html> |
| 2.4 | 2018-12-19 |  | 2019-04-30 | 2019-08-01 | 2.4 | 2018-12-19 | 2.0, 2.1 | 3.4, 3.5, 3.6, 3.7 | <https://docs.wagtail.org/en/stable/releases/2.4.html> |
| 2.3 | 2018-10-31 | Yes | 2020-02-01 | 2020-02-01 | 2.3 | 2018-10-23 | 1.11, 2.0, 2.1 | 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/2.3.html> |
| 2.2 | 2018-08-10 |  | Yes | Yes | 2.2.2 | 2018-08-29 | 1.11, 2.0 | 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/2.2.2.html> |
| 2.1 | 2018-05-22 |  | Yes | Yes | 2.1.3 | 2018-08-13 | 1.11, 2.0 | 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/2.1.3.html> |
| 2.0 | 2018-02-28 |  | Yes | Yes | 2.0.2 | 2018-08-13 | 1.11, 2.0 | 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/2.0.2.html> |
| 1.13 | 2017-10-31 | Yes | 2019-04-30 | 2019-04-30 | 1.13.4 | 2018-08-13 | 1.8, 1.10, 1.11 | 2.7, 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/1.13.4.html> |
| 1.12 | 2017-08-31 | Yes | 2018-11-30 | 2018-11-30 | 1.12.6 | 2018-08-13 | 1.8, 1.10, 1.11 | 2.7, 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/1.12.6.html> |
| 1.11 | 2017-06-30 |  | Yes | Yes | 1.11.1 | 2017-07-07 | 1.8, 1.10, 1.11 | 2.7, 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/1.11.1.html> |
| 1.10 | 2017-05-03 |  | Yes | Yes | 1.10.1 | 2017-05-19 | 1.8, 1.10, 1.11 | 2.7, 3.4, 3.5, 3.6 | <https://docs.wagtail.org/en/stable/releases/1.10.1.html> |
| 1.9 | 2017-02-16 |  | Yes | Yes | 1.9.1 | 2017-04-21 | 1.8, 1.9, 1.10 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.9.1.html> |
| 1.8 | 2016-12-31 | Yes | 2017-08-31 | 2017-08-31 | 1.8.2 | 2017-04-21 | 1.8, 1.9, 1.10 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.8.2.html> |
| 1.7 | 2016-10-20 |  | Yes | Yes | 1.7 | 2016-10-20 | 1.8, 1.9, 1.10 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.7.html> |
| 1.6 | 2016-08-15 |  | Yes | Yes | 1.6.3 | 2016-09-30 | 1.8, 1.9, 1.10 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.6.3.html> |
| 1.5 | 2016-05-31 |  | Yes | Yes | 1.5.3 | 2016-07-18 | 1.8, 1.9 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.5.3.html> |
| 1.4 | 2016-03-31 | Yes | 2016-12-31 | 2016-12-31 | 1.4.6 | 2016-07-18 | 1.8, 1.9 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.4.6.html> |
| 1.3 | 2015-12-23 |  | Yes | Yes | 1.3.1 | 2016-01-05 | 1.7, 1.8, 1.9 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.3.1.html> |
| 1.2 | 2015-11-12 |  | Yes | Yes | 1.2 | 2015-11-12 | 1.7, 1.8 | 2.7, 3.3, 3.4, 3.5 | <https://docs.wagtail.org/en/stable/releases/1.2.html> |
| 1.1 | 2015-09-15 |  | Yes | Yes | 1.1 | 2015-09-15 | 1.7, 1.8 | 2.7, 3.3, 3.4 | <https://docs.wagtail.org/en/stable/releases/1.1.html> |
| 1.0 | 2015-07-16 |  | Yes | Yes | 1.0 | 2015-07-16 | 1.7, 1.8 | 2.7, 3.3, 3.4 | <https://docs.wagtail.org/en/stable/releases/1.0.html> |
| 0.8 | 2014-11-30 | Yes | 2016-03-31 | 2016-03-31 | 0.8.10 | 2015-09-16 | 1.6, 1.7 | 2.6, 2.7, 3.2, 3.3, 3.4 | <https://docs.wagtail.org/en/stable/releases/0.8.10.html> |

Changelog link template: `https://docs.wagtail.org/en/stable/releases/__LATEST__.html`

## Product details

- **addedAt**: 2021-05-20
- **category**: framework
- **tags**: python-runtime
- **iconSlug**: wagtail
- **permalink**: /wagtail
- **versionCommand**: python -c "import wagtail; print(wagtail.\_\_version\_\_)"
- **releasePolicyLink**: <https://github.com/wagtail/wagtail/wiki/Release-schedule>
- **eoasColumn**: true

### Custom fields

- **name**: supportedDjangoVersions; **display**: api-only; **label**: Django; **description**: Compatible Django versions; **link**: <https://docs.wagtail.org/en/stable/releases/upgrading.html#compatible-django-python-versions>
- **name**: supportedPythonVersions; **display**: api-only; **label**: Python; **description**: Compatible Python versions; **link**: <https://docs.wagtail.org/en/stable/releases/upgrading.html#compatible-django-python-versions>

### Identifiers

- **repology**: `python:wagtail`
- **purl**: `pkg:pypi/wagtail`
- **cpe**: `cpe:2.3:a:torchbox:wagtail`

### Auto

- **methods**:
  - **pypi**: wagtail
  - release_table: <https://github.com/wagtail/wagtail/wiki/Release-schedule>; header_selector: `tr:nth-of-type(1)`
    - **fields**:
      - **releaseCycle**:
        - **column**: Version
        - **regex**: `^(?P<value>[1-9]\d*\.\d+).*$`
      - **releaseDate**: Release date
      - **eoas**: Active support
      - **eol**: Security support
  - release_table: <https://docs.wagtail.org/en/stable/releases/upgrading.html#compatible-django-python-versions>
    - **fields**:
      - **releaseCycle**:
        - **column**: Wagtail release
        - **regex**: `^(?P<value>[1-9]\d*\.\d+).*$`
      - **supportedDjangoVersions**: Compatible Django versions
      - **supportedPythonVersions**: Compatible Python versions
