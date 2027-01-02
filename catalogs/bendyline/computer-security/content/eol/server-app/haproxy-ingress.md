---
id: "eol-haproxy-ingress"
title: "N42 Gateway end-of-life and support dates"
aliases:
  - "N42 Gateway"
  - "haproxy-ingress"
eol:
  product: "haproxy-ingress"
  category: "server-app"
---

# N42 Gateway end-of-life and support dates

> [N42 Gateway](https://n42-gateway.github.io) (formerly HAProxy Ingress) is a Kubernetes ingress
> controller and Gateway API implementation that uses HAProxy as the load balancer to route external
> traffic to internal services, either through an embedded HAProxy or an external HAProxy instance.
> The project was [renamed from HAProxy Ingress](https://joaomora.is/articles/2026/introducing-n42-gateway/)
> in 2026.

N42 Gateway generally updates its embedded HAProxy branch as controller versions advance, though
the HAProxy version can change within a controller release cycle. For example, v0.13 used HAProxy
2.3 through v0.13.10 and 2.4 starting with v0.13.11.

## [Release Cadence](https://github.com/n42-gateway/n42-gateway/discussions/1538):

- Odd minors ship in early July and are supported until the end of the following year (about 18 months).
- Even minors ship in early January and are supported for 3 years.
- Security fixes usually get a patch release within a week. Other fixes usually ship within four weeks.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | embeddedHAProxy | supportedKubernetesVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.17 | 2026-11-30 | 2027-12-31 | 0.17.1 | 2026-12-27 | 3.0 | 1.21+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.17.1> |
| 0.16 | 2026-03-23 | 2028-12-31 | 0.16.5 | 2026-12-27 | 2.8 | 1.21+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.16.5> |
| 0.15 | 2025-10-15 | 2027-12-31 | 0.15.8 | 2026-12-27 | 2.6 | 1.21+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.15.8> |
| 0.14 | 2022-12-26 | 2027-12-31 | 0.14.16 | 2026-12-27 | 2.6 | 1.19+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.14.16> |
| 0.13 | 2021-08-13 | 2026-12-31 | 0.13.23 | 2026-12-27 | 2.4 | 1.19+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.13.23> |
| 0.12 | 2021-02-27 | 2025-10-15 | 0.12.22 | 2025-07-29 | 2.2 | 1.18\` - \`1.21 | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.12.22> |

Changelog link template: `https://github.com/n42-gateway/n42-gateway/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-04-06
- **category**: server-app
- **tags**: kubernetes
- **permalink**: /n42-gateway
- **releasePolicyLink**: <https://github.com/n42-gateway/n42-gateway/discussions/1538>
- **eolColumn**: Support

### Alternate urls

- /haproxy-ingress

### Identifiers

- **purl**: `pkg:github/n42-gateway/n42-gateway`
- **purl**: `pkg:github/jcmoraisjr/haproxy-ingress`
- **purl**: `pkg:oci/n42-gateway?repository_url=ghcr.io/n42-gateway`
- **purl**: `pkg:oci/n42-gateway?repository_url=quay.io/n42-gateway`
- **purl**: `pkg:docker/jcmoraisjr/haproxy-ingress`

### Auto

- **methods**:
  - **git**: <https://github.com/n42-gateway/n42-gateway.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`

### Custom fields

- **name**: embeddedHAProxy; **display**: after-release-column; **label**: Embedded HAProxy; **description**: Version of the embedded HAProxy; **link**: <https://github.com/n42-gateway/n42-gateway/blob/master/README.md#use-n42-gateway>
- **name**: supportedKubernetesVersion; **display**: after-release-column; **label**: Kubernetes Compatibility; **description**: Supported Kubernetes Versions; **link**: <https://github.com/n42-gateway/n42-gateway/blob/master/README.md#use-n42-gateway>
