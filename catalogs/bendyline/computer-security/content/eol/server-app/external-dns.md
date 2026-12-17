---
id: "eol-external-dns"
title: "ExternalDNS end-of-life and support dates"
aliases:
  - "ExternalDNS"
  - "external-dns"
eol:
  product: "external-dns"
  category: "server-app"
---

# ExternalDNS end-of-life and support dates

> [ExternalDNS](https://kubernetes-sigs.github.io/external-dns) synchronizes exposed Kubernetes Services and Ingresses with DNS providers.

ExternalDNS does not follow a fixed release schedule, releases happen whenever the maintainers decide it makes sense.
Given the project has not reached `1.0` yet, minor releases may breaking changes.

There is no published end-of-life or long-term-support policy, older minor versions simply stop receiving fixes once newer ones are released.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 0 | 2026-09-18 | No | 0.24.0 | 2026-10-23 | <https://github.com/kubernetes-sigs/external-dns/releases/tag/v0.24.0> |

Changelog link template: `https://github.com/kubernetes-sigs/external-dns/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2026-10-04
- **category**: server-app
- **tags**: cncf kubernetes
- **iconSlug**: kubernetes
- **permalink**: /external-dns
- **releasePolicyLink**: <https://github.com/kubernetes-sigs/external-dns/blob/master/docs/release.md>
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:github/kubernetes-sigs/external-dns`

### Auto

- **methods**:
  - **git**: <https://github.com/kubernetes-sigs/external-dns.git>; **regex**: `^v?(?P<major>0)\.(?P<minor>\d+)\.(?P<patch>\d+)$`
