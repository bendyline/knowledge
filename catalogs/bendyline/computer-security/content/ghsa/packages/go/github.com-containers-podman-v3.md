---
id: "ghsa-package-go-github.com-containers-podman-v3"
title: "github.com/containers/podman/v3"
aliases:
  - "Go/github.com/containers/podman/v3"
  - "github.com/containers/podman/v3 (Go)"
  - "pkg:golang/github.com/containers/podman/v3"
  - "podman"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/containers/podman/v3"
  advisories: 8
  high: 4
  moderate: 4
  latest: "2026-09-24"
---

# github.com/containers/podman/v3

Security advisories reviewed by GitHub for the Go package github.com/containers/podman/v3: 8 advisories (4 high, 4 moderate), most recently published 2026-09-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcontainers%2Fpodman%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4hq8-gpf5-8p68](https://github.com/advisories/GHSA-4hq8-gpf5-8p68) (CVE-2026-57231) | HIGH | Podman: Malformed Image can trick podman run into leaking host environment variables into the container | introduced 0, last_affected 3.4.7 |  | 2026-09-24 |
| [GHSA-q6r4-3wmg-fwcq](https://github.com/advisories/GHSA-q6r4-3wmg-fwcq) (CVE-2026-55686) | MODERATE | Podman: WORKDIR symlink traversal vulnerability | introduced 0, last_affected 3.4.7 |  | 2026-06-18 |
| [GHSA-fhqq-8f65-5xfc](https://github.com/advisories/GHSA-fhqq-8f65-5xfc) (CVE-2024-9407) | MODERATE | Improper Input Validation in Buildah and Podman | introduced 0, fixed 5.2.4 | 5.2.4 | 2024-10-01 |
| [GHSA-rpcc-p8xm-rc6p](https://github.com/advisories/GHSA-rpcc-p8xm-rc6p) (CVE-2024-3056) | HIGH | Podman vulnerable to memory-based denial of service | introduced 0, last_affected 5.2.0 |  | 2024-08-02 |
| [GHSA-4wjj-jwc9-2x96](https://github.com/advisories/GHSA-4wjj-jwc9-2x96) (CVE-2022-2989) | HIGH | Podman's incorrect handling of the supplementary groups may lead to data disclosure, modification | introduced 0, fixed 3.0.1 | 3.0.1 | 2022-09-14 |
| [GHSA-66vw-v2x9-hw75](https://github.com/advisories/GHSA-66vw-v2x9-hw75) (CVE-2022-1227) | HIGH | Podman publishes a malicious image to public registries | introduced 0, fixed 3.4 | 3.4 | 2022-04-30 |
| [GHSA-3cf2-x423-x582](https://github.com/advisories/GHSA-3cf2-x423-x582) (CVE-2021-4024) | MODERATE | Exposure of Sensitive Information to an Unauthorized Actor and Origin Validation Error in podman | introduced 0, fixed 3.4.3 | 3.4.3 | 2022-01-06 |
| [GHSA-grh6-q6m2-rh72](https://github.com/advisories/GHSA-grh6-q6m2-rh72) (CVE-2021-20199) | MODERATE | Podman Origin Validation Error | introduced 0, fixed 3.0.0 | 3.0.0 | 2021-05-18 |
