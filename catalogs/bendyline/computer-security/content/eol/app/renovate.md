---
id: "eol-renovate"
title: "Renovate CLI end-of-life and support dates"
aliases:
  - "Renovate CLI"
  - "renovate"
eol:
  product: "renovate"
  category: "app"
---

# Renovate CLI end-of-life and support dates

> [Renovate (also known as the Renovate CLI)](https://docs.renovatebot.com) is an Open Source dependency update tool.
> It is multi-platform, multi-language, and supports multiple Git forges
> (GitHub, GitLab, Gitea, Forgejo, Gerrit and more).
> Renovate was created by [Mend](https://www.mend.io) is an Open Source project maintained by [a mix of Mend employees and independent maintainers](https://docs.renovatebot.com/about-us/), and contributed to by the wider community.

Only the latest major version is supported.

There have been cases where the Renovate maintainers will backport (security) fixes to previous major versions, but these are at the discretion of the maintainers, and are primarily to support Mend customers.

## Commercial offerings

The Renovate CLI is also packaged into a [few offerings from Mend](https://www.mend.io/renovate/):

- Mend's developer platform, a Cloud offering which includes Renovate as a Software-as-a-Service, with a "Community" free tier, and an "Enterprise" plan
- Mend Renovate Self-Hosted, a self-hosted offering which has a "Community" offering, and an "Enterprise" offering

This page does not cover the end-of-life status of these products, only the Renovate CLI.

## Additional support

Enterprise customers of Mend products have the ability to influence the roadmap for the development of features, and receive priority support for bugs, including for previous major versions of Renovate.

One of the Renovate maintainers, [Sebastian Poxhofer (`@secustor`)](https://github.com/secustor), is available for paid consulting on Renovate, including bug fixes and feature development.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 45 | 2026-11-26 | No | 45.60.6 | 2026-12-31 | <https://github.com/renovatebot/renovate/releases/tag/45.60.6> |
| 44 | 2026-07-29 | 2026-11-26 | 44.264.1 | 2026-11-26 | <https://github.com/renovatebot/renovate/releases/tag/44.264.1> |
| 43 | 2026-01-29 | 2026-07-29 | 43.288.0 | 2026-07-29 | <https://github.com/renovatebot/renovate/releases/tag/43.288.0> |
| 42 | 2025-08-14 | 2026-01-29 | 42.99.0 | 2026-02-12 | <https://github.com/renovatebot/renovate/releases/tag/42.99.0> |
| 41 | 2025-04-30 | 2025-08-14 | 41.173.1 | 2025-11-06 | <https://github.com/renovatebot/renovate/releases/tag/41.173.1> |
| 40 | 2025-02-22 | 2025-08-14 | 40.62.1 | 2025-06-19 | <https://github.com/renovatebot/renovate/releases/tag/40.62.1> |

Changelog link template: `https://github.com/renovatebot/renovate/releases/tag/__LATEST__`

## Product details

- **category**: app
- **tags**: package-manager
- **iconSlug**: renovate
- **permalink**: /renovate
- **versionCommand**: renovate --version
- **releasePolicyLink**: <https://docs.renovatebot.com/faq/#which-renovate-versions-are-officially-supported>
- **addedAt**: 2026-03-09
- **eolColumn**: Support

### Identifiers

- **purl**: `pkg:npm/renovate`
- **purl**: `pkg:docker/renovate/renovate`
- **purl**: `pkg:oci/renovate?repository_url=ghcr.io/renovatebot`
- **purl**: `pkg:brew/renovate`
- **purl**: `pkg:github/renovatebot/renovate`
- **repology**: renovate

### Auto

- **methods**:
  - **git**: <https://github.com/renovatebot/renovate.git>
