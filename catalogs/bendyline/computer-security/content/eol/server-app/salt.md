---
id: "eol-salt"
title: "Salt end-of-life and support dates"
aliases:
  - "Salt"
  - "salt"
  - "saltstack"
eol:
  product: "salt"
  category: "server-app"
---

# Salt end-of-life and support dates

> [Salt](https://saltproject.io/index.html) is software to automate the management and configuration
> of any infrastructure or application at scale.

Beginning with the 3006 release of Salt, the Salt Project is following an LTS/STS release strategy.
Under this strategy, there is one long-term support (LTS) and one short-term support (STS) release a
year.

LTS releases prioritize stability. They are usually released in the first 4 months of the year and receive
one year of full support, with bug/security fixes, followed by one year of security support.

STS releases provide access to newer features in between LTS. They are released around the midpoint
the year and receive three months of full support, with new OS support and bug/security fixes,
followed by three months of security support.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | CVE & Critical Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3008 | 2026-05-27 | Yes | 2027-06-30 | 2028-06-30 | 3008.7 | 2026-12-21 | <https://docs.saltproject.io/en/3008/topics/releases/3008.7.html> |
| 3007 | 2024-03-06 |  | 2026-06-30 | 2026-07-31 | 3007.18 | 2026-12-01 | <https://github.com/saltstack/salt/blob/3007.x/CHANGELOG.md> |
| 3006 | 2023-04-18 | Yes | 2026-07-31 | 2027-06-30 | 3006.31 | 2026-12-01 | <https://docs.saltproject.io/en/3006/topics/releases/3006.31.html> |
| 3005 | 2022-08-22 |  | 2023-08-25 | 2024-02-25 | 3005.5 | 2024-01-24 | <https://docs.saltproject.io/en/latest/topics/releases/3005.5.html> |
| 3004 | 2021-10-12 |  | 2022-10-18 | 2023-04-18 | 3004.2 | 2022-05-13 | <https://docs.saltproject.io/en/latest/topics/releases/3004.2.html> |
| 3003 | 2021-03-23 |  | 2022-03-31 | 2022-09-30 | 3003.5 | 2022-05-24 | <https://docs.saltproject.io/en/latest/topics/releases/3003.5.html> |
| 3002 | 2020-10-20 |  | 2021-10-21 | 2022-04-21 | 3002.9 | 2022-05-26 | <https://docs.saltproject.io/en/latest/topics/releases/3002.9.html> |
| 3001 | 2020-06-09 |  | 2021-06-30 | 2021-12-31 | 3001.8 | 2021-08-24 | <https://docs.saltproject.io/en/latest/topics/releases/3001.8.html> |
| 3000 | 2020-02-01 |  | 2021-02-28 | 2021-08-31 | 3000.9 | 2021-03-10 | <https://docs.saltproject.io/en/latest/topics/releases/3000.9.html> |
| 2019.2 | 2019-01-07 |  | 2020-03-31 | 2020-09-30 | 2019.2.8 | 2020-12-01 | <https://docs.saltproject.io/en/latest/topics/releases/2019.2.8.html> |
| 2018.3 | 2018-02-22 |  | 2019-04-30 | 2019-10-31 | 2018.3.5 | 2020-01-07 | <https://docs.saltproject.io/en/latest/topics/releases/2018.3.5.html> |
| 2017.7 | 2017-06-14 |  | 2018-06-30 | 2019-08-30 | 2017.7.8 | 2018-09-07 | <https://docs.saltproject.io/en/latest/topics/releases/2017.7.8.html> |
| 2016.3 | 2016-02-02 |  | 2017-05-31 | 2017-11-30 | 2016.3.8 | 2017-08-31 | <https://docs.saltproject.io/en/latest/topics/releases/2016.3.8.html> |
| 2015.8 | 2015-07-02 |  | 2016-09-30 | 2017-03-31 | 2015.8.13 | 2017-01-09 | <https://docs.saltproject.io/en/latest/topics/releases/2015.8.13.html> |
| 2015.5 | 2015-05-06 |  | 2016-05-31 | 2016-11-30 | 2015.5.11 | 2016-07-22 | <https://docs.saltproject.io/en/latest/topics/releases/2015.5.11.html> |
| 2014.7 | 2014-07-15 |  | 2015-11-30 | 2016-05-31 | 2014.7.9 | 2016-03-11 | <https://docs.saltproject.io/en/latest/topics/releases/2014.7.9.html> |

Changelog link template: `https://docs.saltproject.io/en/__RELEASE_CYCLE__/topics/releases/__LATEST__.html`

## Product details

- **addedAt**: 2023-08-14
- **category**: server-app
- **tags**: python-runtime
- **iconSlug**: saltproject
- **permalink**: /salt
- **versionCommand**: salt --version
- **releasePolicyLink**: <https://docs.saltproject.io/salt/install-guide/en/latest/topics/salt-version-support-lifecycle.html>
- **eolColumn**: CVE & Critical Support
- **eoasColumn**: true

### Alternate urls

- /saltstack

### Auto

- **methods**:
  - **git**: <https://github.com/saltstack/salt.git>; **regex**: `^v(?P<version>([1-9]\d*)(\.\d+){0,3})$`; **template**: `{{version}}`
  - release_table: <https://docs.saltproject.io/salt/install-guide/en/latest/topics/salt-version-support-lifecycle.html#1>
    - **fields**:
      - **releaseCycle**:
        - **column**: Salt version
        - **regex**: `^(?P<value>\d{4}).+$`
      - **eoas**: Active support ends
      - **eol**: CVE and critical support ends
  - release_table: <https://docs.saltproject.io/salt/install-guide/en/latest/topics/salt-version-support-lifecycle.html#2>
    - **fields**:
      - **releaseCycle**: Salt version
      - **eoas**: Phase 2 support ends
      - **eol**: Phase 3 support ends

### Identifiers

- **repology**: salt
- **purl**: `pkg:oci/docker-salt-master?repository_url=ghcr.io/cdalvaro`
- **purl**: `pkg:docker/saltstack/salt`
- **purl**: `pkg:github/saltstack/salt`
- **cpe**: `cpe:2.3:a:saltstack:salt`
