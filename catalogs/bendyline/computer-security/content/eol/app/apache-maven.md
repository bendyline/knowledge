---
id: "eol-apache-maven"
title: "Apache Maven end-of-life and support dates"
aliases:
  - "Apache Maven"
  - "apache-maven"
  - "maven"
  - "mvn"
eol:
  product: "apache-maven"
  category: "app"
---

# Apache Maven end-of-life and support dates

> [Apache Maven](https://maven.apache.org/) is a software project management and comprehension tool.
> Based on the concept of a project object model (POM), Maven can manage a project's build,
> reporting and documentation from a central piece of information.

Apache Maven follows [semantic versioning](https://semver.org). The Apache Maven team maintains 
the [two last minor versions](https://maven.apache.org/docs/history.html).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3.10 | 2026-09-27 | No | 3.10.3 | 2026-12-10 | <https://github.com/apache/maven/releases/tag/maven-3.10.3> |
| 3.9 | 2023-01-31 | No | 3.9.16 | 2026-05-17 | <https://github.com/apache/maven/releases/tag/maven-3.9.16> |
| 3.8 | 2021-03-30 | 2025-06-14 | 3.8.9 | 2025-06-14 | <https://github.com/apache/maven/releases/tag/maven-3.8.9> |
| 3.6 | 2018-10-24 | 2021-03-30 | 3.6.3 | 2019-11-19 | <https://github.com/apache/maven/releases/tag/maven-3.6.3> |
| 3.5 | 2017-04-03 | 2018-10-24 | 3.5.4 | 2018-06-17 | <https://github.com/apache/maven/releases/tag/maven-3.5.4> |
| 3.3 | 2015-03-13 | 2017-04-03 | 3.3.9 | 2015-11-10 | <https://github.com/apache/maven/releases/tag/maven-3.3.9> |
| 3.2 | 2014-02-14 | 2015-03-13 | 3.2.5 | 2014-12-14 | <https://github.com/apache/maven/releases/tag/maven-3.2.5> |
| 3.1 | 2013-06-28 | 2014-02-14 | 3.1.1 | 2013-09-17 | <https://github.com/apache/maven/releases/tag/maven-3.1.1> |
| 3.0 | 2010-10-04 | 2013-06-28 | 3.0.5 | 2013-02-19 | <https://github.com/apache/maven/releases/tag/maven-3.0.5> |
| 2 | 2006-05-07 | 2014-02-18 | 2.2.1 | 2009-08-06 | <https://github.com/apache/maven/releases/tag/maven-2.2.1> |
| 1 | 2004-07-13 | 2014-02-18 | 1.1 | 2007-06-25 | <https://maven.apache.org/archives/maven-1.x/start/release-notes-LATEST.html> |

Changelog link template: `https://github.com/apache/maven/releases/tag/maven-__LATEST__`

## Product details

- **addedAt**: 2022-11-26
- **category**: app
- **tags**: apache build-tool java-runtime
- **iconSlug**: apachemaven
- **permalink**: /apache-maven
- **versionCommand**: mvn --version
- **releasePolicyLink**: <https://maven.apache.org/docs/history.html>
- **eolColumn**: Support

### Alternate urls

- /maven
- /mvn

### Identifiers

- **repology**: maven
- **cpe**: `cpe:/a:apache:maven`
- **cpe**: `cpe:2.3:a:apache:maven`
- **repology**: maven-shared-utils
- **cpe**: `cpe:/a:apache:maven_shared_utils`
- **cpe**: `cpe:2.3:a:apache:maven_shared_utils`
- **purl**: `pkg:deb/debian/maven`
- **purl**: `pkg:deb/ubuntu/maven`
- **purl**: `pkg:github/apache/maven`
- **purl**: `pkg:maven/org.apache.maven/maven`
- **purl**: `pkg:rpm/opensuse/maven`

### Auto

- **methods**:
  - github_releases: apache/maven; **regex**: `^maven-(?P<version>[\d\.]+)$`; **template**: `{{version}}`
