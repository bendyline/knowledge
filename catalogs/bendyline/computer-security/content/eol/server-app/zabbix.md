---
id: "eol-zabbix"
title: "Zabbix end-of-life and support dates"
aliases:
  - "Zabbix"
  - "zabbix"
eol:
  product: "zabbix"
  category: "server-app"
---

# Zabbix end-of-life and support dates

> [Zabbix](https://www.zabbix.com/) is an open-source software tool to monitor IT infrastructure
> such as networks, servers, virtual machines, and cloud services.

A LTS (Long-Term Support) release is made once every 1.5 years. Standard releases are made once
every 6 months.

LTS releases get 3 years of full support followed by 2 years of limited support (critical and
security issues only).

Standard releases get 6 months of full support until the next stable release, followed by 1 month of
limited support (critical and security issues only).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active support ends | Security Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 8.0 | 2026-11-05 | Yes | 2029-11-30 | 2031-11-30 | 8.0.0 | 2026-11-05 | <https://www.zabbix.com/rn/rn8.0.0> |
| 7.4 | 2025-06-30 |  | 2026-11-12 | 2027-05-31 | 7.4.16 | 2026-10-20 | <https://www.zabbix.com/rn/rn7.4.16> |
| 7.2 | 2024-12-10 |  | 2025-06-30 | 2025-12-31 | 7.2.15 | 2025-12-17 | <https://www.zabbix.com/rn/rn7.2.15> |
| 7.0 | 2024-06-04 | Yes | 2027-06-30 | 2029-06-30 | 7.0.32 | 2026-10-20 | <https://www.zabbix.com/rn/rn7.0.32> |
| 6.4 | 2023-03-06 |  | 2024-06-30 | 2024-12-31 | 6.4.21 | 2025-01-27 | <https://www.zabbix.com/rn/rn6.4.21> |
| 6.2 | 2022-07-04 |  | 2023-01-31 | 2023-02-28 | 6.2.9 | 2023-03-27 | <https://www.zabbix.com/rn/rn6.2.9> |
| 6.0 | 2022-02-08 | Yes | 2025-02-28 | 2027-02-28 | 6.0.49 | 2026-10-20 | <https://www.zabbix.com/rn/rn6.0.49> |
| 5.4 | 2021-05-17 |  | 2022-02-28 | 2022-03-31 | 5.4.12 | 2022-04-04 | <https://www.zabbix.com/rn/rn5.4.12> |
| 5.0 | 2020-05-11 | Yes | 2023-05-31 | 2025-05-31 | 5.0.47 | 2025-05-20 | <https://www.zabbix.com/rn/rn5.0.47> |
| 4.0 | 2018-10-01 | Yes | 2021-10-31 | 2023-10-31 | 4.0.50 | 2023-10-30 | <https://www.zabbix.com/rn/rn4.0.50> |

Changelog link template: `https://www.zabbix.com/rn/rn__LATEST__`

## Product details

- **addedAt**: 2022-04-19
- **category**: server-app
- **tags**: php-runtime
- **permalink**: /zabbix
- **versionCommand**: zabbix_server -V
- **releasePolicyLink**: <https://www.zabbix.com/life_cycle_and_release_policy>
- **eoasColumn**: true
- **eolColumn**: Security Support

### Identifiers

- **repology**: zabbix
- **purl**: `pkg:brew/zabbix`
- **purl**: `pkg:github/zabbix/zabbix`
- **cpe**: `cpe:2.3:a:zabbix:zabbix`
- **cpe**: `cpe:/a:zabbix:zabbix`

### Auto

- **methods**:
  - **git**: <https://github.com/zabbix/zabbix.git>
