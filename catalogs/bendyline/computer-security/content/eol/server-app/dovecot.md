---
id: "eol-dovecot"
title: "Dovecot end-of-life and support dates"
aliases:
  - "Dovecot"
  - "dovecot"
eol:
  product: "dovecot"
  category: "server-app"
---

# Dovecot end-of-life and support dates

> [Dovecot](https://dovecot.org/) is an open source email server for Linux/UNIX-like systems,
> written with security primarily in mind.

Currently there are two variants of Dovecot:

- the community edition (CE) released under the GNU Lesser General Public License (LGPL) 2.1
- [Dovecot Pro](https://www.dovecotpro.com/) which powers additional features and extended EOL policies

This page tracks Dovecot CE.

According to the latest lifecycle announcement, the current release cycle receives feature, bug and
security patches while the previous cycle only gets critical security bug fixes.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Support | Security Support | Latest version | Latest release date | staleReleaseThresholdDays | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2.4 | 2025-01-24 | No | No | 2.4.5 | 2026-08-28 |  | <https://github.com/dovecot/core/releases/tag/2.4.5> |
| 2.3 | 2017-12-22 | 2025-01-24 | No | 2.3.21.1 | 2024-08-14 | 1095 | <https://github.com/dovecot/core/releases/tag/2.3.21.1> |
| 2.2 | 2013-04-11 | 2017-12-22 | 2025-01-24 | 2.2.36.4 | 2019-08-28 |  | <https://github.com/dovecot/core/releases/tag/2.2.36.4> |
| 2.1 | 2012-02-16 | 2013-04-11 | 2017-12-22 | 2.1.16 | 2013-04-05 |  | <https://github.com/dovecot/core/releases/tag/2.1.16> |
| 2.0 | 2010-08-16 | 2012-02-16 | 2013-04-11 | 2.0.15 | 2011-09-16 |  | <https://github.com/dovecot/core/releases/tag/2.0.15> |

Changelog link template: `https://github.com/dovecot/core/releases/tag/__LATEST__`

## Product details

- **addedAt**: 2025-08-22
- **category**: server-app
- **iconSlug**: dovecot
- **permalink**: /dovecot
- **versionCommand**: dovecot --version
- **releasePolicyLink**: <https://dovecot.org/mailman3/archives/list/dovecot-news@dovecot.org/thread/3P45L76DOC3NKUNSSPIXQNKINGOCYH5K/>
- **eolColumn**: Security Support
- **eoasColumn**: Active Support

### Identifiers

- **purl**: `pkg:github/dovecot/core`
- **repology**: dovecot
- **cpe**: `cpe:2.3:a:dovecot:dovecot`

### Auto

- **methods**:
  - **git**: <https://github.com/dovecot/core.git>
