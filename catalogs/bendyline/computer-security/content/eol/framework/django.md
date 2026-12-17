---
id: "eol-django"
title: "Django end-of-life and support dates"
aliases:
  - "Django"
  - "django"
eol:
  product: "django"
  category: "framework"
---

# Django end-of-life and support dates

> [Django](https://www.djangoproject.com/) is a high-level Python Web framework that encourages
> rapid development and clean, pragmatic design.

**Feature releases** (A.B, A.B+1, etc.) will happen roughly every eight months. These releases will
contain new features, improvements to existing features, and such. These can include documented
backwards incompatibilities where a deprecation path isn’t possible or not worth the cost.

**Patch releases** (A.B.C, etc.) will be issued as needed, to fix bugs and/or security issues.
These releases will be 100% compatible with the associated feature release, unless this is
impossible for security reasons or to prevent data loss. So the answer to "should I upgrade to the
latest patch release?” will always be "yes."

The last feature release for a major version will be designated as long-term support (LTS) release.
These releases will get security and data loss fixes applied for a guaranteed period of time,
typically three years. Deprecations started in an LTS release (say X.2) will be dropped in a
non-dot-zero release (Y.1).

See the [supported versions policy](https://docs.djangoproject.com/en/stable/internals/release-process/#supported-versions)
for detailed guidelines about what fixes will be backported.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | End of life | Latest version | Latest release date | Changelog | supportedPythonVersions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6.1 | 2026-08-05 |  | 2027-04-30 | 2027-12-31 | 6.1.4 | 2026-12-02 | <https://docs.djangoproject.com/en/6.1/releases/6.1.4/> | 3.12 - 3.15 (added in 6.1.3) |
| 6.0 | 2025-12-03 |  | 2026-08-04 | 2027-04-30 | 6.0.11 | 2026-12-02 | <https://docs.djangoproject.com/en/6.0/releases/6.0.11/> | 3.12 - 3.14 |
| 5.2 | 2025-04-02 | Yes | 2025-12-03 | 2028-04-30 | 5.2.20 | 2026-12-02 | <https://docs.djangoproject.com/en/5.2/releases/5.2.20/> | 3.10 - 3.14 (added in 5.2.8) |
| 5.1 | 2024-08-07 |  | 2025-04-02 | 2025-12-03 | 5.1.15 | 2025-12-02 | <https://docs.djangoproject.com/en/5.1/releases/5.1.15/> | 3.10 - 3.13 (added in 5.1.3) |
| 5.0 | 2023-12-04 |  | 2024-08-07 | 2025-04-02 | 5.0.14 | 2025-04-02 | <https://docs.djangoproject.com/en/5.0/releases/5.0.14/> | 3.10 - 3.12 |
| 4.2 | 2023-04-03 | Yes | 2023-12-04 | 2026-04-07 | 4.2.30 | 2026-04-07 | <https://docs.djangoproject.com/en/4.2/releases/4.2.30/> | 3.8 - 3.12 (added in 4.2.8) |
| 4.1 | 2022-08-03 |  | 2023-04-05 | 2023-12-01 | 4.1.13 | 2023-11-01 | <https://docs.djangoproject.com/en/4.1/releases/4.1.13/> | 3.8 - 3.11 (added in 4.1.3) |
| 4.0 | 2021-12-07 |  | 2022-08-03 | 2023-04-01 | 4.0.10 | 2023-02-14 | <https://docs.djangoproject.com/en/4.0/releases/4.0.10/> | 3.8 - 3.10 |
| 3.2 | 2021-04-06 | Yes | 2021-12-07 | 2024-04-01 | 3.2.25 | 2024-03-04 | <https://docs.djangoproject.com/en/3.2/releases/3.2.25/> | 3.6 - 3.10 (added in 3.2.9) |
| 3.1 | 2020-08-04 |  | 2021-04-06 | 2021-12-07 | 3.1.14 | 2021-12-07 | <https://docs.djangoproject.com/en/3.1/releases/3.1.14/> | 3.6 - 3.9 (added in 3.1.3) |
| 3.0 | 2019-12-02 |  | 2020-08-03 | 2021-04-06 | 3.0.14 | 2021-04-06 | <https://docs.djangoproject.com/en/3.0/releases/3.0.14/> | 3.6 - 3.9 (added in 3.0.11) |
| 2.2 | 2019-04-01 | Yes | 2019-12-02 | 2022-04-11 | 2.2.28 | 2022-04-11 | <https://docs.djangoproject.com/en/2.2/releases/2.2.28/> | 3.5 - 3.9 (added in 2.2.17) |
| 2.1 | 2018-08-01 |  | 2019-04-01 | 2019-12-02 | 2.1.15 | 2019-12-02 | <https://docs.djangoproject.com/en/2.1/releases/2.1.15/> | 3.5 - 3.7 |
| 2.0 | 2017-12-02 |  | 2018-08-01 | 2019-04-01 | 2.0.13 | 2019-02-12 | <https://docs.djangoproject.com/en/2.0/releases/2.0.13/> | 3.4 - 3.7 |
| 1.11 | 2017-04-04 | Yes | 2017-12-02 | 2020-04-01 | 1.11.29 | 2020-03-04 | <https://docs.djangoproject.com/en/1.11/releases/1.11.29/> | 2.7 - 3.7 (added in 1.11.17) |
| 1.10 | 2016-08-01 |  | 2017-04-04 | 2017-12-02 | 1.10.8 | 2017-09-05 | <https://docs.djangoproject.com/en/1.10/releases/1.10.8/> | 2.7, 3.4 - 3.5 |
| 1.9 | 2015-12-01 |  | 2016-08-01 | 2017-04-04 | 1.9.13 | 2017-04-04 | <https://docs.djangoproject.com/en/5.2/releases/1.9.13/> | 2.7, 3.4 - 3.5 |
| 1.8 | 2015-04-01 |  | 2015-12-01 | 2018-04-01 | 1.8.19 | 2018-03-06 | <https://docs.djangoproject.com/en/5.2/releases/1.8.19/> | 2.7, 3.2 - 3.5 |
| 1.7 | 2014-09-03 |  | 2015-04-01 | 2015-12-01 | 1.7.11 | 2015-11-24 | <https://docs.djangoproject.com/en/5.2/releases/1.7.11/> | 2.7, 3.2 - 3.4 |
| 1.6 | 2013-11-06 |  | 2014-09-02 | 2015-04-01 | 1.6.11 | 2015-03-18 | <https://docs.djangoproject.com/en/5.2/releases/1.6.11/> | 2.6 - 2.7, 3.2 - 3.3 |
| 1.5 | 2013-02-26 |  | 2013-11-06 | 2014-09-02 | 1.5.12 | 2015-01-02 | <https://docs.djangoproject.com/en/5.2/releases/1.5.12/> | 2.6 - 2.7, 3.2 |
| 1.4 | 2012-03-23 |  | 2013-02-26 | 2015-10-01 | 1.4.22 | 2015-08-18 | <https://docs.djangoproject.com/en/5.2/releases/1.4.22/> | 2.5 - 2.7 |
| 1.3 | 2011-03-23 |  | 2012-03-23 | 2013-02-26 | 1.3.7 | 2013-02-21 | <https://docs.djangoproject.com/en/5.2/releases/1.3.7/> | 2.4 - 2.5 |

Changelog link template: `https://docs.djangoproject.com/en/__RELEASE_CYCLE__/releases/__LATEST__/`

## Product details

- **addedAt**: 2019-05-29
- **category**: framework
- **tags**: python-runtime
- **iconSlug**: django
- **permalink**: /django
- **versionCommand**: python -c "import django; print(django.get_version())"
- **releasePolicyLink**: <https://www.djangoproject.com/download/#supported-versions>
- **eoasColumn**: true

### Custom fields

- **name**: supportedPythonVersions; **display**: after-release-column; **label**: Python; **description**: Supported Python versions; **link**: <https://docs.djangoproject.com/en/stable/faq/install/#what-python-version-can-i-use-with-django>

### Identifiers

- **repology**: `python:django`
- **purl**: `pkg:github/django/django`
- **purl**: `pkg:pypi/django`
- **cpe**: `cpe:2.3:a:djangoproject:django`
- **cpe**: `cpe:/a:djangoproject:django`

### Auto

- **methods**:
  - **git**: <https://github.com/django/django.git>
  - release_table: <https://www.djangoproject.com/download/#supported-versions>; **selector**: `table:nth-of-type(1)`; header_selector: `tr:nth-of-type(1)`; rows_selector: tr
    - **fields**:
      - **releaseCycle**:
        - **column**: Release Series
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **eoas**: End of mainstream support1
      - **eol**: End of extended support2
  - release_table: <https://www.djangoproject.com/download/#unsupported-versions>; **selector**: table.django-unsupported-versions; header_selector: `tr:nth-of-type(1)`; rows_selector: tr
    - **fields**:
      - **releaseCycle**:
        - **column**: Release Series
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **eoas**: End of mainstream support1
      - **eol**: End of extended support2
  - release_table: <https://docs.djangoproject.com/en/stable/faq/install/>
    - **fields**:
      - **releaseCycle**: Django version
      - **supportedPythonVersions**:
        - **column**: Python versions
        - **type**: range
