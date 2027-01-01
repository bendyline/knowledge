---
id: "eol-openssl"
title: "OpenSSL end-of-life and support dates"
aliases:
  - "OpenSSL"
  - "openssl"
eol:
  product: "openssl"
  category: "framework"
---

# OpenSSL end-of-life and support dates

> [OpenSSL](https://openssl-library.org/) is a software library for applications that secure
> communications over computer networks against eavesdropping or need to identify the party at the
> other end. It is widely used by Internet servers, including the majority of HTTPS websites.

It is supported for [UNIX-like platforms](https://github.com/openssl/openssl/blob/master/NOTES-UNIX.md),
[Android](https://github.com/openssl/openssl/blob/master/NOTES-ANDROID.md),
[Windows](https://github.com/openssl/openssl/blob/master/NOTES-WINDOWS.md),
[DOS platform with DJGPP](https://github.com/openssl/openssl/blob/master/NOTES-DJGPP.md),
[OpenVMS](https://github.com/openssl/openssl/blob/master/NOTES-VMS.md),
[Perl](https://github.com/openssl/openssl/blob/master/NOTES-PERL.md) and
[Valgrind](https://github.com/openssl/openssl/blob/master/NOTES-VALGRIND.md).

LTS releases will be supported for at least five years, and they will specify one at least every
four years. Non-LTS releases will be supported for at least two years.

As of release 3.0.0, the OpenSSL versioning scheme is changing to a more contemporary format:
`MAJOR.MINOR.PATCH`. With this format, API/ABI compatibility will be guaranteed for the same `MAJOR`
version number. Previously they guaranteed API/ABI compatibility across the same `MAJOR.MINOR`
combination.

- `MAJOR`: API/ABI incompatible changes will increase this number
- `MINOR`: API/ABI compatible feature releases will change this
- `PATCH`: Bug fix releases will increment this number. We also allow backporting of accessor
  functions in these releases.

In addition to community support, the _OpenSSL Software Services_ provide commercial extended
support through the [Premium Enterprise Level Support contract](https://openssl-corporation.org/support/#premium).
With this contract, LTS releases remain supported beyond the public EOL date for as long as it
remains commercially viable for OpenSSL Software Services.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Supported | Premium support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4.1 | 2026-10-23 |  | 2027-11-23 |  | 4.1.1 | 2026-12-01 | <https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-41> |
| 4.0 | 2026-04-14 |  | 2027-05-14 |  | 4.0.4 | 2026-12-01 | <https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-40> |
| 3.6 | 2025-10-01 |  | 2026-11-01 |  | 3.6.5 | 2026-09-29 | <https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-36> |
| 3.5 | 2025-04-08 | Yes | 2030-04-08 |  | 3.5.10 | 2026-12-01 | <https://github.com/openssl/openssl/blob/master/CHANGES.md#openssl-35> |
| 3.4 | 2024-10-22 |  | 2026-10-22 |  | 3.4.8 | 2026-09-29 | <https://openssl-library.org/news/openssl-3.4-notes/index.html> |
| 3.3 | 2024-04-09 |  | 2026-04-09 |  | 3.3.7 | 2026-04-07 | <https://openssl-library.org/news/openssl-3.3-notes/index.html> |
| 3.2 | 2023-11-23 |  | 2025-11-23 |  | 3.2.6 | 2025-09-30 | <https://openssl-library.org/news/openssl-3.2-notes/index.html> |
| 3.1 | 2023-03-14 |  | 2025-03-14 |  | 3.1.8 | 2025-02-11 | <https://openssl-library.org/news/openssl-3.1-notes/index.html> |
| 3.0 | 2021-09-07 | Yes | 2026-09-07 | No | 3.0.22 | 2026-08-25 | <https://openssl-library.org/news/openssl-3.0-notes/index.html> |
| 1.1.1 | 2018-09-11 | Yes | 2023-09-11 | No | 1.1.1w | 2023-09-12 | <https://openssl-library.org/news/vulnerabilities-1.1.1/> |
| 1.1.0 | 2016-08-25 |  | 2019-09-11 |  | 1.1.0l | 2019-09-10 | <https://openssl-library.org/news/vulnerabilities-1.1.0/> |
| 1.0.2 | 2015-01-22 | Yes | 2019-12-31 | No | 1.0.2u | 2019-12-20 | <https://openssl-library.org/news/vulnerabilities-1.0.2/> |
| 1.0.1 | 2012-03-14 |  | 2016-12-31 |  | 1.0.1u | 2016-09-22 | <https://openssl-library.org/news/vulnerabilities-1.0.1/> |
| 1.0.0 | 2010-03-29 |  | 2015-12-31 |  | 1.0.0t | 2015-12-03 | <https://openssl-library.org/news/vulnerabilities-1.0.0/> |
| 0.9.8 | 2005-07-05 |  | 2015-12-31 |  | 0.9.8zh | 2015-12-03 | <https://openssl-library.org/news/vulnerabilities-0.9.8/> |

Changelog link template: `https://openssl-library.org/news/openssl-__RELEASE_CYCLE__-notes/index.html`

## Product details

- **addedAt**: 2022-05-10
- **category**: framework
- **iconSlug**: openssl
- **permalink**: /openssl
- **versionCommand**: openssl version
- **releasePolicyLink**: <https://openssl-library.org/policies/releasestrat/index.html>
- **eolColumn**: Supported
- **eoesColumn**: Premium support

### Identifiers

- **purl**: `pkg:github/openssl/openssl`
- **repology**: openssl
- **cpe**: `cpe:/a:openssl:openssl`
- **cpe**: `cpe:2.3:a:openssl:openssl`

### Auto

- **methods**:
  - **git**: <https://github.com/openssl/openssl.git>; **regex**: `^[o|O]pen[s|S][s|S][l|L][-|_](?P<major>\d+)[\.|_](?P<minor>\d+)[\.|_](?P<patch>\d+\w{0,2})?$`
  - release_table: <https://openssl-library.org/source/index.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Series
        - **regex**: `^(?P<value>\d+\.\d+).*$`
      - **eol**: End-of-Life
