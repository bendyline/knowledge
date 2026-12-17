---
id: "eol-etcd"
title: "etcd end-of-life and support dates"
aliases:
  - "etcd"
eol:
  product: "etcd"
  category: "database"
---

# etcd end-of-life and support dates

> [etcd](https://etcd.io) is an open-source, strongly consistent and distributed
> key-value store that provides a reliable way to store data that needs to be
> accessed by a distributed system or cluster of machines. It is used as the
> backing store by [Kubernetes](/kubernetes).

etcd follows [SemVer](https://semver.org/). Backwards-compatible bugs are
fixed for the latest two stable releases. A patch release to each supported
release branch, incorporating any bug fixes, happens every two weeks.

## Release cycles

Dates are when each phase ends. "Yes" means the phase has ended without a published date; "No" means no end is announced.

| Release cycle | Released | End of life | Latest version | Latest release date | Changelog |
| --- | --- | --- | --- | --- | --- |
| 3.7 | 2026-07-08 | No | 3.7.4 | 2026-11-18 | <https://github.com/etcd-io/etcd/releases/tag/v3.7.4> |
| 3.6 | 2025-05-15 | No | 3.6.17 | 2026-11-18 | <https://github.com/etcd-io/etcd/releases/tag/v3.6.17> |
| 3.5 | 2021-06-15 | 2027-07-08 | 3.5.36 | 2026-11-18 | <https://github.com/etcd-io/etcd/releases/tag/v3.5.36> |
| 3.4 | 2019-08-30 | 2026-06-01 | 3.4.45 | 2026-06-01 | <https://github.com/etcd-io/etcd/releases/tag/v3.4.45> |
| 3.3 | 2018-02-01 | 2021-10-15 | 3.3.27 | 2021-10-15 | <https://github.com/etcd-io/etcd/releases/tag/v3.3.27> |
| 3.2 | 2017-06-09 | 2021-03-28 | 3.2.32 | 2021-03-28 | <https://github.com/etcd-io/etcd/releases/tag/v3.2.32> |
| 3.1 | 2017-01-20 | 2018-10-10 | 3.1.20 | 2018-10-10 | <https://github.com/etcd-io/etcd/releases/tag/v3.1.20> |
| 3.0 | 2016-06-30 | 2017-01-20 | 3.0.17 | 2017-01-20 | <https://github.com/etcd-io/etcd/releases/tag/v3.0.17> |

Changelog link template: `https://github.com/etcd-io/etcd/releases/tag/v__LATEST__`

## Product details

- **addedAt**: 2023-07-18
- **category**: database
- **tags**: cncf linux-foundation
- **iconSlug**: etcd
- **permalink**: /etcd
- **versionCommand**: etcdctl version
- **releasePolicyLink**: <https://github.com/etcd-io/etcd/blob/main/Documentation/contributor-guide/branch_management.md#stable-branches>

### Identifiers

- **repology**: etcd
- **purl**: `pkg:docker/bitnami/etcd`
- **purl**: `pkg:oci/etcd?repository_url=quay.io/repository/coreos`
- **purl**: `pkg:oci/etcd?repository_url=gcr.io/etcd-development`
- **purl**: `pkg:github/etcd-io/etcd`
- **purl**: `pkg:golang/github.com/etcd-io/etcd`

### Auto

- **methods**:
  - **git**: <https://github.com/etcd-io/etcd.git>
