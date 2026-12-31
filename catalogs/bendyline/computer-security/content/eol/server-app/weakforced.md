---
id: "eol-weakforced"
title: "Weakforced end-of-life and support dates"
aliases:
  - "Weakforced"
  - "weakforced"
  - "wforce"
eol:
  product: "weakforced"
  category: "server-app"
---

# Weakforced end-of-life and support dates

> [Weakforced](https://powerdns.github.io/weakforced/) is an open-source anti-abuse engine for
> authentication systems, acting as a policy decision point for email systems, web portals and any
> other type of system that is open to authentication abuse on the Internet.

Wforce does not follow a documented release policy.
Looking at the latest releases, it seems that:

- there is a new minor release every year
- there are patch versions for the latest release cycle as needed
- each new release cycle ends the previous one
- public/stable cycles do have an even minor number

Wforce is a project by Dovecot, PowerDNS and Open-Xchange. For historical reasons, it lives in the
PowerDNS GitHub organization. Usage of wforce is not bound to any of those tools.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3.2 | 2026-08-20 | No | 3.2.0 | 2026-08-20 | <https://github.com/PowerDNS/weakforced/releases/tag/v3.2.0> |
| 3.0 | 2025-08-20 | 2026-08-20 | 3.0.1 | 2026-04-27 | <https://github.com/PowerDNS/weakforced/releases/tag/v3.0.1> |
| 2.12 | 2024-08-23 | 2025-08-20 | 2.12.1 | 2025-02-11 | <https://github.com/PowerDNS/weakforced/releases/tag/v2.12.1> |
| 2.10 | 2023-12-05 | 2025-11-05 | 2.10.3 | 2025-11-05 | <https://github.com/PowerDNS/weakforced/releases/tag/v2.10.3> |
| 2.8 | 2022-12-05 | 2023-12-20 | 2.8.0 | 2022-12-05 | <https://github.com/PowerDNS/weakforced/releases/tag/v2.8.0> |
| 2.6 | 2021-11-24 | 2022-12-05 | 2.6.2 | 2022-05-19 | <https://github.com/PowerDNS/weakforced/releases/tag/v2.6.2> |
| 2.4 | 2020-08-05 | 2021-11-24 | 2.4.1 | 2021-07-01 | <https://github.com/PowerDNS/weakforced/releases/tag/v2.4.1> |
| 2.2 | 2019-11-07 | 2020-08-05 | 2.2.2 | 2020-03-13 | <https://github.com/PowerDNS/weakforced/releases/tag/v2.2.2> |
| 2.0 | 2018-12-11 | 2019-11-25 | 2.0.1 | 2019-04-16 | <https://github.com/PowerDNS/weakforced/releases/tag/v2.0.1> |

Changelog link template: `https://github.com/PowerDNS/weakforced/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2025-03-20
- **category**: server-app
- **tags**: web-server
- **permalink**: /weakforced
- **versionCommand**:

  #run wforce client\
  wforce -c\
  \> showVersion()

### Alternate urls

- /wforce

### Auto

- **methods**:
  - **git**: <https://github.com/PowerDNS/weakforced.git>

### Identifiers

- **purl**: `pkg:github/powerdns/weakforced`
- **repology**: weakforced
