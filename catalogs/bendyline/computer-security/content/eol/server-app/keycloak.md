---
id: "eol-keycloak"
title: "Keycloak end-of-life and support dates"
aliases:
  - "Keycloak"
  - "keycloak"
eol:
  product: "keycloak"
  category: "server-app"
---

# Keycloak end-of-life and support dates

> [Keycloak](https://www.keycloak.org/) is an open source identity and access management solution
> for modern applications and services.

There are 4 minor releases planned every year, and a major release every 2-3 years.
[Starting Keycloak 26.0](https://www.keycloak.org/2024/10/release-updates), backwards compatibility is guaranteed in minor releases
for Features and APIs that are fully supported.
When a minor release comes with breaking changes, such changes will be opt-in.
Moreover, deprecations can happen in a minor release, but features won't be removed until the next major version.

Only the latest major version gets active development and security fixes.
Depending on the severity of a vulnerability, the issue may be fixed in the current release or, for
lower severity vulnerabilities or hardening, in the following release.

The Keycloak JS adapter [split from Keycloak with the 26.2.0 release](https://www.keycloak.org/2025/02/keycloak-js-2620-released.html)
and now follows its own release policy. It will continue to be backwards compatible with all actively
supported releases of the Keycloak server, and deviation from this will be considered a breaking change.

Commercial offerings with long-term support of specific versions of Keycloak are provided by Red Hat
with [Red Hat Single Sign-On (RH-SSO)](https://access.redhat.com/products/single-sign-on/)
and [Red Hat build of Keycloak](https://access.redhat.com/products/red-hat-build-keycloak/).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Supported | Latest version | Latest release date |
| --- | --- | --- | --- | --- |
| 26.8 | 2026-10-01 | No | 26.8.3 | 2026-12-15 |
| 26.7 | 2026-07-09 | 2026-10-01 | 26.7.5 | 2026-09-30 |
| 26.6 | 2026-04-08 | 2026-07-09 | 26.6.4 | 2026-06-26 |
| 26.5 | 2026-01-06 | 2026-04-08 | 26.5.7 | 2026-04-02 |
| 26.4 | 2025-09-30 | 2026-01-06 | 26.4.7 | 2025-12-01 |
| 26.3 | 2025-07-02 | 2025-09-30 | 26.3.5 | 2025-09-25 |
| 26.2 | 2025-04-11 | 2025-07-02 | 26.2.5 | 2025-05-28 |
| 26.1 | 2025-01-15 | 2025-04-11 | 26.1.5 | 2025-04-11 |
| 26.0 | 2024-10-04 | 2025-01-15 | 26.0.8 | 2025-01-13 |
| 25.0 | 2024-06-10 | 2024-10-04 | 25.0.6 | 2024-09-19 |
| 24.0 | 2024-03-04 | 2024-06-10 | 24.0.5 | 2024-06-04 |
| 23.0 | 2023-11-23 | 2024-03-04 | 23.0.7 | 2024-02-22 |
| 22.0 | 2023-07-11 | 2023-11-23 | 22.0.5 | 2023-10-24 |
| 21.1 | 2023-04-19 | 2023-07-11 | 21.1.2 | 2023-06-28 |
| 21.0 | 2023-02-23 | 2023-04-19 | 21.0.2 | 2023-03-30 |
| 20.0 | 2022-11-01 | 2023-02-23 | 20.0.5 | 2023-02-21 |
| 19.0 | 2022-07-27 | 2022-11-01 | 19.0.3 | 2022-10-06 |
| 18.0 | 2022-04-20 | 2022-07-27 | 18.0.2 | 2022-06-24 |
| 17.0 | 2022-02-11 | 2022-04-20 | 17.0.1 | 2022-03-23 |
| 16.1 | 2021-12-20 | 2022-03-11 | 16.1.1 | 2022-01-25 |
| 16.0 | 2021-12-17 | 2021-12-20 | 16.0.0 | 2021-12-17 |
| 15.1 | 2021-12-10 | 2021-12-17 | 15.1.1 | 2021-12-17 |
| 15.0 | 2021-07-30 | 2021-12-10 | 15.0.2 | 2021-08-20 |
| 14.0 | 2021-06-18 | 2021-07-15 | 14.0.0 | 2021-06-18 |
| 13.0 | 2021-05-06 | 2021-06-18 | 13.0.1 | 2021-05-25 |
| 12.0 | 2020-12-16 | 2021-05-06 | 12.0.4 | 2021-03-01 |
| 11.0 | 2020-07-22 | 2020-12-16 | 11.0.3 | 2020-11-05 |
| 10.0 | 2020-04-29 | 2020-07-22 | 10.0.2 | 2020-06-02 |

Changelog link template: `https://www.keycloak.org/docs/latest/release_notes/index.html#keycloak-{{'__LATEST__'|replace:'.','-'}}`

## Product details

- **addedAt**: 2022-12-15
- **category**: server-app
- **tags**: java-runtime red-hat linux-foundation
- **iconSlug**: keycloak
- **permalink**: /keycloak
- **releasePolicyLink**: <https://github.com/keycloak/keycloak/security/policy#supported-versions>
- **eolColumn**: Supported

### Identifiers

- **purl**: `pkg:github/keycloak/keycloak`
- **purl**: `pkg:maven/org.keycloak/keycloak-core`
- **repology**: keycloak
- **cpe**: `cpe:2.3:a:redhat:keycloak`

### Auto

- **methods**:
  - github_releases: keycloak/keycloak
