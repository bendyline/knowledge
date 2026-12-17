---
id: "ghsa-package-go-github.com-opencontainers-runc"
title: "github.com/opencontainers/runc"
aliases:
  - "Go/github.com/opencontainers/runc"
  - "github.com/opencontainers/runc (Go)"
  - "pkg:golang/github.com/opencontainers/runc"
  - "runc"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/opencontainers/runc"
  advisories: 27
  moderate: 10
  high: 15
  low: 2
  latest: "2026-06-22"
---

# github.com/opencontainers/runc

Security advisories reviewed by GitHub for the Go package github.com/opencontainers/runc: 27 advisories (15 high, 10 moderate, 2 low), most recently published 2026-06-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fopencontainers%2Frunc>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xjvp-4fhw-gc47](https://github.com/advisories/GHSA-xjvp-4fhw-gc47) (CVE-2026-41579) | MODERATE | runc: Malicious image with /dev symlink can trigger limited host filesystem integrity violations | introduced 0, fixed 1.3.6 | 1.3.6 | 2026-06-22 |
| [GHSA-xjvp-4fhw-gc47](https://github.com/advisories/GHSA-xjvp-4fhw-gc47) (CVE-2026-41579) | MODERATE | runc: Malicious image with /dev symlink can trigger limited host filesystem integrity violations | introduced 1.4.0, fixed 1.4.3 | 1.4.3 | 2026-06-22 |
| [GHSA-xjvp-4fhw-gc47](https://github.com/advisories/GHSA-xjvp-4fhw-gc47) (CVE-2026-41579) | MODERATE | runc: Malicious image with /dev symlink can trigger limited host filesystem integrity violations | introduced 1.5.0-rc.1, fixed 1.5.0-rc.3 | 1.5.0-rc.3 | 2026-06-22 |
| [GHSA-cgrx-mc8f-2prm](https://github.com/advisories/GHSA-cgrx-mc8f-2prm) (CVE-2025-52881) | HIGH | runc container escape and denial of service due to arbitrary write gadgets and procfs write redirects | introduced 0, fixed 1.2.8 | 1.2.8 | 2025-11-05 |
| [GHSA-cgrx-mc8f-2prm](https://github.com/advisories/GHSA-cgrx-mc8f-2prm) (CVE-2025-52881) | HIGH | runc container escape and denial of service due to arbitrary write gadgets and procfs write redirects | introduced 1.3.0-rc.1, fixed 1.3.3 | 1.3.3 | 2025-11-05 |
| [GHSA-cgrx-mc8f-2prm](https://github.com/advisories/GHSA-cgrx-mc8f-2prm) (CVE-2025-52881) | HIGH | runc container escape and denial of service due to arbitrary write gadgets and procfs write redirects | introduced 1.4.0-rc.1, fixed 1.4.0-rc.3 | 1.4.0-rc.3 | 2025-11-05 |
| [GHSA-qw9x-cqr3-wc7r](https://github.com/advisories/GHSA-qw9x-cqr3-wc7r) (CVE-2025-52565) | HIGH | runc container escape with malicious config due to /dev/console mount and related races | introduced 1.0.0-rc3, fixed 1.2.8 | 1.2.8 | 2025-11-05 |
| [GHSA-qw9x-cqr3-wc7r](https://github.com/advisories/GHSA-qw9x-cqr3-wc7r) (CVE-2025-52565) | HIGH | runc container escape with malicious config due to /dev/console mount and related races | introduced 1.3.0-rc.1, fixed 1.3.3 | 1.3.3 | 2025-11-05 |
| [GHSA-qw9x-cqr3-wc7r](https://github.com/advisories/GHSA-qw9x-cqr3-wc7r) (CVE-2025-52565) | HIGH | runc container escape with malicious config due to /dev/console mount and related races | introduced 1.4.0-rc.1, fixed 1.4.0-rc.3 | 1.4.0-rc.3 | 2025-11-05 |
| [GHSA-9493-h29p-rfm2](https://github.com/advisories/GHSA-9493-h29p-rfm2) (CVE-2025-31133) | HIGH | runc container escape via "masked path" abuse due to mount race conditions | introduced 0, fixed 1.2.8 | 1.2.8 | 2025-11-05 |
| [GHSA-9493-h29p-rfm2](https://github.com/advisories/GHSA-9493-h29p-rfm2) (CVE-2025-31133) | HIGH | runc container escape via "masked path" abuse due to mount race conditions | introduced 1.3.0-rc.1, fixed 1.3.3 | 1.3.3 | 2025-11-05 |
| [GHSA-9493-h29p-rfm2](https://github.com/advisories/GHSA-9493-h29p-rfm2) (CVE-2025-31133) | HIGH | runc container escape via "masked path" abuse due to mount race conditions | introduced 1.4.0-rc.1, fixed 1.4.0-rc.3 | 1.4.0-rc.3 | 2025-11-05 |
| [GHSA-jfvp-7x6p-h2pv](https://github.com/advisories/GHSA-jfvp-7x6p-h2pv) (CVE-2024-45310) | MODERATE | runc can be confused to create empty files/directories on the host | introduced 0, fixed 1.1.14 | 1.1.14 | 2024-09-03 |
| [GHSA-jfvp-7x6p-h2pv](https://github.com/advisories/GHSA-jfvp-7x6p-h2pv) (CVE-2024-45310) | MODERATE | runc can be confused to create empty files/directories on the host | introduced 1.2.0-rc.1, fixed 1.2.0-rc.3 | 1.2.0-rc.3 | 2024-09-03 |
| [GHSA-c5pj-mqfh-rvc3](https://github.com/advisories/GHSA-c5pj-mqfh-rvc3) (withdrawn) | HIGH | Withdrawn: Runc allows an arbitrary systemd property to be injected | introduced 0, fixed 1.2.0-rc.1 | 1.2.0-rc.1 | 2024-04-26 |
| [GHSA-xr7r-f8xq-vfvv](https://github.com/advisories/GHSA-xr7r-f8xq-vfvv) (CVE-2024-21626) | HIGH | runc vulnerable to container breakout through process.cwd trickery and leaked fds | introduced 1.0.0-rc93, fixed 1.1.12 | 1.1.12 | 2024-01-31 |
| [GHSA-g2j6-57v7-gm8c](https://github.com/advisories/GHSA-g2j6-57v7-gm8c) (CVE-2023-28642) | MODERATE | runc AppArmor bypass with symlinked /proc | introduced 0, fixed 1.1.5 | 1.1.5 | 2023-03-30 |
| [GHSA-m8cg-xc2p-r3fc](https://github.com/advisories/GHSA-m8cg-xc2p-r3fc) (CVE-2023-25809) | LOW | rootless: \`/sys/fs/cgroup\` is writable when cgroupns isn't unshared in runc | introduced 0, fixed 1.1.5 | 1.1.5 | 2023-03-30 |
| [GHSA-vpvm-3wq2-2wvm](https://github.com/advisories/GHSA-vpvm-3wq2-2wvm) (CVE-2023-27561) | HIGH | Opencontainers runc Incorrect Authorization vulnerability | introduced 1.0.0-rc95, fixed 1.1.5 | 1.1.5 | 2023-03-03 |
| [GHSA-f3fp-gc8g-vw66](https://github.com/advisories/GHSA-f3fp-gc8g-vw66) (CVE-2022-29162) | MODERATE | Default inheritable capabilities for linux container should be empty | introduced 0, fixed 1.1.2 | 1.1.2 | 2022-05-24 |
| [GHSA-fgv8-vj5c-2ppq](https://github.com/advisories/GHSA-fgv8-vj5c-2ppq) (CVE-2019-16884) | HIGH | Incorrect Authorization in runc | introduced 0, fixed 1.0.0-rc8.0.20190930145003-cad42f6e0932 | 1.0.0-rc8.0.20190930145003-cad42f6e0932 | 2022-02-22 |
| [GHSA-g54h-m393-cpwq](https://github.com/advisories/GHSA-g54h-m393-cpwq) | LOW | devices resource list treated as a blacklist by default | introduced 0, fixed 1.0.0-rc91 | 1.0.0-rc91 | 2021-12-20 |
| [GHSA-gp4j-w3vj-7299](https://github.com/advisories/GHSA-gp4j-w3vj-7299) (CVE-2016-9962) | MODERATE | Information Exposure in RunC | introduced 0, fixed 1.0.0-rc3 | 1.0.0-rc3 | 2021-12-20 |
| [GHSA-q3j5-32m5-58c2](https://github.com/advisories/GHSA-q3j5-32m5-58c2) (CVE-2016-3697) | HIGH | Privilege Elevation in runc | introduced 0, fixed 0.1.0 | 0.1.0 | 2021-12-20 |
| [GHSA-v95c-p5hm-xq8f](https://github.com/advisories/GHSA-v95c-p5hm-xq8f) (CVE-2021-43784) | MODERATE | Overflow in netlink bytemsg length field allows attacker to override netlink-based container configuration in RunC | introduced 0, fixed 1.0.3 | 1.0.3 | 2021-12-07 |
| [GHSA-fh74-hm69-rqjw](https://github.com/advisories/GHSA-fh74-hm69-rqjw) (CVE-2019-19921) | MODERATE | opencontainers runc contains procfs race condition with a shared volume mount | introduced 0, fixed 1.0.0-rc9.0.20200122160610-2fc03cc11c77 | 1.0.0-rc9.0.20200122160610-2fc03cc11c77 | 2021-05-27 |
| [GHSA-c3xm-pvg7-gh7r](https://github.com/advisories/GHSA-c3xm-pvg7-gh7r) (CVE-2021-30465) | HIGH | mount destinations can be swapped via symlink-exchange to cause mounts outside the rootfs | introduced 0, fixed 1.0.0-rc95 | 1.0.0-rc95 | 2021-05-25 |
