---
id: "ghsa-package-go-github.com-containers-podman-v4"
title: "github.com/containers/podman/v4"
aliases:
  - "Go/github.com/containers/podman/v4"
  - "github.com/containers/podman/v4 (Go)"
  - "pkg:golang/github.com/containers/podman/v4"
  - "podman"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/containers/podman/v4"
  advisories: 15
  critical: 1
  high: 6
  moderate: 7
  low: 1
  latest: "2026-10-15"
---

# github.com/containers/podman/v4

Security advisories reviewed by GitHub for the Go package github.com/containers/podman/v4: 15 advisories (1 critical, 6 high, 7 moderate, 1 low), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcontainers%2Fpodman%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2cvf-wqm6-wr9g](../../2026/10/GHSA-2cvf-wqm6-wr9g.md) (CVE-2026-94603) | CRITICAL | Podman: The \`podman run\` command can be instructed to disable almost all sandboxing by image annotation | introduced 4.4.0, fixed 5.8.8 | 5.8.8 | 2026-10-15 |
| [GHSA-4hq8-gpf5-8p68](https://github.com/advisories/GHSA-4hq8-gpf5-8p68) (CVE-2026-57231) | HIGH | Podman: Malformed Image can trick podman run into leaking host environment variables into the container | introduced 0, last_affected 4.9.5 |  | 2026-09-24 |
| [GHSA-q6r4-3wmg-fwcq](https://github.com/advisories/GHSA-q6r4-3wmg-fwcq) (CVE-2026-55686) | MODERATE | Podman: WORKDIR symlink traversal vulnerability | introduced 0, last_affected 4.9.5 |  | 2026-06-18 |
| [GHSA-hc8w-h2mf-hp59](https://github.com/advisories/GHSA-hc8w-h2mf-hp59) (CVE-2026-33414) | MODERATE | PowerShell Command Injection in Podman HyperV Machine | introduced 4.8.0, last_affected 4.9.5 |  | 2026-04-14 |
| [GHSA-wp3j-xq48-xpjw](https://github.com/advisories/GHSA-wp3j-xq48-xpjw) (CVE-2025-9566) | HIGH | podman kube play symlink traversal vulnerability | introduced 0, last_affected 4.9.5 |  | 2025-09-04 |
| [GHSA-65gg-3w2w-hr4h](https://github.com/advisories/GHSA-65gg-3w2w-hr4h) (CVE-2025-6032) | HIGH | Podman Improper Certificate Validation; machine missing TLS verification | introduced 4.8.0, last_affected 4.9.5 |  | 2025-06-25 |
| [GHSA-fhqq-8f65-5xfc](https://github.com/advisories/GHSA-fhqq-8f65-5xfc) (CVE-2024-9407) | MODERATE | Improper Input Validation in Buildah and Podman | introduced 0, fixed 5.2.4 | 5.2.4 | 2024-10-01 |
| [GHSA-rpcc-p8xm-rc6p](https://github.com/advisories/GHSA-rpcc-p8xm-rc6p) (CVE-2024-3056) | HIGH | Podman vulnerable to memory-based denial of service | introduced 0, last_affected 5.2.0 |  | 2024-08-02 |
| [GHSA-874v-pj72-92f3](https://github.com/advisories/GHSA-874v-pj72-92f3) (CVE-2024-1753) | MODERATE | Podman affected by CVE-2024-1753 container escape at build time | introduced 0, fixed 4.9.4 | 4.9.4 | 2024-03-28 |
| [GHSA-qwqv-rqgf-8qh8](https://github.com/advisories/GHSA-qwqv-rqgf-8qh8) (CVE-2023-0778) | MODERATE | Podman Time-of-check Time-of-use (TOCTOU) Race Condition | introduced 0, fixed 4.4.2 | 4.4.2 | 2023-03-27 |
| [GHSA-4crw-w8pw-2hmf](https://github.com/advisories/GHSA-4crw-w8pw-2hmf) (CVE-2022-4122) | MODERATE | Buildah (as part of Podman) vulnerable to Link Following | introduced 0, fixed 4.5.0 | 4.5.0 | 2022-12-08 |
| [GHSA-rprg-4v7q-87v7](https://github.com/advisories/GHSA-rprg-4v7q-87v7) (CVE-2022-4123) | LOW | Buildah (as part of Podman) vulnerable to Path Traversal | introduced 4.1.0-rc1, last_affected 4.4.1 |  | 2022-12-08 |
| [GHSA-4wjj-jwc9-2x96](https://github.com/advisories/GHSA-4wjj-jwc9-2x96) (CVE-2022-2989) | HIGH | Podman's incorrect handling of the supplementary groups may lead to data disclosure, modification | introduced 0, fixed 4.2.0 | 4.2.0 | 2022-09-14 |
| [GHSA-r34v-gqmw-qvgj](https://github.com/advisories/GHSA-r34v-gqmw-qvgj) (CVE-2019-18466) | MODERATE | Podman Symlink Vulnerability | introduced 0, fixed 1.6.0 | 1.6.0 | 2022-05-24 |
| [GHSA-qvf8-p83w-v58j](https://github.com/advisories/GHSA-qvf8-p83w-v58j) (CVE-2022-27649) | HIGH | Podman's default inheritable capabilities for linux container not empty | introduced 0, fixed 4.0.3 | 4.0.3 | 2022-04-01 |
