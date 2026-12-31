---
id: "eol-rtpengine"
title: "rtpengine end-of-life and support dates"
aliases:
  - "rtpengine"
eol:
  product: "rtpengine"
  category: "server-app"
---

# rtpengine end-of-life and support dates

> The [Sipwise NGCP rtpengine](https://www.sipwise.com/archives/products/rtpengine) is a proxy for RTP traffic and other UDP-based media traffic.
> It’s meant to be used with the Kamailio SIP proxy and forms a drop-in replacement for any of the other available RTP and media proxies.

rtpengine release, support and EOL policies are not documented, but support status for each release can be found on <https://www.sipwise.com/releases/>.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | End of life | Latest version | Latest release date |
| --- | --- | --- | --- | --- | --- |
| 26.3 | 2026-10-31 |  | 2027-02-28 | 26.3.1.8 | 2026-12-18 |
| 26.2 | 2026-08-31 |  | 2026-10-31 | 26.2.1.6 | 2026-11-02 |
| 26.1 | 2026-06-30 |  | 2026-08-31 | 26.1.1.11 | 2026-09-16 |
| 26.0 | 2026-05-01 | Yes | 2029-05-01 | 26.0.1.33 | 2026-12-18 |
| 14.1 | 2026-02-28 |  | 2026-05-01 | 14.1.1.21 | 2026-08-07 |
| 14.0 | 2025-12-17 |  | 2026-02-28 | 14.0.1.11 | 2026-05-18 |
| 13.5 | 2025-09-26 | Yes | 2028-09-28 | 13.5.1.35 | 2026-12-18 |
| 13.4 | 2025-06-27 |  | 2025-09-26 | 13.4.1.10 | 2025-10-21 |
| 13.3 | 2025-05-14 |  | 2025-06-27 | 13.3.1.16 | 2025-10-21 |
| 13.2 | 2025-02-21 |  | 2025-05-14 | 13.2.1.16 | 2025-06-30 |
| 13.1 | 2024-12-20 |  | 2025-02-21 | 13.1.1.16 | 2025-05-09 |
| 13.0 | 2024-11-08 |  | 2024-12-20 | 13.0.1.10 | 2025-01-20 |
| 12.5 | 2024-09-20 | Yes | 2027-09-24 | 12.5.1.58 | 2026-12-18 |
| 12.4 | 2024-05-31 |  | 2024-09-20 | 12.4.1.11 | 2024-10-22 |
| 12.3 | 2024-04-05 |  | 2024-05-31 | 12.3.1.6 | 2024-10-22 |
| 12.2 | 2024-02-09 |  | 2024-04-05 | 12.2.1.5 | 2024-03-20 |
| 12.1 | 2023-12-22 |  | 2024-02-09 | 12.1.1.7 | 2024-02-16 |
| 12.0 | 2023-11-03 |  | 2023-12-22 | 12.0.1.5 | 2023-12-21 |
| 11.5 | 2023-09-22 | Yes | 2026-09-11 | 11.5.1.53 | 2026-06-29 |
| 11.4 | 2023-07-21 |  | 2023-09-08 | 11.4.1.8 | 2024-02-16 |
| 11.3 | 2023-04-14 |  | 2023-07-21 | 11.3.1.15 | 2024-02-16 |
| 11.2 | 2023-02-17 |  | 2023-04-14 | 11.2.1.12 | 2023-05-16 |
| 11.1 | 2022-10-28 |  | 2023-02-17 | 11.1.1.12 | 2023-05-12 |
| 11.0 | 2022-09-02 |  | 2022-10-28 | 11.0.1.7 | 2022-10-12 |
| 10.5 | 2022-07-08 | Yes | 2025-09-05 | 10.5.9.1 | 2025-07-29 |
| 9.5 | 2021-07-02 |  | 2024-09-06 | 9.5.9.1 | 2024-07-01 |
| 8.5 | 2020-07-31 |  | 2023-12-08 | 8.5.12.2 | 2023-12-15 |

Changelog link template: `https://www.sipwise.com/releases/{{'__RELEASE_DATE__'|split:'-'|first}}/mr__RELEASE_CYCLE__`

## Product details

- **addedAt**: 2025-02-12
- **category**: server-app
- **permalink**: /rtpengine
- **versionCommand**: rtpengine -v
- **releaseLabel**: `mr__RELEASE_CYCLE__`

### Identifiers

- **purl**: `pkg:github/sipwise/rtpengine`
- **repology**: rtpengine

### Auto

- **methods**:
  - **git**: <https://github.com/sipwise/rtpengine.git>; **regex**: `^mr(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)(\.(?P<tiny>\d+))?$`
  - json_releases: <https://www.sipwise.com/releases/releases.json>; **selector**: `$[*]`
    - **fields**:
      - **releaseCycle**:
        - **selector**: id
        - **regex**: `^mr(?P<major>\d+)\.(?P<minor>\d+)$`
        - **template**: `{{major}}.{{minor}}`
      - **releaseDate**: start
      - **eol**: end
