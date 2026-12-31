---
id: "eol-git"
title: "Git end-of-life and support dates"
aliases:
  - "Git"
  - "git"
eol:
  product: "git"
  category: "app"
---

# Git end-of-life and support dates

> [Git](https://git-scm.com/) is a free and open source distributed version control system designed
> to handle everything from small to very large projects with speed and efficiency.

Git follows a time-based release cadence, shipping a new feature version (`2.x.0`) roughly every **10 to 12 weeks** (~quarterly).

### Support Policy

* **Active Support (EOAS):** Only the latest release cycle actively receives routine non-security bug fixes. Whenever a new minor version is released, the preceding version exits active support.
* **Security Support (EOL):** Git does not designate LTS (Long Term Support) branches. For security advisories and CVEs, patches are backported to all active and recent branches (typically spanning releases made over the previous ~12 months).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active Support | Security Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 2.98 | 2026-12-21 | No | No | 2.98.0 | 2026-12-21 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.98.0.adoc> |
| 2.56 | 2026-09-28 | 2026-12-21 | No | 2.56.1 | 2026-10-26 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.56.1.adoc> |
| 2.55 | 2026-06-29 | 2026-09-28 | No | 2.55.1 | 2026-11-03 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.55.1.adoc> |
| 2.54 | 2026-04-20 | 2026-06-29 | No | 2.54.1 | 2026-11-03 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.54.1.adoc> |
| 2.53 | 2026-02-02 | 2026-04-20 | No | 2.53.1 | 2026-11-03 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.53.1.adoc> |
| 2.52 | 2025-11-17 | 2026-02-02 | No | 2.52.1 | 2026-11-03 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.52.1.adoc> |
| 2.51 | 2025-08-18 | 2025-11-17 | No | 2.51.3 | 2026-11-03 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.51.3.adoc> |
| 2.50 | 2025-06-16 | 2025-08-18 | No | 2.50.2 | 2026-11-03 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.50.2.adoc> |
| 2.49 | 2025-03-14 | 2025-06-16 | 2026-11-10 | 2.49.1 | 2025-06-13 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.49.1.adoc> |
| 2.48 | 2025-01-10 | 2025-03-14 | 2026-11-10 | 2.48.2 | 2025-06-13 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.48.2.adoc> |
| 2.47 | 2024-10-07 | 2025-01-10 | 2025-10-15 | 2.47.3 | 2025-06-13 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.47.3.adoc> |
| 2.46 | 2024-07-29 | 2024-10-07 | 2025-07-08 | 2.46.4 | 2025-06-13 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.46.4.adoc> |
| 2.45 | 2024-04-29 | 2024-07-29 | 2025-07-08 | 2.45.4 | 2025-06-13 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.45.4.adoc> |
| 2.44 | 2024-02-23 | 2024-04-29 | 2025-01-14 | 2.44.4 | 2025-06-13 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.44.4.adoc> |
| 2.43 | 2023-11-20 | 2024-02-23 | 2025-01-14 | 2.43.7 | 2025-06-13 | <https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/2.43.7.adoc> |

Changelog link template: `https://raw.githubusercontent.com/git/git/refs/heads/master/Documentation/RelNotes/__LATEST__.adoc`

## Product details

- **addedAt**: 2026-10-28
- **category**: app
- **iconSlug**: git
- **permalink**: /git
- **versionCommand**: git --version
- **eoasColumn**: Active Support
- **eolColumn**: Security Support

### Identifiers

- **cpe**: `cpe:2.3:a:git-scm:git`
- **cpe**: `cpe:2.3:a:git:git`
- **purl**: `pkg:generic/git`
- **purl**: `pkg:github/git/git`

### Auto

- **methods**:
  - **git**: <https://github.com/git/git.git>
