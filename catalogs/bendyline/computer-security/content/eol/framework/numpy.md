---
id: "eol-numpy"
title: "NumPy end-of-life and support dates"
aliases:
  - "NumPy"
  - "numpy"
eol:
  product: "numpy"
  category: "framework"
---

# NumPy end-of-life and support dates

> [NumPy](https://numpy.org/) offers comprehensive mathematical functions, random number generators,
> linear algebra routines, Fourier transforms, and more.

All minor versions of NumPy released in the prior 24 months, and at minimum the last three minor
versions are supported. NumPy follows SemVer.

NumPy's support policy is defined via [SPEC 0](https://scientific-python.org/specs/spec-0000/),
which is also followed by other tooling in the Scientific Python Ecosystem.

All minor versions of Python released 42 months prior, and at minimum the two latest minor versions
are supported. Python support is only dropped in a major/minor version, and never on a patch release.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | supportedPythonVersions | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.6 | 2026-12-28 | 2028-12-29 | 2.6.0 | 2026-12-28 | 3.12 - 3.15 | <https://github.com/numpy/numpy/releases/tag/v2.6.0> |
| 2.5 | 2026-06-21 | 2028-06-22 | 2.5.5 | 2026-11-15 | 3.12 - 3.14 | <https://github.com/numpy/numpy/releases/tag/v2.5.5> |
| 2.4 | 2025-12-20 | 2027-12-21 | 2.4.6 | 2026-05-18 | 3.11 - 3.14 | <https://github.com/numpy/numpy/releases/tag/v2.4.6> |
| 2.3 | 2025-06-07 | 2027-06-08 | 2.3.5 | 2025-11-16 | 3.11 - 3.14 | <https://github.com/numpy/numpy/releases/tag/v2.3.5> |
| 2.2 | 2024-12-08 | 2026-12-09 | 2.2.6 | 2025-05-17 | 3.10 - 3.13 | <https://github.com/numpy/numpy/releases/tag/v2.2.6> |
| 2.1 | 2024-08-18 | 2026-08-19 | 2.1.3 | 2024-11-02 | 3.10 - 3.13 | <https://github.com/numpy/numpy/releases/tag/v2.1.3> |
| 2.0 | 2024-06-16 | 2026-06-17 | 2.0.2 | 2024-08-26 | 3.9 - 3.12 | <https://github.com/numpy/numpy/releases/tag/v2.0.2> |
| 1.26 | 2023-09-16 | 2025-09-17 | 1.26.4 | 2024-02-05 |  | <https://github.com/numpy/numpy/releases/tag/v1.26.4> |
| 1.25 | 2023-06-17 | 2025-06-18 | 1.25.2 | 2023-07-31 |  | <https://github.com/numpy/numpy/releases/tag/v1.25.2> |
| 1.24 | 2022-12-18 | 2024-12-19 | 1.24.4 | 2023-06-26 |  | <https://github.com/numpy/numpy/releases/tag/v1.24.4> |
| 1.23 | 2022-06-22 | 2024-06-24 | 1.23.5 | 2022-11-20 |  | <https://github.com/numpy/numpy/releases/tag/v1.23.5> |
| 1.22 | 2021-12-31 | 2024-01-01 | 1.22.4 | 2022-05-20 |  | <https://github.com/numpy/numpy/releases/tag/v1.22.4> |
| 1.21 | 2021-06-22 | 2023-06-23 | 1.21.6 | 2022-04-12 |  | <https://github.com/numpy/numpy/releases/tag/v1.21.6> |
| 1.20 | 2021-01-30 | 2023-01-31 | 1.20.3 | 2021-05-10 |  | <https://github.com/numpy/numpy/releases/tag/v1.20.3> |
| 1.19 | 2020-06-20 | 2022-06-21 | 1.19.5 | 2021-01-05 |  | <https://github.com/numpy/numpy/releases/tag/v1.19.5> |
| 1.18 | 2019-12-22 | 2021-12-22 | 1.18.5 | 2020-06-04 |  | <https://github.com/numpy/numpy/releases/tag/v1.18.5> |
| 1.17 | 2019-07-26 | 2021-07-26 | 1.17.5 | 2020-01-01 |  | <https://github.com/numpy/numpy/releases/tag/v1.17.5> |
| 1.16 | 2019-01-14 | 2021-01-13 | 1.16.6 | 2019-12-29 |  | <https://github.com/numpy/numpy/releases/tag/v1.16.6> |
| 1.15 | 2018-07-23 | 2020-07-23 | 1.15.4 | 2018-11-04 |  | <https://github.com/numpy/numpy/releases/tag/v1.15.4> |
| 1.14 | 2018-01-06 | 2020-01-07 | 1.14.6 | 2018-09-23 |  | <https://github.com/numpy/numpy/releases/tag/v1.14.6> |

Changelog link template: `https://github.com/numpy/numpy/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2022-10-17
- **category**: framework
- **tags**: python-runtime
- **iconSlug**: numpy
- **permalink**: /numpy
- **releasePolicyLink**: <https://numpy.org/neps/nep-0029-deprecation_policy.html>
- **versionCommand**: python -c "import numpy; print(numpy.\_\_version\_\_)"

### Custom fields

- **name**: supportedPythonVersions; **display**: after-release-column; **label**: Python; **description**: Supported Python versions; **link**: <https://scientific-python.org/specs/spec-0000/>

### Identifiers

- **purl**: `pkg:pypi/numpy`
- **purl**: `pkg:github/numpy/numpy`
- **cpe**: `cpe:2.3:a:numpy:numpy`

### Auto

- **methods**:
  - **pypi**: numpy
