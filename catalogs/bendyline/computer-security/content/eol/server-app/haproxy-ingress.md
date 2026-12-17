---
id: "eol-haproxy-ingress"
title: "HAProxy Ingress end-of-life and support dates"
aliases:
  - "HAProxy Ingress"
  - "haproxy-ingress"
eol:
  product: "haproxy-ingress"
  category: "server-app"
---

# HAProxy Ingress end-of-life and support dates

> [HAProxy Ingress](https://haproxy-ingress.github.io) is a Kubernetes ingress controller that
> uses HAProxy as the load balancer to route external traffic to internal services, either
> through an embedded HAProxy or an external HAProxy instance.

Supported versions are documented on [the project's README](https://github.com/n42-gateway/n42-gateway/blob/master/README.md#use-n42-gateway).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | embeddedHAProxy | supportedKubernetesVersion | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.16 | 2026-03-23 | No | 0.16.4 | 2026-11-25 | 2.8 | 1.21+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.16.4> |
| 0.15 | 2025-10-15 | No | 0.15.7 | 2026-11-25 | 2.6 | 1.21+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.15.7> |
| 0.14 | 2022-12-26 | No | 0.14.15 | 2026-11-25 | 2.4 | 1.19+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.14.15> |
| 0.13 | 2021-08-13 | No | 0.13.22 | 2026-11-25 | 2.4 | 1.19+ | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.13.22> |
| 0.12 | 2021-02-27 | 2025-10-15 | 0.12.22 | 2025-07-29 | 2.2 | 1.18\` - \`1.21 | <https://github.com/n42-gateway/n42-gateway/releases/tag/v0.12.22> |

Changelog link template: `https://github.com/n42-gateway/n42-gateway/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-04-06
- **category**: server-app
- **tags**: kubernetes
- **permalink**: /haproxy-ingress
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:github/jcmoraisjr/haproxy-ingress`

### Auto

- **methods**:
  - **git**: <https://github.com/jcmoraisjr/haproxy-ingress.git>; **regex**: `^v(?P<major>\d+)\.(?P<minor>\d+)\.(?P<patch>\d+)$`

### Custom fields

- **name**: embeddedHAProxy; **display**: after-release-column; **label**: Embedded HAProxy; **description**: Version of the embedded HAProxy; **link**: <https://github.com/n42-gateway/n42-gateway/blob/master/README.md#use-n42-gateway>
- **name**: supportedKubernetesVersion; **display**: after-release-column; **label**: Kubernetes Compatibility; **description**: Supported Kubernetes Versions; **link**: <https://github.com/n42-gateway/n42-gateway/blob/master/README.md#use-n42-gateway>
