---
id: "ghsa-package-packagist-symfony-http-client"
title: "symfony/http-client"
aliases:
  - "Packagist/symfony/http-client"
  - "symfony/http-client (Packagist)"
  - "pkg:composer/symfony/http-client"
  - "http-client"
ghsaPackage:
  ecosystem: "Packagist"
  name: "symfony/http-client"
  advisories: 16
  high: 8
  low: 7
  moderate: 1
  latest: "2026-12-01"
---

# symfony/http-client

Security advisories reviewed by GitHub for the Packagist package symfony/http-client: 16 advisories (8 high, 1 moderate, 7 low), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Packagist&q=symfony%2Fhttp-client>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gq53-v8w2-gjhj](../../2026/12/GHSA-gq53-v8w2-gjhj.md) (CVE-2026-121971) | HIGH | Symfony: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 0, fixed 5.4.56 | 5.4.56 | 2026-12-01 |
| [GHSA-gq53-v8w2-gjhj](../../2026/12/GHSA-gq53-v8w2-gjhj.md) (CVE-2026-121971) | HIGH | Symfony: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 6.0.0, fixed 6.4.50 | 6.4.50 | 2026-12-01 |
| [GHSA-gq53-v8w2-gjhj](../../2026/12/GHSA-gq53-v8w2-gjhj.md) (CVE-2026-121971) | HIGH | Symfony: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 7.0.0, fixed 7.4.23 | 7.4.23 | 2026-12-01 |
| [GHSA-gq53-v8w2-gjhj](../../2026/12/GHSA-gq53-v8w2-gjhj.md) (CVE-2026-121971) | HIGH | Symfony: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 8.0.0, fixed 8.1.11 | 8.1.11 | 2026-12-01 |
| [GHSA-c7hm-wqwp-f9v8](https://github.com/advisories/GHSA-c7hm-wqwp-f9v8) (CVE-2026-123119) | LOW | Symfony: NoPrivateNetworkHttpClient Does Not Pin the Checked IP of Cached Hosts, Letting DNS Rebinding Enumerate Internal Ports: Incomplete Fix for CVE-2024-50342 | introduced 0, fixed 5.4.56 | 5.4.56 | 2026-12-01 |
| [GHSA-c7hm-wqwp-f9v8](https://github.com/advisories/GHSA-c7hm-wqwp-f9v8) (CVE-2026-123119) | LOW | Symfony: NoPrivateNetworkHttpClient Does Not Pin the Checked IP of Cached Hosts, Letting DNS Rebinding Enumerate Internal Ports: Incomplete Fix for CVE-2024-50342 | introduced 6.0.0, fixed 6.4.50 | 6.4.50 | 2026-12-01 |
| [GHSA-c7hm-wqwp-f9v8](https://github.com/advisories/GHSA-c7hm-wqwp-f9v8) (CVE-2026-123119) | LOW | Symfony: NoPrivateNetworkHttpClient Does Not Pin the Checked IP of Cached Hosts, Letting DNS Rebinding Enumerate Internal Ports: Incomplete Fix for CVE-2024-50342 | introduced 7.0.0, fixed 7.4.23 | 7.4.23 | 2026-12-01 |
| [GHSA-c7hm-wqwp-f9v8](https://github.com/advisories/GHSA-c7hm-wqwp-f9v8) (CVE-2026-123119) | LOW | Symfony: NoPrivateNetworkHttpClient Does Not Pin the Checked IP of Cached Hosts, Letting DNS Rebinding Enumerate Internal Ports: Incomplete Fix for CVE-2024-50342 | introduced 8.0.0, fixed 8.1.11 | 8.1.11 | 2026-12-01 |
| [GHSA-wgw5-9p87-vhvp](../../2026/11/GHSA-wgw5-9p87-vhvp.md) (withdrawn) | HIGH | Duplicate Advisory: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 4.3.0, fixed 5.4.56 | 5.4.56 | 2026-11-04 |
| [GHSA-wgw5-9p87-vhvp](../../2026/11/GHSA-wgw5-9p87-vhvp.md) (withdrawn) | HIGH | Duplicate Advisory: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 6.0.0, fixed 6.4.50 | 6.4.50 | 2026-11-04 |
| [GHSA-wgw5-9p87-vhvp](../../2026/11/GHSA-wgw5-9p87-vhvp.md) (withdrawn) | HIGH | Duplicate Advisory: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 7.0.0, fixed 7.4.23 | 7.4.23 | 2026-11-04 |
| [GHSA-wgw5-9p87-vhvp](../../2026/11/GHSA-wgw5-9p87-vhvp.md) (withdrawn) | HIGH | Duplicate Advisory: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References | introduced 8.0.0, fixed 8.1.11 | 8.1.11 | 2026-11-04 |
| [GHSA-38cx-cq6f-5755](https://github.com/advisories/GHSA-38cx-cq6f-5755) (CVE-2026-48736) | MODERATE | Symfony: IpUtils:\:PRIVATE_SUBNETS Omits IPv6 Transition Forms (6to4, NAT64, Teredo, IPv4-compatible): SSRF Bypass in NoPrivateNetworkHttpClient | introduced 5.4.0, fixed 5.4.53 | 5.4.53 | 2026-06-15 |
| [GHSA-9c3x-r3wp-mgxm](https://github.com/advisories/GHSA-9c3x-r3wp-mgxm) (CVE-2024-50342) | LOW | Symfony allows internal address and port enumeration by NoPrivateNetworkHttpClient | introduced 4.3.0, fixed 5.4.47 | 5.4.47 | 2024-11-06 |
| [GHSA-9c3x-r3wp-mgxm](https://github.com/advisories/GHSA-9c3x-r3wp-mgxm) (CVE-2024-50342) | LOW | Symfony allows internal address and port enumeration by NoPrivateNetworkHttpClient | introduced 6.0.0, fixed 6.4.15 | 6.4.15 | 2024-11-06 |
| [GHSA-9c3x-r3wp-mgxm](https://github.com/advisories/GHSA-9c3x-r3wp-mgxm) (CVE-2024-50342) | LOW | Symfony allows internal address and port enumeration by NoPrivateNetworkHttpClient | introduced 7.0.0, fixed 7.1.8 | 7.1.8 | 2024-11-06 |
