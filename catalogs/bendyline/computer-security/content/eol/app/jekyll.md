---
id: "eol-jekyll"
title: "Jekyll end-of-life and support dates"
aliases:
  - "Jekyll"
  - "jekyll"
eol:
  product: "jekyll"
  category: "app"
---

# Jekyll end-of-life and support dates

> [Jekyll](https://jekyllrb.com/) is a simple, blog-aware, static site generator. It takes text
> written in your favorite markup language and uses layouts to create a static website. You can
> tweak the site’s look and feel, URLs, the data displayed on the page, and more.

Jekyll follows [Semantic Versioning](https://semver.org/). It does not have a fixed release policy,
nor a clearly defined support policy. Nevertheless, limited bug fixes and security updates are
always applied to [the version used by GitHub Pages](https://pages.github.com/versions/) (Currently
`3.10.x`).

## [Ruby Compatibility](https://jekyllrb.com/docs/installation/)

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Development | Active Maintenance | Latest version | Latest release date | staleReleaseThresholdDays | minRubyVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 2019-08-20 | No | No | 4.4.1 | 2025-01-29 | 730 | 2.5+ | <https://github.com/jekyll/jekyll/releases/tag/v4.4.1> |
| 3 | 2015-10-26 | Yes | No | 3.10.0 | 2024-06-24 | 1095 | 2.0+ | <https://github.com/jekyll/jekyll/releases/tag/v3.10.0> |
| 2 | 2014-05-06 | Yes | 2015-10-27 | 2.5.3 | 2014-12-22 |  | 1.9.3+ | <https://github.com/jekyll/jekyll/releases/tag/v2.5.3> |
| 1 | 2013-05-06 | Yes | 2014-05-07 | 1.5.1 | 2014-03-28 |  | 1.8+ | <https://github.com/jekyll/jekyll/releases/tag/v1.5.1> |
| 0 | 2008-10-19 | Yes | 2014-05-07 | 0.9.0 | 2010-12-15 |  | 1.8+ | <https://github.com/jekyll/jekyll/releases/tag/v0.9.0> |

Changelog link template: `https://github.com/jekyll/jekyll/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-01-31
- **category**: app
- **tags**: ruby-runtime
- **iconSlug**: jekyll
- **permalink**: /jekyll
- **releasePolicyLink**: <https://jekyllrb.com/docs/security/>
- **eoasColumn**: Active Development
- **eolColumn**: Active Maintenance

### Custom fields

- **name**: minRubyVersion; **display**: api-only; **label**: Ruby; **description**: Minimum required Ruby version; **link**: <https://jekyllrb.com/docs/installation/>

### Identifiers

- **purl**: `pkg:github/jekyll/jekyll`
- **cpe**: `cpe:/a:jekyllrb:jekyll`
- **cpe**: `cpe:2.3:a:jekyllrb:jekyll`
- **repology**: `ruby:jekyll`

### Auto

- **methods**:
  - **git**: <https://github.com/jekyll/jekyll.git>
