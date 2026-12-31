---
id: "eol-ruby"
title: "Ruby end-of-life and support dates"
aliases:
  - "Ruby"
  - "ruby"
eol:
  product: "ruby"
  category: "lang"
---

# Ruby end-of-life and support dates

> [Ruby](https://www.ruby-lang.org/) is a dynamic, open-source programming language with a focus on
> simplicity and productivity. It has an elegant syntax that is natural to read and easy to write.

Since Ruby 2.1, a new major version of Ruby has been released every year on December 25th, and EOLed
3 years, 3 months later.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support Status | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 4.1 | 2026-12-25 | 2030-03-31 | 4.1.0 | 2026-12-25 | <https://github.com/ruby/ruby/releases/tag/v4.1.0> |
| 4.0 | 2025-12-25 | 2029-03-31 | 4.0.10 | 2026-11-18 | <https://github.com/ruby/ruby/releases/tag/v4.0.10> |
| 3.4 | 2024-12-24 | 2028-03-31 | 3.4.13 | 2026-11-19 |  |
| 3.3 | 2023-12-25 | 2027-03-31 | 3.3.14 | 2026-11-19 |  |
| 3.2 | 2022-12-25 | 2026-04-01 | 3.2.11 | 2026-03-27 |  |
| 3.1 | 2021-12-25 | 2025-03-26 | 3.1.7 | 2025-03-26 |  |
| 3.0 | 2020-12-25 | 2024-04-23 | 3.0.7 | 2024-04-23 |  |
| 2.7 | 2019-12-25 | 2023-03-31 | 2.7.8 | 2023-03-30 |  |
| 2.6 | 2018-12-25 | 2022-03-31 | 2.6.10 | 2022-04-12 |  |
| 2.5 | 2017-12-25 | 2021-03-31 | 2.5.9 | 2021-04-05 |  |
| 2.4 | 2016-12-23 | 2020-03-31 | 2.4.10 | 2020-03-31 |  |
| 2.3 | 2015-12-24 | 2019-03-31 | 2.3.8 | 2018-10-17 |  |
| 2.2 | 2014-12-25 | 2018-03-31 | 2.2.10 | 2018-03-28 |  |
| 2.1 | 2013-12-25 | 2017-03-31 | 2.1.10 | 2016-03-31 |  |
| 2.0.0 | 2013-02-24 | 2016-02-24 | 2.0.0p648 | 2015-12-16 | None |
| 1.9.3 | 2011-10-30 | 2015-02-23 | 1.9.3p551 | 2014-11-13 | None |
| 1.8 | 2003-08-04 | 2013-06-30 | 1.8.7p374 | 2013-06-27 | None |

Changelog link template: `https://github.com/ruby/ruby/releases/tag/v{{'__LATEST__'|replace:'.','_'}}`

## Product details

- **addedAt**: 2019-05-28
- **category**: lang
- **iconSlug**: ruby
- **permalink**: /ruby
- **versionCommand**: ruby --version
- **releasePolicyLink**: <https://www.ruby-lang.org/en/downloads/branches/>
- **eolColumn**: Support Status

### Auto

- **methods**:
  - **git**: <https://github.com/ruby/ruby.git>; **regex**: `^v(?P<major>\d+)(_|\.)(?P<minor>\d+)(_|\.)(?P<patch>\d{1,3})(_|\.)?(?P<tiny>\d+)?$`; **template**: \{\{major\}\}.\{\{minor\}\}.\{\{patch\}\}\{%if tiny %\}p\{\{tiny\}\}\{%endif%\}

### Identifiers

- **repology**: ruby
- **purl**: `pkg:alpm/arch/ruby`
- **purl**: `pkg:brew/ruby`
- **purl**: `pkg:docker/library/ruby`
- **purl**: `pkg:generic/ruby`
- **purl**: `pkg:rpm/fedora/ruby`
- **purl**: `pkg:rpm/redhat/ruby`
- **purl**: `pkg:rpm/centos/ruby`
- **purl**: `pkg:github/ruby/ruby`
- **cpe**: `cpe:/a:ruby-lang:ruby`
- **cpe**: `cpe:2.3:a:ruby-lang:ruby`
