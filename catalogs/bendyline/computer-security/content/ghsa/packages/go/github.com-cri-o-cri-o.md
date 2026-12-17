---
id: "ghsa-package-go-github.com-cri-o-cri-o"
title: "github.com/cri-o/cri-o"
aliases:
  - "Go/github.com/cri-o/cri-o"
  - "github.com/cri-o/cri-o (Go)"
  - "pkg:golang/github.com/cri-o/cri-o"
  - "cri-o"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cri-o/cri-o"
  advisories: 31
  moderate: 16
  high: 15
  latest: "2025-08-20"
---

# github.com/cri-o/cri-o

Security advisories reviewed by GitHub for the Go package github.com/cri-o/cri-o: 31 advisories (15 high, 16 moderate), most recently published 2025-08-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcri-o%2Fcri-o>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8f93-j3fx-72f3](https://github.com/advisories/GHSA-8f93-j3fx-72f3) (CVE-2025-4437) | MODERATE | CRI-O has Potential High Memory Consumption from File Read | introduced 0, last_affected 1.33.3 |  | 2025-08-20 |
| [GHSA-hp5j-2585-qx6g](https://github.com/advisories/GHSA-hp5j-2585-qx6g) (CVE-2025-0750) | MODERATE | CRI-O Path Traversal vulnerability | introduced 0, last_affected 1.33.0 |  | 2025-01-28 |
| [GHSA-7p9f-6x8j-gxxp](https://github.com/advisories/GHSA-7p9f-6x8j-gxxp) (CVE-2024-8676) | MODERATE | CRI-O: Maliciously structured checkpoint file can gain arbitrary node access | introduced 0, fixed 1.29.11 | 1.29.11 | 2024-11-26 |
| [GHSA-7p9f-6x8j-gxxp](https://github.com/advisories/GHSA-7p9f-6x8j-gxxp) (CVE-2024-8676) | MODERATE | CRI-O: Maliciously structured checkpoint file can gain arbitrary node access | introduced 1.30.0, fixed 1.30.8 | 1.30.8 | 2024-11-26 |
| [GHSA-7p9f-6x8j-gxxp](https://github.com/advisories/GHSA-7p9f-6x8j-gxxp) (CVE-2024-8676) | MODERATE | CRI-O: Maliciously structured checkpoint file can gain arbitrary node access | introduced 1.31.0, fixed 1.31.3 | 1.31.3 | 2024-11-26 |
| [GHSA-j9hf-98c3-wrm8](https://github.com/advisories/GHSA-j9hf-98c3-wrm8) (CVE-2024-5154) | HIGH | malicious container creates symlink "mtab" on the host External | introduced 1.28.6, fixed 1.28.7 | 1.28.7 | 2024-06-04 |
| [GHSA-j9hf-98c3-wrm8](https://github.com/advisories/GHSA-j9hf-98c3-wrm8) (CVE-2024-5154) | HIGH | malicious container creates symlink "mtab" on the host External | introduced 1.29.4, fixed 1.29.5 | 1.29.5 | 2024-06-04 |
| [GHSA-j9hf-98c3-wrm8](https://github.com/advisories/GHSA-j9hf-98c3-wrm8) (CVE-2024-5154) | HIGH | malicious container creates symlink "mtab" on the host External | introduced 1.30.0, fixed 1.30.1 | 1.30.1 | 2024-06-04 |
| [GHSA-2cgq-h8xw-2v5j](https://github.com/advisories/GHSA-2cgq-h8xw-2v5j) (CVE-2024-3154) | HIGH | CRI-O vulnerable to an arbitrary systemd property injection | introduced 1.29.0, fixed 1.29.4 | 1.29.4 | 2024-04-30 |
| [GHSA-2cgq-h8xw-2v5j](https://github.com/advisories/GHSA-2cgq-h8xw-2v5j) (CVE-2024-3154) | HIGH | CRI-O vulnerable to an arbitrary systemd property injection | introduced 1.28.0, fixed 1.28.6 | 1.28.6 | 2024-04-30 |
| [GHSA-2cgq-h8xw-2v5j](https://github.com/advisories/GHSA-2cgq-h8xw-2v5j) (CVE-2024-3154) | HIGH | CRI-O vulnerable to an arbitrary systemd property injection | introduced 0, fixed 1.27.6 | 1.27.6 | 2024-04-30 |
| [GHSA-p4rx-7wvg-fwrc](https://github.com/advisories/GHSA-p4rx-7wvg-fwrc) (CVE-2023-6476) | MODERATE | CRI-O's pods can break out of resource confinement on cgroupv2 | introduced 1.29.0, fixed 1.29.1; versions 1.29.0 | 1.29.1 | 2024-01-10 |
| [GHSA-p4rx-7wvg-fwrc](https://github.com/advisories/GHSA-p4rx-7wvg-fwrc) (CVE-2023-6476) | MODERATE | CRI-O's pods can break out of resource confinement on cgroupv2 | introduced 1.28.0, fixed 1.28.3 | 1.28.3 | 2024-01-10 |
| [GHSA-p4rx-7wvg-fwrc](https://github.com/advisories/GHSA-p4rx-7wvg-fwrc) (CVE-2023-6476) | MODERATE | CRI-O's pods can break out of resource confinement on cgroupv2 | introduced 0, fixed 1.27.3 | 1.27.3 | 2024-01-10 |
| [GHSA-cm9x-c3rh-7rc4](https://github.com/advisories/GHSA-cm9x-c3rh-7rc4) (CVE-2022-4318) | MODERATE | CRI-O vulnerable to /etc/passwd tampering resulting in Privilege Escalation | introduced 0, fixed 1.26.0 | 1.26.0 | 2022-12-29 |
| [GHSA-phjr-8j92-w5v7](https://github.com/advisories/GHSA-phjr-8j92-w5v7) (CVE-2022-2995) | HIGH | CRI-O incorrect handling of supplementary groups may lead to sensitive information disclosure | introduced 0, fixed 1.25.0 | 1.25.0 | 2022-09-20 |
| [GHSA-fcm2-6c3h-pg6j](https://github.com/advisories/GHSA-fcm2-6c3h-pg6j) (CVE-2022-1708) | HIGH | Node DOS by way of memory exhaustion through ExecSync request in CRI-O | introduced 1.24.0, fixed 1.24.1; versions 1.24.0 | 1.24.1 | 2022-06-06 |
| [GHSA-fcm2-6c3h-pg6j](https://github.com/advisories/GHSA-fcm2-6c3h-pg6j) (CVE-2022-1708) | HIGH | Node DOS by way of memory exhaustion through ExecSync request in CRI-O | introduced 1.23.0, fixed 1.23.3 | 1.23.3 | 2022-06-06 |
| [GHSA-fcm2-6c3h-pg6j](https://github.com/advisories/GHSA-fcm2-6c3h-pg6j) (CVE-2022-1708) | HIGH | Node DOS by way of memory exhaustion through ExecSync request in CRI-O | introduced 0, fixed 1.22.5 | 1.22.5 | 2022-06-06 |
| [GHSA-4hj2-r2pm-3hc6](https://github.com/advisories/GHSA-4hj2-r2pm-3hc6) (CVE-2022-27652) | MODERATE | Incorrect Default Permissions in CRI-O | introduced 0, fixed 1.24.0 | 1.24.0 | 2022-04-22 |
| [GHSA-6x2m-w449-qwx7](https://github.com/advisories/GHSA-6x2m-w449-qwx7) (CVE-2022-0811) | HIGH | Code Injection in CRI-O | introduced 1.19.0, fixed 1.19.6 | 1.19.6 | 2022-03-15 |
| [GHSA-6x2m-w449-qwx7](https://github.com/advisories/GHSA-6x2m-w449-qwx7) (CVE-2022-0811) | HIGH | Code Injection in CRI-O | introduced 1.20.0, fixed 1.20.7 | 1.20.7 | 2022-03-15 |
| [GHSA-6x2m-w449-qwx7](https://github.com/advisories/GHSA-6x2m-w449-qwx7) (CVE-2022-0811) | HIGH | Code Injection in CRI-O | introduced 1.21.0, fixed 1.21.6 | 1.21.6 | 2022-03-15 |
| [GHSA-6x2m-w449-qwx7](https://github.com/advisories/GHSA-6x2m-w449-qwx7) (CVE-2022-0811) | HIGH | Code Injection in CRI-O | introduced 1.22.0, fixed 1.22.3 | 1.22.3 | 2022-03-15 |
| [GHSA-6x2m-w449-qwx7](https://github.com/advisories/GHSA-6x2m-w449-qwx7) (CVE-2022-0811) | HIGH | Code Injection in CRI-O | introduced 1.23.0, fixed 1.23.2 | 1.23.2 | 2022-03-15 |
| [GHSA-w2j5-3rcx-vx7x](https://github.com/advisories/GHSA-w2j5-3rcx-vx7x) | MODERATE | Sysctls applied to containers with host IPC or host network namespaces can affect the host | introduced 1.23.0, fixed 1.23.1 | 1.23.1 | 2022-03-15 |
| [GHSA-w2j5-3rcx-vx7x](https://github.com/advisories/GHSA-w2j5-3rcx-vx7x) | MODERATE | Sysctls applied to containers with host IPC or host network namespaces can affect the host | introduced 1.22.0, fixed 1.22.2 | 1.22.2 | 2022-03-15 |
| [GHSA-w2j5-3rcx-vx7x](https://github.com/advisories/GHSA-w2j5-3rcx-vx7x) | MODERATE | Sysctls applied to containers with host IPC or host network namespaces can affect the host | introduced 1.21.0, fixed 1.21.5 | 1.21.5 | 2022-03-15 |
| [GHSA-w2j5-3rcx-vx7x](https://github.com/advisories/GHSA-w2j5-3rcx-vx7x) | MODERATE | Sysctls applied to containers with host IPC or host network namespaces can affect the host | introduced 1.20.0, fixed 1.20.6 | 1.20.6 | 2022-03-15 |
| [GHSA-w2j5-3rcx-vx7x](https://github.com/advisories/GHSA-w2j5-3rcx-vx7x) | MODERATE | Sysctls applied to containers with host IPC or host network namespaces can affect the host | introduced 1.18.0, fixed 1.19.5 | 1.19.5 | 2022-03-15 |
| [GHSA-jqmc-79gx-7g8p](https://github.com/advisories/GHSA-jqmc-79gx-7g8p) (CVE-2022-0532) | MODERATE | Incorrect Permission Assignment for Critical Resource in CRI-O | introduced 0, fixed 1.23.1 | 1.23.1 | 2022-02-11 |
