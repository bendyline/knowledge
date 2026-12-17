---
id: "ghsa-package-go-github.com-moby-moby"
title: "github.com/moby/moby"
aliases:
  - "Go/github.com/moby/moby"
  - "github.com/moby/moby (Go)"
  - "pkg:golang/github.com/moby/moby"
  - "moby"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/moby/moby"
  advisories: 21
  moderate: 16
  high: 5
  latest: "2026-12-03"
---

# github.com/moby/moby

Security advisories reviewed by GitHub for the Go package github.com/moby/moby: 21 advisories (5 high, 16 moderate), most recently published 2026-12-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fmoby%2Fmoby>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6m9p-4h64-m6vh](https://github.com/advisories/GHSA-6m9p-4h64-m6vh) (CVE-2026-92542) | MODERATE | Moby allows unprivileged local users to inject frames into encrypted Swarm overlay networks | introduced 0, fixed 25.0.19-0.20260930191804-250d0dd1b699 | 25.0.19-0.20260930191804-250d0dd1b699 | 2026-12-03 |
| [GHSA-6m9p-4h64-m6vh](https://github.com/advisories/GHSA-6m9p-4h64-m6vh) (CVE-2026-92542) | MODERATE | Moby allows unprivileged local users to inject frames into encrypted Swarm overlay networks | introduced 26.0.0-rc1, last_affected 28.5.2 |  | 2026-12-03 |
| [GHSA-rg2x-37c3-w2rh](https://github.com/advisories/GHSA-rg2x-37c3-w2rh) (CVE-2026-42306) | HIGH | Docker: Race condition in docker cp allows bind mount redirection to host path | introduced 0, last_affected 28.5.2 |  | 2026-05-18 |
| [GHSA-vp62-88p7-qqf5](https://github.com/advisories/GHSA-vp62-88p7-qqf5) (CVE-2026-41568) | MODERATE | Docker: Race condition in docker cp allows creation of arbitrary empty files on the host via symlink swap | introduced 0, last_affected 28.5.2 |  | 2026-05-18 |
| [GHSA-x86f-5xw2-fm2r](https://github.com/advisories/GHSA-x86f-5xw2-fm2r) (CVE-2026-41567) | HIGH | Docker: \`PUT /containers/\{id\}/archive\` executes container binary on the host | introduced 0, last_affected 28.5.2 |  | 2026-05-18 |
| [GHSA-x744-4wpc-v9h2](https://github.com/advisories/GHSA-x744-4wpc-v9h2) (CVE-2026-34040) | HIGH | Moby has AuthZ plugin bypass when provided oversized request bodies | introduced 0, fixed 29.3.1 | 29.3.1 | 2026-03-27 |
| [GHSA-pxq6-2prw-chj9](https://github.com/advisories/GHSA-pxq6-2prw-chj9) (CVE-2026-33997) | MODERATE | Moby has an Off-by-one error in its plugin privilege validation | introduced 0 |  | 2026-03-27 |
| [GHSA-2mj3-vfvx-fc43](https://github.com/advisories/GHSA-2mj3-vfvx-fc43) (CVE-2024-36621) | HIGH | Moby Race Condition vulnerability | introduced 0, fixed 26.0.0 | 26.0.0 | 2024-11-29 |
| [GHSA-gh5c-3h97-2f3q](https://github.com/advisories/GHSA-gh5c-3h97-2f3q) (CVE-2024-36623) | HIGH | Moby Race Condition vulnerability | introduced 0, fixed 25.0.4 | 25.0.4 | 2024-11-29 |
| [GHSA-q59j-vv4j-v33c](https://github.com/advisories/GHSA-q59j-vv4j-v33c) (CVE-2024-36620) | MODERATE | NULL Pointer Dereference on moby image history | introduced 25.0.0, fixed 26.1.0 | 26.1.0 | 2024-11-29 |
| [GHSA-xmmx-7jpf-fx42](https://github.com/advisories/GHSA-xmmx-7jpf-fx42) | MODERATE | Moby (Docker Engine) is vulnerable to Ambiguous OCI manifest parsing | introduced 0, fixed 20.10.11 | 20.10.11 | 2024-06-10 |
| [GHSA-2mm7-x5h6-5pvq](https://github.com/advisories/GHSA-2mm7-x5h6-5pvq) (CVE-2022-24769) | MODERATE | Moby (Docker Engine) started with non-empty inheritable Linux process capabilities | introduced 0, fixed 20.10.14 | 20.10.14 | 2024-04-22 |
| [GHSA-xw73-rw38-6vjc](https://github.com/advisories/GHSA-xw73-rw38-6vjc) (CVE-2024-24557) | MODERATE | Classic builder cache poisoning | introduced 0, fixed 24.0.9 | 24.0.9 | 2024-02-01 |
| [GHSA-xw73-rw38-6vjc](https://github.com/advisories/GHSA-xw73-rw38-6vjc) (CVE-2024-24557) | MODERATE | Classic builder cache poisoning | introduced 25.0.0, fixed 25.0.2 | 25.0.2 | 2024-02-01 |
| [GHSA-3fwx-pjgw-3558](https://github.com/advisories/GHSA-3fwx-pjgw-3558) (CVE-2021-41091) | MODERATE | Moby (Docker Engine) Insufficiently restricted permissions on data directory | introduced 0, fixed 20.10.9 | 20.10.9 | 2024-01-31 |
| [GHSA-6fj5-m822-rqx8](https://github.com/advisories/GHSA-6fj5-m822-rqx8) (CVE-2021-21285) | MODERATE | moby docker daemon crash during image pull of malicious image | introduced 0, fixed 19.3.15 | 19.3.15 | 2024-01-31 |
| [GHSA-6fj5-m822-rqx8](https://github.com/advisories/GHSA-6fj5-m822-rqx8) (CVE-2021-21285) | MODERATE | moby docker daemon crash during image pull of malicious image | introduced 20.10.0-beta1, fixed 20.10.3 | 20.10.3 | 2024-01-31 |
| [GHSA-7452-xqpj-6rpc](https://github.com/advisories/GHSA-7452-xqpj-6rpc) (CVE-2021-21284) | MODERATE | moby Access to remapped root allows privilege escalation to real root | introduced 0, fixed 19.3.15 | 19.3.15 | 2024-01-31 |
| [GHSA-7452-xqpj-6rpc](https://github.com/advisories/GHSA-7452-xqpj-6rpc) (CVE-2021-21284) | MODERATE | moby Access to remapped root allows privilege escalation to real root | introduced 20.10.0-beta1, fixed 20.10.3 | 20.10.3 | 2024-01-31 |
| [GHSA-6hwg-w5jg-9c6x](https://github.com/advisories/GHSA-6hwg-w5jg-9c6x) (CVE-2020-27534) | MODERATE | Path Traversal in Moby builder | introduced 0, fixed 19.03.9 | 19.03.9 | 2024-01-31 |
| [GHSA-vfjc-2qcw-j95j](https://github.com/advisories/GHSA-vfjc-2qcw-j95j) (CVE-2017-16539) | MODERATE | Docker Moby /proc/scsi Path Exposure Allows Host Data Loss (SCSI MICDROP) | introduced 0, fixed 17.12.0-ce | 17.12.0-ce | 2022-05-17 |
