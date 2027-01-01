---
id: "eol-jruby"
title: "JRuby end-of-life and support dates"
aliases:
  - "JRuby"
  - "jruby"
eol:
  product: "jruby"
  category: "lang"
---

# JRuby end-of-life and support dates

> [JRuby](https://www.jruby.org/) is a high-performance, stable, fully threaded Java implementation of the Ruby programming language.

JRuby provides a new LTS release every two years, starting in spring 2027. Releases in the
alternating years are edge or development versions without LTS guarantees.

Release lines that reach end-of-life enter a "soft" EOL: they no longer get regular releases,
only sponsored and security releases.

Each major JRuby version targets a specific [Ruby MRI language level](https://www.jruby.org/download) documented in the table above.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Support | Latest version | Latest release date | minJavaVersion | supportedRubyVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10.1 | 2026-04-21 |  | No | 10.1.3.1 | 2026-12-03 | 21 | 4.0 | <https://github.com/jruby/jruby/releases/tag/10.1.3.1> |
| 10.0 | 2025-04-14 | Yes | 2028-04-01 | 10.0.8.1 | 2026-12-03 | 21 | 3.4 | <https://github.com/jruby/jruby/releases/tag/10.0.8.1> |
| 9.4 | 2022-11-23 |  | 2026-04-21 | 9.4.16.1 | 2026-12-03 | 8 | 3.1 | <https://github.com/jruby/jruby/releases/tag/9.4.16.1> |
| 9.3 | 2021-09-22 |  | 2024-06-26 | 9.3.15.0 | 2024-06-26 | 8 | 2.6 | <https://github.com/jruby/jruby/releases/tag/9.3.15.0> |
| 9.2 | 2018-05-24 |  | 2022-06-27 | 9.2.21.0 | 2022-06-27 | 8 | 2.5 | <https://github.com/jruby/jruby/releases/tag/9.2.21.0> |
| 9.1 | 2016-05-02 |  | 2018-04-20 | 9.1.17.0 | 2018-04-20 | 7 | 2.3 | <https://github.com/jruby/jruby/releases/tag/9.1.17.0> |
| 9.0 | 2015-07-21 |  | 2016-01-30 | 9.0.5.0 | 2016-01-26 | 7 | 2.2 | <https://github.com/jruby/jruby/releases/tag/9.0.5.0> |

Changelog link template: `https://github.com/jruby/jruby/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2026-05-08
- **category**: lang
- **tags**: java-runtime
- **permalink**: /jruby
- **versionCommand**: jruby --version
- **releasePolicyLink**: <https://www.jruby.org/2026/04/21/jruby-10-1-0-0.html#new-policy-for-eol-and-lts-releases>
- **eolColumn**: Support

### Identifiers

- **repology**: jruby
- **purl**: `pkg:github/jruby/jruby`
- **purl**: `pkg:maven/org.jruby/jruby`

### Custom fields

- **name**: supportedRubyVersion; **display**: after-release-column; **label**: Ruby Compatibility; **description**: Ruby version Compatibility
- **name**: minJavaVersion; **display**: after-release-column; **label**: Required Java Version; **description**: Required minimum Java for running JRuby

### Auto

- **methods**:
  - **git**: <https://github.com/jruby/jruby.git>; **regex**: `^(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)\.(?P<tiny>\d+)$`; **template**: `{{major}}.{{minor}}.{{patch}}.{{tiny}}`
