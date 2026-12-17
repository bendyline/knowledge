---
id: "eol-bind-9"
title: "BIND 9 end-of-life and support dates"
aliases:
  - "BIND 9"
  - "bind-9"
eol:
  product: "bind-9"
  category: "server-app"
---

# BIND 9 end-of-life and support dates

> [BIND 9](https://www.isc.org/bind/) is an open source DNS server from
> [ISC](https://www.isc.org/), and the most widely deployed one on Unix-like systems. It can act
> as an authoritative name server, a recursive resolver, or both.

ISC ships two kinds of major version:

- **Even-numbered versions are Stable** (9.16, 9.18, 9.20) and are supported for a total of four
  years. A branch receives feature updates and bug fixes for roughly twelve months, then moves to
  Extended Support (ESV) where it gets critical fixes only, and finally security patches only.
- **Odd-numbered versions are Development** (9.19, 9.21), released off the main branch and
  maintained for 24 months. At the end of that period the stabilised development branch is
  re-labelled and re-released as the next Stable version. They are **not intended for production**:
  minor releases may break backward compatibility, and vulnerabilities are fixed as ordinary bugs,
  without separate patches or CVE advisories.

BIND 9.22 was expected in 2026 but ISC has
[delayed it to at least Q4 2026](https://kb.isc.org/docs/aa-00896), so 9.21 remains the current
development branch beyond the usual 24 months.

There is also a Supported Preview ("Subscription", `-S`) edition available to ISC support
customers, which is not tracked here.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Label | Released | LTS | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 9.21 | 9.21 (Development) | 2024-08-13 |  | No | 9.21.28 | 2026-11-06 | <https://bind9.readthedocs.io/en/v9.21.28/notes.html> |
| 9.20 | 9.20 (Stable) | 2024-07-08 | Yes | 2028-07-08 | 9.20.31 | 2026-11-06 | <https://bind9.readthedocs.io/en/v9.20.31/notes.html> |
| 9.18 | 9.18 (ESV) | 2022-01-24 | Yes | 2026-06-30 | 9.18.50 | 2026-06-08 | <https://bind9.readthedocs.io/en/v9.18.50/notes.html> |
| 9.16 |  | 2020-02-12 | Yes | 2024-03-31 | 9.16.50 | 2024-04-03 | <https://bind9.readthedocs.io/en/v9.16.50/notes.html> |

Changelog link template: `https://bind9.readthedocs.io/en/v__LATEST__/notes.html`

## Product details

- **addedAt**: 2026-09-14
- **category**: server-app
- **permalink**: /bind-9
- **releasePolicyLink**: <https://kb.isc.org/docs/aa-00896>

### Identifiers

- **repology**: bind
- **purl**: `pkg:docker/internetsystemsconsortium/bind9`

### Auto

- **methods**:
  - **git**: <https://gitlab.isc.org/isc-projects/bind9.git>
