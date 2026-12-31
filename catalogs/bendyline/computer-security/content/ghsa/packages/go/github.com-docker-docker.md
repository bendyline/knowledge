---
id: "ghsa-package-go-github.com-docker-docker"
title: "github.com/docker/docker"
aliases:
  - "Go/github.com/docker/docker"
  - "github.com/docker/docker (Go)"
  - "pkg:golang/github.com/docker/docker"
  - "docker"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/docker/docker"
  advisories: 50
  high: 12
  moderate: 29
  low: 4
  critical: 5
  latest: "2026-12-21"
---

# github.com/docker/docker

Security advisories reviewed by GitHub for the Go package github.com/docker/docker: 50 advisories (5 critical, 12 high, 29 moderate, 4 low), most recently published 2026-12-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fdocker%2Fdocker>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7cfq-22r6-qp73](../../2026/12/GHSA-7cfq-22r6-qp73.md) (CVE-2026-92543) | HIGH | Docker Engine insecure-registry fallback via malicious DNS responses | introduced 0, last_affected 28.5.2 |  | 2026-12-21 |
| [GHSA-6m9p-4h64-m6vh](https://github.com/advisories/GHSA-6m9p-4h64-m6vh) (CVE-2026-92542) | MODERATE | Moby allows unprivileged local users to inject frames into encrypted Swarm overlay networks | introduced 0, fixed 25.0.19-0.20260930191804-250d0dd1b699 | 25.0.19-0.20260930191804-250d0dd1b699 | 2026-12-03 |
| [GHSA-6m9p-4h64-m6vh](https://github.com/advisories/GHSA-6m9p-4h64-m6vh) (CVE-2026-92542) | MODERATE | Moby allows unprivileged local users to inject frames into encrypted Swarm overlay networks | introduced 26.0.0-rc1, last_affected 28.5.2 |  | 2026-12-03 |
| [GHSA-rg2x-37c3-w2rh](https://github.com/advisories/GHSA-rg2x-37c3-w2rh) (CVE-2026-42306) | HIGH | Docker: Race condition in docker cp allows bind mount redirection to host path | introduced 0, last_affected 28.5.2 |  | 2026-05-18 |
| [GHSA-vp62-88p7-qqf5](https://github.com/advisories/GHSA-vp62-88p7-qqf5) (CVE-2026-41568) | MODERATE | Docker: Race condition in docker cp allows creation of arbitrary empty files on the host via symlink swap | introduced 0, last_affected 28.5.2 |  | 2026-05-18 |
| [GHSA-x86f-5xw2-fm2r](https://github.com/advisories/GHSA-x86f-5xw2-fm2r) (CVE-2026-41567) | HIGH | Docker: \`PUT /containers/\{id\}/archive\` executes container binary on the host | introduced 0, last_affected 28.5.2 |  | 2026-05-18 |
| [GHSA-pxq6-2prw-chj9](https://github.com/advisories/GHSA-pxq6-2prw-chj9) (CVE-2026-33997) | MODERATE | Moby has an Off-by-one error in its plugin privilege validation | introduced 0 |  | 2026-03-27 |
| [GHSA-4vq8-7jfc-9cvp](https://github.com/advisories/GHSA-4vq8-7jfc-9cvp) (CVE-2025-54410) | LOW | Moby firewalld reload removes bridge network isolation | introduced 0, fixed 25.0.13 | 25.0.13 | 2025-07-29 |
| [GHSA-4vq8-7jfc-9cvp](https://github.com/advisories/GHSA-4vq8-7jfc-9cvp) (CVE-2025-54410) | LOW | Moby firewalld reload removes bridge network isolation | introduced 26.0.0-rc1, fixed 28.0.0 | 28.0.0 | 2025-07-29 |
| [GHSA-x4rx-4gw3-53p4](https://github.com/advisories/GHSA-x4rx-4gw3-53p4) (CVE-2025-54388) | MODERATE | Moby firewalld reload makes published container ports accessible from remote hosts | introduced 28.2.0, fixed 28.3.3 | 28.3.3 | 2025-07-29 |
| [GHSA-v23v-6jw2-98fq](https://github.com/advisories/GHSA-v23v-6jw2-98fq) (CVE-2024-41110) | CRITICAL | Authz zero length regression | introduced 19.03.0, fixed 23.0.15 | 23.0.15 | 2024-07-30 |
| [GHSA-v23v-6jw2-98fq](https://github.com/advisories/GHSA-v23v-6jw2-98fq) (CVE-2024-41110) | CRITICAL | Authz zero length regression | introduced 26.0.0, fixed 26.1.5 | 26.1.5 | 2024-07-30 |
| [GHSA-v23v-6jw2-98fq](https://github.com/advisories/GHSA-v23v-6jw2-98fq) (CVE-2024-41110) | CRITICAL | Authz zero length regression | introduced 27.0.0, fixed 27.1.1 | 27.1.1 | 2024-07-30 |
| [GHSA-v23v-6jw2-98fq](https://github.com/advisories/GHSA-v23v-6jw2-98fq) (CVE-2024-41110) | CRITICAL | Authz zero length regression | introduced 24.0.0, fixed 25.0.6 | 25.0.6 | 2024-07-30 |
| [GHSA-xmmx-7jpf-fx42](https://github.com/advisories/GHSA-xmmx-7jpf-fx42) | MODERATE | Moby (Docker Engine) is vulnerable to Ambiguous OCI manifest parsing | introduced 0, fixed 20.10.11 | 20.10.11 | 2024-06-10 |
| [GHSA-v994-f8vw-g7j4](https://github.com/advisories/GHSA-v994-f8vw-g7j4) (CVE-2021-41089) | LOW | \`docker cp\` allows unexpected chmod of host files in Moby Docker Engine | introduced 0, fixed 20.10.9 | 20.10.9 | 2024-06-10 |
| [GHSA-2mm7-x5h6-5pvq](https://github.com/advisories/GHSA-2mm7-x5h6-5pvq) (CVE-2022-24769) | MODERATE | Moby (Docker Engine) started with non-empty inheritable Linux process capabilities | introduced 0, fixed 20.10.14 | 20.10.14 | 2024-04-22 |
| [GHSA-x84c-p2g9-rqv9](https://github.com/advisories/GHSA-x84c-p2g9-rqv9) (CVE-2024-32473) | MODERATE | IPv6 enabled on IPv4-only network interfaces | introduced 26.0.0, fixed 26.0.2 | 26.0.2 | 2024-04-18 |
| [GHSA-mq39-4gv4-mvpx](https://github.com/advisories/GHSA-mq39-4gv4-mvpx) (CVE-2024-29018) | MODERATE | Moby's external DNS requests from 'internal' networks could lead to data exfiltration | introduced 26.0.0-rc1, fixed 26.0.0-rc3 | 26.0.0-rc3 | 2024-03-20 |
| [GHSA-mq39-4gv4-mvpx](https://github.com/advisories/GHSA-mq39-4gv4-mvpx) (CVE-2024-29018) | MODERATE | Moby's external DNS requests from 'internal' networks could lead to data exfiltration | introduced 25.0.0, fixed 25.0.5 | 25.0.5 | 2024-03-20 |
| [GHSA-mq39-4gv4-mvpx](https://github.com/advisories/GHSA-mq39-4gv4-mvpx) (CVE-2024-29018) | MODERATE | Moby's external DNS requests from 'internal' networks could lead to data exfiltration | introduced 0, fixed 23.0.11 | 23.0.11 | 2024-03-20 |
| [GHSA-xw73-rw38-6vjc](https://github.com/advisories/GHSA-xw73-rw38-6vjc) (CVE-2024-24557) | MODERATE | Classic builder cache poisoning | introduced 0, fixed 24.0.9 | 24.0.9 | 2024-02-01 |
| [GHSA-xw73-rw38-6vjc](https://github.com/advisories/GHSA-xw73-rw38-6vjc) (CVE-2024-24557) | MODERATE | Classic builder cache poisoning | introduced 25.0.0, fixed 25.0.2 | 25.0.2 | 2024-02-01 |
| [GHSA-3fwx-pjgw-3558](https://github.com/advisories/GHSA-3fwx-pjgw-3558) (CVE-2021-41091) | MODERATE | Moby (Docker Engine) Insufficiently restricted permissions on data directory | introduced 0, fixed 20.10.9 | 20.10.9 | 2024-01-31 |
| [GHSA-qrqr-3x5j-2xw9](https://github.com/advisories/GHSA-qrqr-3x5j-2xw9) (CVE-2018-12608) | HIGH | Docker Authentication Bypass | introduced 0, fixed 17.06.0-ce | 17.06.0-ce | 2024-01-31 |
| [GHSA-6hwg-w5jg-9c6x](https://github.com/advisories/GHSA-6hwg-w5jg-9c6x) (CVE-2020-27534) | MODERATE | Path Traversal in Moby builder | introduced 0, fixed 19.03.9 | 19.03.9 | 2024-01-31 |
| [GHSA-jq35-85cj-fj4p](https://github.com/advisories/GHSA-jq35-85cj-fj4p) | MODERATE | /sys/devices/virtual/powercap accessible by default to containers | introduced 24.0.0, fixed 24.0.7 | 24.0.7 | 2023-10-30 |
| [GHSA-jq35-85cj-fj4p](https://github.com/advisories/GHSA-jq35-85cj-fj4p) | MODERATE | /sys/devices/virtual/powercap accessible by default to containers | introduced 21.0.0, fixed 23.0.8 | 23.0.8 | 2023-10-30 |
| [GHSA-jq35-85cj-fj4p](https://github.com/advisories/GHSA-jq35-85cj-fj4p) | MODERATE | /sys/devices/virtual/powercap accessible by default to containers | introduced 0, fixed 20.10.27 | 20.10.27 | 2023-10-30 |
| [GHSA-232p-vwff-86mp](https://github.com/advisories/GHSA-232p-vwff-86mp) (CVE-2023-28840) | HIGH | Docker Swarm encrypted overlay network may be unauthenticated | introduced 1.12.0, fixed 20.10.24 | 20.10.24 | 2023-04-04 |
| [GHSA-232p-vwff-86mp](https://github.com/advisories/GHSA-232p-vwff-86mp) (CVE-2023-28840) | HIGH | Docker Swarm encrypted overlay network may be unauthenticated | introduced 23.0.0, fixed 23.0.3 | 23.0.3 | 2023-04-04 |
| [GHSA-33pg-m6jh-5237](https://github.com/advisories/GHSA-33pg-m6jh-5237) (CVE-2023-28841) | MODERATE | Docker Swarm encrypted overlay network traffic may be unencrypted | introduced 1.12.0, fixed 20.10.24 | 20.10.24 | 2023-04-04 |
| [GHSA-33pg-m6jh-5237](https://github.com/advisories/GHSA-33pg-m6jh-5237) (CVE-2023-28841) | MODERATE | Docker Swarm encrypted overlay network traffic may be unencrypted | introduced 23.0.0, fixed 23.0.3 | 23.0.3 | 2023-04-04 |
| [GHSA-6wrf-mxfj-pf5p](https://github.com/advisories/GHSA-6wrf-mxfj-pf5p) (CVE-2023-28842) | MODERATE | Docker Swarm encrypted overlay network with a single endpoint is unauthenticated | introduced 1.12.0, fixed 20.10.24 | 20.10.24 | 2023-04-04 |
| [GHSA-6wrf-mxfj-pf5p](https://github.com/advisories/GHSA-6wrf-mxfj-pf5p) (CVE-2023-28842) | MODERATE | Docker Swarm encrypted overlay network with a single endpoint is unauthenticated | introduced 23.0.0, fixed 23.0.3 | 23.0.3 | 2023-04-04 |
| [GHSA-vp35-85q5-9f25](https://github.com/advisories/GHSA-vp35-85q5-9f25) | LOW | Container build can leak any path on the host into the container | introduced 0, fixed 20.10.20 | 20.10.20 | 2022-11-11 |
| [GHSA-rc4r-wh2q-q6c4](https://github.com/advisories/GHSA-rc4r-wh2q-q6c4) (CVE-2022-36109) | MODERATE | Docker supplementary group permissions not set up properly, allowing attackers to bypass primary group restrictions | introduced 0, fixed 20.10.18 | 20.10.18 | 2022-09-16 |
| [GHSA-v2cv-wwxq-qq97](https://github.com/advisories/GHSA-v2cv-wwxq-qq97) (CVE-2019-14271) | CRITICAL | Moby Docker cp broken with debian containers | introduced 19.03.0, fixed 19.03.1 | 19.03.1 | 2022-05-24 |
| [GHSA-j249-ghv5-7mxv](https://github.com/advisories/GHSA-j249-ghv5-7mxv) (CVE-2019-13509) | HIGH | Secret insertion into debug log in Docker | introduced 0, fixed 18.09.8 | 18.09.8 | 2022-05-24 |
| [GHSA-44gg-pmqr-4669](https://github.com/advisories/GHSA-44gg-pmqr-4669) (CVE-2014-6408) | MODERATE | Access Restriction Bypass in Docker | introduced 1.3.0, fixed 1.3.2 | 1.3.2 | 2022-02-15 |
| [GHSA-8fvr-5rqf-3wwh](https://github.com/advisories/GHSA-8fvr-5rqf-3wwh) (CVE-2015-3630) | HIGH | Information Exposure in Docker Engine | introduced 1.6.0, fixed 1.6.1 | 1.6.1 | 2022-02-15 |
| [GHSA-8w94-cf6g-c8mg](https://github.com/advisories/GHSA-8w94-cf6g-c8mg) (CVE-2014-5277) | MODERATE | Man-in-the-Middle (MitM) | introduced 0, fixed 1.3.1 | 1.3.1 | 2022-02-15 |
| [GHSA-997c-fj8j-rq5h](https://github.com/advisories/GHSA-997c-fj8j-rq5h) (CVE-2014-9357) | HIGH | Arbitrary Code Execution | introduced 0, fixed 1.3.3 | 1.3.3 | 2022-02-15 |
| [GHSA-g44j-7vp3-68cv](https://github.com/advisories/GHSA-g44j-7vp3-68cv) (CVE-2015-3629) | HIGH | Arbitrary File Write in Libcontainer | introduced 1.6.0, fixed 1.6.1 | 1.6.1 | 2022-02-15 |
| [GHSA-v4h8-794j-g8mm](https://github.com/advisories/GHSA-v4h8-794j-g8mm) (CVE-2015-3631) | MODERATE | Arbitrary File Override in Docker Engine | introduced 0, fixed 1.6.1 | 1.6.1 | 2022-02-15 |
| [GHSA-g7v2-2qxx-wjrw](https://github.com/advisories/GHSA-g7v2-2qxx-wjrw) (CVE-2015-3627) | MODERATE | Symlink Attack in Libcontainer and Docker Engine | introduced 0, fixed 1.6.1 | 1.6.1 | 2022-02-15 |
| [GHSA-qmmc-jppf-32wv](https://github.com/advisories/GHSA-qmmc-jppf-32wv) (CVE-2014-9358) | MODERATE | Directory Traversal in Docker | introduced 0, fixed 1.3.2 | 1.3.2 | 2022-02-15 |
| [GHSA-5qgp-p5jc-w2rm](https://github.com/advisories/GHSA-5qgp-p5jc-w2rm) (CVE-2014-6407) | HIGH | Arbitrary Code Execution in Docker | introduced 0, fixed 1.3.2 | 1.3.2 | 2022-02-15 |
| [GHSA-wxj3-qwv4-cvfm](https://github.com/advisories/GHSA-wxj3-qwv4-cvfm) (CVE-2014-3499) | HIGH | Privilege Escalation in Docker | introduced 0, fixed 1.0.1 | 1.0.1 | 2022-02-15 |
| [GHSA-vj3f-3286-r4pf](https://github.com/advisories/GHSA-vj3f-3286-r4pf) (CVE-2014-9356) | MODERATE | Path Traversal in Docker | introduced 0, fixed 1.3.3 | 1.3.3 | 2021-05-18 |
