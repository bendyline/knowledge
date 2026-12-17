---
id: "eol-behat"
title: "Behat end-of-life and support dates"
aliases:
  - "Behat"
  - "behat"
eol:
  product: "behat"
  category: "framework"
---

# Behat end-of-life and support dates

> [Behat](https://docs.behat.org/en/latest/) is an open-source test framework for PHP.

Behat follows [semantic versioning](https://semver.org). Major releases receive:

- bugfixes for at least 12 months after the release of the next major,
- security fixes for at least 24 months after the release of the next major.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | 2026-09-28 | No | No | 4.1.1 | 2026-11-20 | <https://github.com/Behat/Behat/releases/tag/v4.1.1> |
| 3 | 2014-04-20 | 2027-09-30 | 2028-09-30 | 3.35.1 | 2026-11-20 | <https://github.com/Behat/Behat/releases/tag/v3.35.1> |
| 2 | 2011-07-01 | 2015-06-30 | 2015-06-30 | 2.5.5 | 2015-06-01 | <https://github.com/Behat/Behat/releases/tag/v2.5.5> |

Changelog link template: `https://github.com/Behat/Behat/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-06-29
- **category**: framework
- **tags**: php-runtime
- **permalink**: /behat
- **releasePolicyLink**: <https://docs.behat.org/en/latest/releases.html>
- **eoasColumn**: true

### Auto

- **methods**:
  - **git**: <https://github.com/Behat/Behat.git>
  - release_table: <https://docs.behat.org/en/latest/releases.html>
    - **fields**:
      - **releaseCycle**:
        - **column**: Major
        - **regex**: `^v?(?P<value>\d+)\.x$`
        - **template**: `{{value}}`
      - **eoas**: Bugfix EOL
      - **eol**: Security EOL

### Identifiers

- **purl**: `pkg:composer/behat/behat`
- **purl**: `pkg:github/behat/behat`
