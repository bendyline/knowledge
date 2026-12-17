---
id: "eol-gitlab-runner"
title: "GitLab Runner end-of-life and support dates"
aliases:
  - "GitLab Runner"
  - "gitlab-runner"
eol:
  product: "gitlab-runner"
  category: "server-app"
---

# GitLab Runner end-of-life and support dates

> [GitLab Runner](https://docs.gitlab.com/runner/) is the open-source agent that runs CI/CD jobs
> defined in a GitLab project's `.gitlab-ci.yml` file. It can run jobs locally, in Docker
> containers, on Kubernetes, or via SSH on remote servers.

GitLab Runner uses the same versioning scheme as GitLab (`major.minor.patch`), with a new minor
version released on the 3rd Thursday of each month. For compatibility, it is recommended to use
a runner version no more than one major version behind the GitLab instance.

GitLab Runner follows GitLab's [maintenance policy](https://docs.gitlab.com/policy/maintenance/):
the current minor version and the two previous minor versions receive security and bug fixes
(three supported versions at any time).

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | Active support ends | Maintenance Support | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- | --- |
| 19.7 | 2026-12-17 | 2027-01-21 | 2027-03-18 | 19.7.0 | 2026-12-16 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.7.0> |
| 19.6 | 2026-11-19 | 2026-12-17 | 2027-02-18 | 19.6.3 | 2026-12-16 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.6.3> |
| 19.5 | 2026-10-15 | 2026-11-19 | 2027-01-21 | 19.5.6 | 2026-12-16 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.5.6> |
| 19.4 | 2026-09-17 | 2026-10-15 | 2026-12-17 | 19.4.6 | 2026-12-02 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.4.6> |
| 19.3 | 2026-08-20 | 2026-09-17 | 2026-11-19 | 19.3.7 | 2026-12-02 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.3.7> |
| 19.2 | 2026-07-16 | 2026-08-20 | 2026-10-15 | 19.2.7 | 2026-12-02 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.2.7> |
| 19.1 | 2026-06-18 | 2026-07-16 | 2026-09-17 | 19.1.5 | 2026-09-15 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.1.5> |
| 19.0 | 2026-05-21 | 2026-06-18 | 2026-08-20 | 19.0.3 | 2026-07-28 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v19.0.3> |
| 18.11 | 2026-04-16 | 2026-05-21 | 2026-07-16 | 18.11.4 | 2026-06-29 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.11.4> |
| 18.10 | 2026-03-19 | 2026-04-16 | 2026-06-18 | 18.10.1 | 2026-04-05 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.10.1> |
| 18.9 | 2026-02-19 | 2026-03-19 | 2026-05-21 | 18.9.0 | 2026-02-19 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.9.0> |
| 18.8 | 2026-01-15 | 2026-02-19 | 2026-04-16 | 18.8.0 | 2026-01-15 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.8.0> |
| 18.7 | 2025-12-18 | 2026-01-15 | 2026-03-19 | 18.7.2 | 2026-01-08 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.7.2> |
| 18.6 | 2025-11-20 | 2025-12-18 | 2026-02-19 | 18.6.6 | 2025-12-09 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.6.6> |
| 18.5 | 2025-10-16 | 2025-11-20 | 2026-01-15 | 18.5.0 | 2025-10-13 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.5.0> |
| 18.4 | 2025-09-18 | 2025-10-16 | 2025-12-18 | 18.4.0 | 2025-09-12 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.4.0> |
| 18.3 | 2025-08-21 | 2025-09-18 | 2025-11-20 | 18.3.1 | 2025-09-04 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.3.1> |
| 18.2 | 2025-07-16 | 2025-08-21 | 2025-10-16 | 18.2.2 | 2025-08-19 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.2.2> |
| 18.1 | 2025-06-18 | 2025-07-16 | 2025-09-18 | 18.1.3 | 2025-07-28 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.1.3> |
| 18.0 | 2025-05-14 | 2025-06-18 | 2025-08-21 | 18.0.5 | 2025-07-28 | <https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v18.0.5> |

Changelog link template: `https://gitlab.com/gitlab-org/gitlab-runner/-/releases/v__LATEST__`

## Product details

- **addedAt**: 2026-07-26
- **category**: server-app
- **tags**: gitlab
- **iconSlug**: gitlab
- **permalink**: /gitlab-runner
- **versionCommand**: gitlab-runner --version
- **releasePolicyLink**: <https://docs.gitlab.com/runner/#gitlab-runner-versions>
- **eoasColumn**: true
- **eolColumn**: Maintenance Support

### Identifiers

- **purl**: `pkg:docker/gitlab/gitlab-runner`
- **cpe**: `cpe:2.3:a:gitlab:runner`

### Auto

- **methods**:
  - gitlab_tags: gitlab-org/gitlab-runner; **regex**: `^v?(?P<major>[1-9]\d*)\.(?P<minor>\d+)\.(?P<patch>\d+)?$`
