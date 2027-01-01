---
id: "eol-erlang"
title: "Erlang end-of-life and support dates"
aliases:
  - "Erlang"
  - "erlang"
  - "erlang-otp"
eol:
  product: "erlang"
  category: "lang"
---

# Erlang end-of-life and support dates

> [Erlang](https://www.erlang.org/) is a general-purpose, concurrent, functional high-level
> programming language, and a garbage-collected runtime system. The term Erlang is used
> interchangeably with Erlang/OTP, or Open Telecom Platform (OTP), which consists of the Erlang
> runtime system, several ready-to-use components (OTP) mainly written in Erlang, and a set of
> design principles for Erlang programs.

Erlang/OTP does not follow [Semantic Versioning](https://semver.org/). However, it does follow some
of its principles with a two to four parts version number, `<Major>.<Minor>.<Patch>.<X>`, where:

- `<Major>` increments when there are major or incompatible changes,
- `<Minor>` increments when there are new features,
- `<Patch>` (optional) increments when there are pure bug fixes,
- `<X>` (optional) is a part used for partially ordered versions.

More information about the versioning scheme can be found in the [Erlang/OTP documentation](https://www.erlang.org/doc/system/versions.html#version-scheme).

A new major version is released every year in May. Erlang/OTP
[only supports the last 3 OTP releases](https://github.com/erlang/otp/blob/master/SECURITY.md#supported-versions)
with security updates and patches.

According to [Erlang/OTP's support policy](https://www.erlang.org/doc/system/misc.html),
bugs are in general only fixed on the latest release, and new features are introduced in the
upcoming release. In practice, small improvements are regularly added to the latest release, and
major bug and security fixes are backported to the supported previous releases.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 29 | 2026-05-11 | No | 2029-05-11 | 29.2.1 | 2026-12-18 | <https://github.com/erlang/otp/releases/tag/OTP-29.2.1> |
| 28 | 2025-05-20 | 2026-05-11 | 2028-05-20 | 28.5.0.11 | 2026-12-18 | <https://github.com/erlang/otp/releases/tag/OTP-28.5.0.11> |
| 27 | 2024-05-17 | 2025-05-20 | 2027-05-20 | 27.3.4.21 | 2026-12-08 | <https://github.com/erlang/otp/releases/tag/OTP-27.3.4.21> |
| 26 | 2023-05-15 | 2024-05-17 | 2026-05-26 | 26.2.5.21 | 2026-05-26 | <https://github.com/erlang/otp/releases/tag/OTP-26.2.5.21> |
| 25 | 2022-05-17 | 2023-05-15 | 2025-05-17 | 25.3.2.21 | 2025-05-08 | <https://github.com/erlang/otp/releases/tag/OTP-25.3.2.21> |
| 24 | 2021-05-10 | 2022-05-17 | 2024-05-10 | 24.3.4.17 | 2024-04-08 | <https://github.com/erlang/otp/releases/tag/OTP-24.3.4.17> |
| 23 | 2020-05-11 | 2021-05-10 | 2024-03-14 | 23.3.4.20 | 2024-03-14 | <https://github.com/erlang/otp/releases/tag/OTP-23.3.4.20> |
| 22 | 2019-05-10 | 2020-05-11 | 2024-03-18 | 22.3.4.27 | 2024-03-18 | <https://github.com/erlang/otp/releases/tag/OTP-22.3.4.27> |
| 21 | 2018-06-19 | 2019-05-10 | 2021-06-19 | 21.3.8.24 | 2021-05-31 | <https://github.com/erlang/otp/releases/tag/OTP-21.3.8.24> |
| 20 | 2017-06-21 | 2018-06-19 | 2020-06-21 | 20.3.8.26 | 2020-02-27 | <https://github.com/erlang/otp/releases/tag/OTP-20.3.8.26> |
| 19 | 2016-06-21 | 2017-06-21 | 2019-06-21 | 19.3.6.13 | 2019-01-08 | <https://github.com/erlang/otp/releases/tag/OTP-19.3.6.13> |
| 18 | 2015-06-23 | 2016-06-21 | 2018-11-09 | 18.3.4.11 | 2018-11-09 | <https://github.com/erlang/otp/releases/tag/OTP-18.3.4.11> |
| 17 | 2014-04-07 | 2015-06-23 | 2018-10-11 | 17.5.6.10 | 2018-10-11 | <https://github.com/erlang/otp/releases/tag/OTP-17.5.6.10> |

Changelog link template: `https://github.com/erlang/otp/releases/tag/OTP-__LATEST__`

## Product details

- **addedAt**: 2023-10-20
- **category**: lang
- **iconSlug**: erlang
- **permalink**: /erlang
- **releasePolicyLink**: <https://www.erlang.org/doc/system/misc.html>
- **eoasColumn**: true

### Alternate urls

- /erlang-otp

### Identifiers

- **purl**: `pkg:github/erlang/otp`
- **repology**: erlang
- **cpe**: `cpe:2.3:a:erlang:erlang\/otp`

### Auto

- **methods**:
  - **git**: <https://github.com/erlang/otp.git>; **regex**: `^OTP-(?P<version>\d+(\.\d+){0,3})$`; **template**: `{{version}}`
