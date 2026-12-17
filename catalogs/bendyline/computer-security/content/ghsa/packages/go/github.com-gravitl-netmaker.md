---
id: "ghsa-package-go-github.com-gravitl-netmaker"
title: "github.com/gravitl/netmaker"
aliases:
  - "Go/github.com/gravitl/netmaker"
  - "github.com/gravitl/netmaker (Go)"
  - "pkg:golang/github.com/gravitl/netmaker"
  - "netmaker"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/gravitl/netmaker"
  advisories: 17
  moderate: 2
  critical: 1
  high: 14
  latest: "2026-09-15"
---

# github.com/gravitl/netmaker

Security advisories reviewed by GitHub for the Go package github.com/gravitl/netmaker: 17 advisories (1 critical, 14 high, 2 moderate), most recently published 2026-09-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgravitl%2Fnetmaker>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r8cr-4f9w-7r75](https://github.com/advisories/GHSA-r8cr-4f9w-7r75) (CVE-2026-32599) | MODERATE | Netmaker has a boolean‑based SQL Injection | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-09-15 |
| [GHSA-qpv2-rwc8-c993](https://github.com/advisories/GHSA-qpv2-rwc8-c993) (CVE-2026-38651) | CRITICAL | Netmaker does not verify JWT signatures for host tokens | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-04-28 |
| [GHSA-4hgg-c4rr-6h7f](https://github.com/advisories/GHSA-4hgg-c4rr-6h7f) (CVE-2026-29196) | HIGH | Netmaker: Service User with Network Access Can Access config files with WireGuard Private Keys | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-03-09 |
| [GHSA-ch3w-9456-38v3](https://github.com/advisories/GHSA-ch3w-9456-38v3) (CVE-2026-29195) | MODERATE | Netmaker has Privilege Escalation from Admin to Super-Admin via User Update | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-03-09 |
| [GHSA-hmqr-wjmj-376c](https://github.com/advisories/GHSA-hmqr-wjmj-376c) (CVE-2026-29194) | HIGH | Netmaker has Insufficient Authorization in Host Token Verification | introduced 0, fixed 1.5.0 | 1.5.0 | 2026-03-09 |
| [GHSA-rhr9-hgcm-x289](https://github.com/advisories/GHSA-rhr9-hgcm-x289) (CVE-2026-29771) | HIGH | Netmaker Vulnerable to Denial of Service via Server Shutdown Endpoint | introduced 0, fixed 1.2.0 | 1.2.0 | 2026-03-04 |
| [GHSA-826j-8wp2-4x6q](https://github.com/advisories/GHSA-826j-8wp2-4x6q) (CVE-2023-32079) | HIGH | Netmaker Vulnerable to Privilege Escalation From Non Admin To Admin User | introduced 0, fixed 0.17.1 | 0.17.1 | 2023-08-25 |
| [GHSA-826j-8wp2-4x6q](https://github.com/advisories/GHSA-826j-8wp2-4x6q) (CVE-2023-32079) | HIGH | Netmaker Vulnerable to Privilege Escalation From Non Admin To Admin User | introduced 0.18.0, fixed 0.18.6 | 0.18.6 | 2023-08-25 |
| [GHSA-256m-j5qw-38f4](https://github.com/advisories/GHSA-256m-j5qw-38f4) (CVE-2023-32078) | HIGH | Netmaker IDOR Allows User to Update Other User's Password | introduced 0, fixed 0.17.1 | 0.17.1 | 2023-08-25 |
| [GHSA-256m-j5qw-38f4](https://github.com/advisories/GHSA-256m-j5qw-38f4) (CVE-2023-32078) | HIGH | Netmaker IDOR Allows User to Update Other User's Password | introduced 0.18.0, fixed 0.18.6 | 0.18.6 | 2023-08-25 |
| [GHSA-8x8h-hcq8-jwwx](https://github.com/advisories/GHSA-8x8h-hcq8-jwwx) (CVE-2023-32077) | HIGH | Netmaker has Hardcoded DNS Secret Key | introduced 0, fixed 0.17.1 | 0.17.1 | 2023-08-25 |
| [GHSA-8x8h-hcq8-jwwx](https://github.com/advisories/GHSA-8x8h-hcq8-jwwx) (CVE-2023-32077) | HIGH | Netmaker has Hardcoded DNS Secret Key | introduced 0.18.0, fixed 0.18.6 | 0.18.6 | 2023-08-25 |
| [GHSA-ggf6-638m-vqmg](https://github.com/advisories/GHSA-ggf6-638m-vqmg) (CVE-2022-36110) | HIGH | Netmaker vulnerable to Insufficient Granularity of Access Control | introduced 0, fixed 0.15.1 | 0.15.1 | 2022-09-15 |
| [GHSA-86f3-hf24-76q4](https://github.com/advisories/GHSA-86f3-hf24-76q4) (CVE-2022-23650) | HIGH | Use of Hard-coded Cryptographic Key in Netmaker | introduced 0, fixed 0.8.5 | 0.8.5 | 2022-02-22 |
| [GHSA-86f3-hf24-76q4](https://github.com/advisories/GHSA-86f3-hf24-76q4) (CVE-2022-23650) | HIGH | Use of Hard-coded Cryptographic Key in Netmaker | introduced 0.9.0, fixed 0.9.4 | 0.9.4 | 2022-02-22 |
| [GHSA-6rrw-4fm9-rghv](https://github.com/advisories/GHSA-6rrw-4fm9-rghv) (CVE-2022-0664) | HIGH | Use of Hard-coded Cryptographic Key in Netmaker | introduced 0, fixed 0.8.5 | 0.8.5 | 2022-02-19 |
| [GHSA-6rrw-4fm9-rghv](https://github.com/advisories/GHSA-6rrw-4fm9-rghv) (CVE-2022-0664) | HIGH | Use of Hard-coded Cryptographic Key in Netmaker | introduced 0.9.0, fixed 0.9.4 | 0.9.4 | 2022-02-19 |
