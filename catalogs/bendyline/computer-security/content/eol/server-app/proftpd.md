---
id: "eol-proftpd"
title: "ProFTPD end-of-life and support dates"
aliases:
  - "ProFTPD"
  - "proftpd"
eol:
  product: "proftpd"
  category: "server-app"
---

# ProFTPD end-of-life and support dates

> [ProFTPD](http://www.proftpd.org/) is a highly configurable GPL-licensed FTP daemon for Unix and
> Unix-like operating systems.

ProFTPD follows a release policy roughly summarized as:

- there is one `stable` release cycle which is the current actively maintained branch
- there is one `maintenance` release cycle which still gets backported fixes from `stable`
- a new release cycle puts the previous one into "maintenance mode" and completely ends the
  next-to-last one
- maintenance happens by releasing a tiny version in the maintenance branch
- the tiny version part is added as a letter directly to the release version without a separator
- the first maintenance release for the current stable version starts the next cycle
- there are several release candidates before a new stable release happens

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Stable Support | Maintenance Support | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.3.9 | 2025-03-14 | No | No | 1.3.9g | 2026-12-16 | 500 | <https://github.com/proftpd/proftpd/releases/tag/v1.3.9g> |
| 1.3.8 | 2022-12-04 | 2025-03-14 | No | 1.3.8d | 2025-03-14 | 600 | <https://github.com/proftpd/proftpd/releases/tag/v1.3.8d> |
| 1.3.7 | 2020-07-20 | 2022-12-04 | 2025-03-14 | 1.3.7f | 2022-12-04 |  | <https://github.com/proftpd/proftpd/releases/tag/v1.3.7f> |
| 1.3.6 | 2017-04-09 | 2020-07-20 | 2022-12-04 | 1.3.6e | 2020-07-20 |  | <https://github.com/proftpd/proftpd/releases/tag/v1.3.6e> |
| 1.3.5 | 2015-05-27 | 2017-04-09 | 2020-07-20 | 1.3.5e | 2017-04-09 |  | <https://github.com/proftpd/proftpd/releases/tag/v1.3.5e> |

Changelog link template: `https://github.com/proftpd/proftpd/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-05-03
- **category**: server-app
- **permalink**: /proftpd
- **versionCommand**: proftpd --version
- **releasePolicyLink**: <http://www.proftpd.org/docs/howto/Versioning.html>
- **eolColumn**: Maintenance Support
- **eoasColumn**: Stable Support

### Identifiers

- **purl**: `pkg:github/proftpd/proftpd`
- **repology**: proftpd
- **cpe**: `cpe:2.3:a:proftpd:proftpd`

### Auto

- **methods**:
  - **git**: <https://github.com/proftpd/proftpd.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)(?P<tiny>[a-q])?$`; **template**: \{\{major\}\}.\{\{minor\}\}.\{\{patch\}\}\{%if tiny %\}\{\{tiny\}\}\{%endif%\}
