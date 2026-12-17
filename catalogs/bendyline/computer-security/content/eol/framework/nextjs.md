---
id: "eol-nextjs"
title: "Next.js end-of-life and support dates"
aliases:
  - "Next.js"
  - "nextjs"
  - "next-js"
  - "nextdotjs"
eol:
  product: "nextjs"
  category: "framework"
---

# Next.js end-of-life and support dates

> [Next.js](https://nextjs.org/) is an open-source React framework developed by Vercel. It offers
> server-side rendering, static site generation, and client-side rendering capabilities, enabling
> developers to build performant and scalable web applications. It is designed to be
> developer-friendly, with a focus on fast refresh and an optimized production build.

Releases are supported for 2 years: 
- One year as "Active LTS", where they get new features alongside bug and security updates.
- One more year as "Maintenance LTS", where they only receive critical bug fixes and essential security updates.
  Updates land as semver-minor releases, even if they are breaking changes.

{: .note }
> To give teams more time to upgrade, Maintenance LTS for Next.js 15 was extended from 
> from Oct 2026 to January 31, 2027.

In rare circumstances, depending on the severity of the underlying bug, fixes may be backported
beyond the supported releases.

Next.js has [two release channels](https://github.com/vercel/next.js/blob/canary/contributing/repository/release-channels-publishing.md):
stable and canary. Only stable releases are suitable for production.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | LTS | Active LTS | Maintenance LTS | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 16 | 2025-10-22 | Yes | 2026-10-22 | 2027-10-22 | 16.5.1 | 2026-12-07 | <https://github.com/vercel/next.js/releases/tag/v16.5.1> |
| 15 | 2024-10-21 | Yes | 2025-10-22 | 2027-01-31 | 15.5.29 | 2026-11-03 | <https://github.com/vercel/next.js/releases/tag/v15.5.29> |
| 14 | 2023-10-26 | Yes | 2024-10-26 | 2025-10-26 | 14.2.35 | 2025-12-11 | <https://github.com/vercel/next.js/releases/tag/v14.2.35> |
| 13 | 2022-10-25 |  | 2023-10-25 | 2024-12-21 | 13.5.11 | 2025-03-27 | <https://github.com/vercel/next.js/releases/tag/v13.5.11> |
| 12 | 2021-10-26 |  | 2022-10-26 | 2022-11-21 | 12.3.7 | 2025-03-28 | <https://github.com/vercel/next.js/releases/tag/v12.3.7> |
| 11 | 2021-06-15 |  | 2022-01-27 | 2022-01-27 | 11.1.4 | 2022-01-27 | <https://github.com/vercel/next.js/releases/tag/v11.1.4> |
| 10 | 2020-10-27 |  | 2021-06-15 | 2021-06-15 | 10.2.3 | 2021-05-24 | <https://github.com/vercel/next.js/releases/tag/v10.2.3> |
| 9 | 2019-07-08 |  | 2020-10-27 | 2020-10-27 | 9.5.5 | 2020-10-10 | <https://github.com/vercel/next.js/releases/tag/v9.5.5> |

Changelog link template: `https://github.com/vercel/next.js/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-08-27
- **category**: framework
- **tags**: javascript-runtime
- **iconSlug**: nextdotjs
- **permalink**: /nextjs
- **versionCommand**: npx next --version
- **releasePolicyLink**: <https://nextjs.org/support-policy>
- **eoasColumn**: Active LTS
- **eolColumn**: Maintenance LTS

### Alternate urls

- /next-js
- /nextdotjs

### Identifiers

- **purl**: `pkg:npm/next`
- **purl**: `pkg:github/vercel/next.js`

### Auto

- **methods**:
  - **npm**: next
