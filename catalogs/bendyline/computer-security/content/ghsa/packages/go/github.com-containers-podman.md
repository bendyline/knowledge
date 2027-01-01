---
id: "ghsa-package-go-github.com-containers-podman"
title: "github.com/containers/podman"
aliases:
  - "Go/github.com/containers/podman"
  - "github.com/containers/podman (Go)"
  - "pkg:golang/github.com/containers/podman"
  - "podman"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/containers/podman"
  advisories: 6
  high: 4
  moderate: 2
  latest: "2026-09-24"
---

# github.com/containers/podman

Security advisories reviewed by GitHub for the Go package github.com/containers/podman: 6 advisories (4 high, 2 moderate), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcontainers%2Fpodman>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4hq8-gpf5-8p68](https://github.com/advisories/GHSA-4hq8-gpf5-8p68) (CVE-2026-57231) | HIGH | Podman: Malformed Image can trick podman run into leaking host environment variables into the container | introduced 1.8.1 |  | 2026-09-24 |
| [GHSA-fhqq-8f65-5xfc](https://github.com/advisories/GHSA-fhqq-8f65-5xfc) (CVE-2024-9407) | MODERATE | Improper Input Validation in Buildah and Podman | introduced 0, fixed 5.2.4 | 5.2.4 | 2024-10-01 |
| [GHSA-rpcc-p8xm-rc6p](https://github.com/advisories/GHSA-rpcc-p8xm-rc6p) (CVE-2024-3056) | HIGH | Podman vulnerable to memory-based denial of service | introduced 0, last_affected 5.2.0 |  | 2024-08-02 |
| [GHSA-vmhj-p9hw-vgrf](https://github.com/advisories/GHSA-vmhj-p9hw-vgrf) (CVE-2020-1726) | MODERATE | Podman has Files or Directories Accessible to External Parties | introduced 1.6.0, fixed 2.0.6 | 2.0.6 | 2022-05-24 |
| [GHSA-rh5f-2w6r-q7vj](https://github.com/advisories/GHSA-rh5f-2w6r-q7vj) (CVE-2019-10152) | HIGH | Podman Path Traversal Vulnerability leads to arbitrary file read/write | introduced 0, fixed 1.4.0 | 1.4.0 | 2022-05-24 |
| [GHSA-wp7w-vx86-vj9h](https://github.com/advisories/GHSA-wp7w-vx86-vj9h) (CVE-2018-10856) | HIGH | Podman Elevated Container Privileges | introduced 0, fixed 0.6.1 | 0.6.1 | 2022-05-13 |
