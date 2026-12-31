---
id: "ghsa-package-go-github.com-containers-podman-v5"
title: "github.com/containers/podman/v5"
aliases:
  - "Go/github.com/containers/podman/v5"
  - "github.com/containers/podman/v5 (Go)"
  - "pkg:golang/github.com/containers/podman/v5"
  - "podman"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/containers/podman/v5"
  advisories: 11
  critical: 1
  high: 5
  moderate: 5
  latest: "2026-10-15"
---

# github.com/containers/podman/v5

Security advisories reviewed by GitHub for the Go package github.com/containers/podman/v5: 11 advisories (1 critical, 5 high, 5 moderate), most recently published 2026-10-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcontainers%2Fpodman%2Fv5>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2cvf-wqm6-wr9g](../../2026/10/GHSA-2cvf-wqm6-wr9g.md) (CVE-2026-94603) | CRITICAL | Podman: The \`podman run\` command can be instructed to disable almost all sandboxing by image annotation | introduced 4.4.0, fixed 5.8.8 | 5.8.8 | 2026-10-15 |
| [GHSA-4hq8-gpf5-8p68](https://github.com/advisories/GHSA-4hq8-gpf5-8p68) (CVE-2026-57231) | HIGH | Podman: Malformed Image can trick podman run into leaking host environment variables into the container | introduced 0, fixed 5.8.4 | 5.8.4 | 2026-09-24 |
| [GHSA-fx76-2j3w-2mx6](https://github.com/advisories/GHSA-fx76-2j3w-2mx6) (CVE-2026-19730) | MODERATE | podman quadlet install --replace does not fully replace the old file | introduced 5.7.0, fixed 5.8.6 | 5.8.6 | 2026-09-24 |
| [GHSA-q6r4-3wmg-fwcq](https://github.com/advisories/GHSA-q6r4-3wmg-fwcq) (CVE-2026-55686) | MODERATE | Podman: WORKDIR symlink traversal vulnerability | introduced 0, fixed 5.7.1 | 5.7.1 | 2026-06-18 |
| [GHSA-hc8w-h2mf-hp59](https://github.com/advisories/GHSA-hc8w-h2mf-hp59) (CVE-2026-33414) | MODERATE | PowerShell Command Injection in Podman HyperV Machine | introduced 0, fixed 5.8.2 | 5.8.2 | 2026-04-14 |
| [GHSA-m68q-4hqr-mc6f](https://github.com/advisories/GHSA-m68q-4hqr-mc6f) (CVE-2025-4953) | HIGH | Podman Creates Temporary File with Insecure Permissions | introduced 0, last_affected 5.5.0 |  | 2025-09-16 |
| [GHSA-wp3j-xq48-xpjw](https://github.com/advisories/GHSA-wp3j-xq48-xpjw) (CVE-2025-9566) | HIGH | podman kube play symlink traversal vulnerability | introduced 0, fixed 5.6.1 | 5.6.1 | 2025-09-04 |
| [GHSA-65gg-3w2w-hr4h](https://github.com/advisories/GHSA-65gg-3w2w-hr4h) (CVE-2025-6032) | HIGH | Podman Improper Certificate Validation; machine missing TLS verification | introduced 0, fixed 5.5.2 | 5.5.2 | 2025-06-25 |
| [GHSA-fhqq-8f65-5xfc](https://github.com/advisories/GHSA-fhqq-8f65-5xfc) (CVE-2024-9407) | MODERATE | Improper Input Validation in Buildah and Podman | introduced 0, fixed 5.2.4 | 5.2.4 | 2024-10-01 |
| [GHSA-rpcc-p8xm-rc6p](https://github.com/advisories/GHSA-rpcc-p8xm-rc6p) (CVE-2024-3056) | HIGH | Podman vulnerable to memory-based denial of service | introduced 0, last_affected 5.2.0 |  | 2024-08-02 |
| [GHSA-874v-pj72-92f3](https://github.com/advisories/GHSA-874v-pj72-92f3) (CVE-2024-1753) | MODERATE | Podman affected by CVE-2024-1753 container escape at build time | introduced 0, fixed 5.0.1 | 5.0.1 | 2024-03-28 |
