---
id: "eol-perl"
title: "Perl end-of-life and support dates"
aliases:
  - "Perl"
  - "perl"
eol:
  product: "perl"
  category: "lang"
---

# Perl end-of-life and support dates

> [Perl](https://www.perl.org/) is a highly capable, feature-rich programming language with over 30
> years of development.

Perl used the following policy since the 5.6 release of Perl:

- Maintenance releases (ready for production use) are even numbers, such as 5.8, 5.10, 5.12.
- Development releases are odd numbers, such as 5.9, 5.11, 5.13.

This page only lists maintenance releases. Moreover, as detailed in the
[perlpolicy](https://perldoc.perl.org/perlpolicy#MAINTENANCE-AND-SUPPORT) man page, the Perl
community will, to the best of its ability, attempt to:

- Fix critical issues in the two most recent maintenance releases.
- Provide critical security patches for any maintenance release within the past three years.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Critical security patches | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 5.44 | 2026-07-15 | No | 2029-07-15 | 5.44.0 | 2026-07-15 | <https://perldoc.perl.org/5.44.0/perldelta> |
| 5.42 | 2025-07-03 | No | 2028-07-03 | 5.42.3 | 2026-08-02 | <https://perldoc.perl.org/5.42.3/perldelta> |
| 5.40 | 2024-06-09 | 2026-07-15 | 2027-06-09 | 5.40.5 | 2026-08-02 | <https://perldoc.perl.org/5.40.5/perldelta> |
| 5.38 | 2023-07-02 | 2025-07-03 | 2026-07-02 | 5.38.5 | 2025-08-03 | <https://perldoc.perl.org/5.38.5/perldelta> |
| 5.36 | 2022-05-27 | 2024-06-09 | 2025-05-27 | 5.36.3 | 2023-11-29 | <https://perldoc.perl.org/5.36.3/perldelta> |
| 5.34 | 2021-05-20 | 2023-07-02 | 2024-05-20 | 5.34.3 | 2023-11-29 | <https://perldoc.perl.org/5.34.3/perldelta> |
| 5.32 | 2020-06-20 | 2022-05-27 | 2023-06-20 | 5.32.1 | 2021-01-23 | <https://perldoc.perl.org/5.32.1/perldelta> |
| 5.30 | 2019-05-22 | 2021-05-20 | 2022-05-22 | 5.30.3 | 2020-05-29 | <https://perldoc.perl.org/5.30.3/perldelta> |
| 5.28 | 2018-06-22 | 2020-06-20 | 2021-06-23 | 5.28.3 | 2020-05-29 | <https://perldoc.perl.org/5.28.3/perldelta> |
| 5.26 | 2017-05-30 | 2019-05-22 | 2020-05-30 | 5.26.3 | 2018-11-28 | <https://perldoc.perl.org/5.26.3/perldelta> |
| 5.24 | 2016-05-09 | 2018-06-22 | 2019-05-09 | 5.24.4 | 2018-04-14 | <https://perldoc.perl.org/5.24.4/perldelta> |
| 5.22 | 2015-06-01 | 2017-05-30 | 2018-06-01 | 5.22.4 | 2017-07-15 | <https://perldoc.perl.org/5.22.4/perldelta> |
| 5.20 | 2014-05-27 | 2016-05-09 | 2017-05-27 | 5.20.3 | 2015-09-12 | <https://perldoc.perl.org/5.20.3/perldelta> |
| 5.18 | 2013-05-18 | 2015-06-01 | 2016-05-18 | 5.18.4 | 2014-10-01 | <https://perldoc.perl.org/5.18.4/perldelta> |
| 5.16 | 2012-05-20 | 2014-05-27 | 2015-05-20 | 5.16.3 | 2013-03-11 | <https://perldoc.perl.org/5.16.3/perldelta> |
| 5.14 | 2011-05-14 | 2013-05-18 | 2014-05-14 | 5.14.4 | 2013-03-10 | <https://perldoc.perl.org/5.14.4/perldelta> |
| 5.12 | 2010-04-12 | 2012-05-20 | 2013-04-12 | 5.12.5 | 2012-11-10 | <https://perldoc.perl.org/5.12.5/perldelta> |
| 5.10 | 2007-12-18 | 2011-05-14 | 2011-05-14 | 5.10.1 | 2019-05-08 | <https://perldoc.perl.org/5.10.1/perldelta> |
| 5.8 | 2002-07-18 | 2008-12-14 | 2008-12-14 | 5.8.9 | 2008-12-14 | <https://perldoc.perl.org/5.8.9/perldelta> |

Changelog link template: `https://perldoc.perl.org/__LATEST__/perldelta`

## Product details

- **addedAt**: 2020-11-20
- **category**: lang
- **iconSlug**: perl
- **permalink**: /perl
- **versionCommand**: perl -v
- **releasePolicyLink**: <https://perldoc.perl.org/perlpolicy#MAINTENANCE-AND-SUPPORT>
- **eoasColumn**: true
- **eolColumn**: Critical security patches

### Identifiers

- **purl**: `pkg:apk/alpine/perl`
- **purl**: `pkg:deb/debian/perl`
- **purl**: `pkg:deb/debian/perl-base`
- **purl**: `pkg:generic/perl`
- **purl**: `pkg:github/perl/perl5`
- **repology**: perl
- **cpe**: `cpe:2.3:a:perl:perl`
- **cpe**: `cpe:/a:perl:perl`

### Auto

- **methods**:
  - **git**: <https://github.com/Perl/perl5.git>
    - **regex**:
      - `^v(?P<major>\d+)\.(?P<minor>[1-9]*[02468])\.(?P<patch>\d+)?$`
      - `^perl-(?P<major>\d+)\.(?P<minor>\d+)([._](?P<patch>\d?\w+))?$`
    - regex_exclude:
      - `^perl-5\.10\.`
