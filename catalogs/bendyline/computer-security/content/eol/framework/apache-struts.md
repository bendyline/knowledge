---
id: "eol-apache-struts"
title: "Apache Struts end-of-life and support dates"
aliases:
  - "Apache Struts"
  - "apache-struts"
  - "struts"
eol:
  product: "apache-struts"
  category: "framework"
---

# Apache Struts end-of-life and support dates

> [Apache Struts](https://struts.apache.org/) is a free, open-source, MVC framework for creating
> Java web applications. It favors convention over configuration, is extensible using a plugin
> architecture, and ships with plugins to support REST, AJAX, and JSON.

Apache Struts follows [semantic versioning](https://semver.org). Release, support, and EOL policies
are not documented, but EOL notices are announced on <https://struts.apache.org/>.

[Commercial support](https://struts.apache.org/commercial-support.html) to secure end-of-life versions of Apache Struts is available from HeroDevs
as part of their [Never-Ending Support initiative for Apache Struts](https://www.herodevs.com/support/struts-nes).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Commercial Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 7 | 2024-12-11 | No |  | 7.5.1 | 2026-11-25 | <https://cwiki.apache.org/confluence/display/WW/Version+Notes+7.5.1> |
| 6 | 2022-06-02 | No |  | 6.13.0 | 2026-11-08 | <https://cwiki.apache.org/confluence/display/WW/Version+Notes+6.13.0> |
| 2.5 | 2016-05-05 | 2024-04-30 | No | 2.5.33 | 2023-12-05 | <https://cwiki.apache.org/confluence/display/WW/Version+Notes+2.5.33> |
| 2.3 | 2011-12-08 | 2019-05-14 | No | 2.3.37 | 2018-12-30 | <https://cwiki.apache.org/confluence/display/WW/Version+Notes+2.3.37> |
| 2.2 | 2010-06-29 | Yes | No | 2.2.3.1 | 2011-09-07 | <https://cwiki.apache.org/confluence/display/WW/Version+Notes+2.2.3.1> |
| 2.1 | 2007-10-29 | Yes | No | 2.1.8.1 | 2009-10-02 | <https://cwiki.apache.org/confluence/display/WW/Version+Notes+2.1.8.1> |
| 2.0 | 2006-09-24 | Yes | No | 2.0.14 | 2008-11-16 | <https://cwiki.apache.org/confluence/display/WW/Release+Notes+2.0.14> |
| 1.3 | 2005-12-14 | 2013-04-05 | No | 1.3.10 | 2008-12-07 | <https://struts.apache.org/struts1eol-announcement.html> |
| 1.2 | 2004-07-11 | Yes | No | 1.2.9 | 2006-03-23 | None |

Changelog link template: `https://cwiki.apache.org/confluence/display/WW/Version+Notes+__LATEST__`

## Product details

- **addedAt**: 2024-01-21
- **category**: framework
- **tags**: apache herodevs java-runtime
- **iconSlug**: apache
- **permalink**: /apache-struts
- **eolColumn**: Support
- **eoesColumn**: Commercial Support

### Alternate urls

- /struts

### Identifiers

- **repology**: struts
- **cpe**: `cpe:/a:apache:struts`
- **cpe**: `cpe:2.3:a:apache:struts`
- **purl**: `pkg:maven/org.apache.struts/struts2-core`
- **purl**: `pkg:github/apache/struts`

### Auto

- **methods**:
  - **git**: <https://github.com/apache/struts.git>; **regex**: `^STRUTS_(?P<major>\d+)_(?P<minor>\d+)_(?P<patch>\d+)(_(?P<tiny>\d+))?$`
