---
id: "ghsa-package-pypi-litestar"
title: "litestar"
aliases:
  - "PyPI/litestar"
  - "litestar (PyPI)"
  - "pkg:pypi/litestar"
ghsaPackage:
  ecosystem: "PyPI"
  name: "litestar"
  advisories: 12
  moderate: 3
  high: 8
  low: 1
  latest: "2026-06-10"
---

# litestar

Security advisories reviewed by GitHub for the PyPI package litestar: 12 advisories (8 high, 3 moderate, 1 low), most recently published 2026-06-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=litestar>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3qmc-cj7q-62hv](https://github.com/advisories/GHSA-3qmc-cj7q-62hv) (CVE-2026-48061) | MODERATE | Litestar: AllowedHostsMiddleware bypasses host validation via client-controlled X-Forwarded-Host header | introduced 0, fixed 2.22.0 | 2.22.0 | 2026-06-10 |
| [GHSA-542p-wvx7-72m4](https://github.com/advisories/GHSA-542p-wvx7-72m4) (CVE-2026-48060) | HIGH | Litestar has HTML Injection Through its CSRF Token | introduced 0, fixed 2.22.0 | 2.22.0 | 2026-06-10 |
| [GHSA-vxqx-rh46-q2pg](https://github.com/advisories/GHSA-vxqx-rh46-q2pg) (CVE-2026-25480) | MODERATE | Litestar's FileStore key canonicalization collisions allow response cache mixup/poisoning (ASCII ord + Unicode NFKD) | introduced 2.19.0, fixed 2.20.0; versions 2.19.0 | 2.20.0 | 2026-02-09 |
| [GHSA-93ph-p7v4-hwh4](https://github.com/advisories/GHSA-93ph-p7v4-hwh4) (CVE-2026-25479) | MODERATE | Litestar's AllowedHosts has a validation bypass due to unescaped regex metacharacters in configured host patterns | introduced 2.19.0, fixed 2.20.0; versions 2.19.0 | 2.20.0 | 2026-02-09 |
| [GHSA-2p2x-hpg8-cqp2](https://github.com/advisories/GHSA-2p2x-hpg8-cqp2) (CVE-2026-25478) | HIGH | Litestar's CORS origin allowlist has a bypass due to unescaped regex metacharacters in allowed origins | introduced 2.19.0, fixed 2.20.0; versions 2.19.0 | 2.20.0 | 2026-02-09 |
| [GHSA-hm36-ffrh-c77c](https://github.com/advisories/GHSA-hm36-ffrh-c77c) (CVE-2025-59152) | HIGH | Litestar X-Forwarded-For Header Spoofing Vulnerability Enables Rate Limit Evasion | introduced 2.17.0, fixed 2.18.0; versions 2.17.0 | 2.18.0 | 2025-10-06 |
| [GHSA-674p-xv2x-rf3g](https://github.com/advisories/GHSA-674p-xv2x-rf3g) | LOW | Litestar has potential log injection in exception logging | introduced 0, fixed 2.17.0 | 2.17.0 | 2025-08-11 |
| [GHSA-gjcc-jvgw-wvwj](https://github.com/advisories/GHSA-gjcc-jvgw-wvwj) (CVE-2024-52581) | HIGH | Litestar allows unbounded resource consumption (DoS vulnerability) | introduced 0, fixed 2.13.0 | 2.13.0 | 2024-11-20 |
| [GHSA-4hq2-rpgc-r8r7](https://github.com/advisories/GHSA-4hq2-rpgc-r8r7) (CVE-2024-42370) (withdrawn) | HIGH | Withdrawn Advisory: Litestar has an environment Variable injection in \`docs-preview.yml\` workflow | introduced 0, last_affected 2.10.0 |  | 2024-08-09 |
| [GHSA-83pv-qr33-2vcf](https://github.com/advisories/GHSA-83pv-qr33-2vcf) (CVE-2024-32982) | HIGH | Litestar and Starlite vulnerable to Path Traversal | introduced 2.8.0, fixed 2.8.3 | 2.8.3 | 2024-05-06 |
| [GHSA-83pv-qr33-2vcf](https://github.com/advisories/GHSA-83pv-qr33-2vcf) (CVE-2024-32982) | HIGH | Litestar and Starlite vulnerable to Path Traversal | introduced 2.7.0, fixed 2.7.2 | 2.7.2 | 2024-05-06 |
| [GHSA-83pv-qr33-2vcf](https://github.com/advisories/GHSA-83pv-qr33-2vcf) (CVE-2024-32982) | HIGH | Litestar and Starlite vulnerable to Path Traversal | introduced 2.0.0, fixed 2.6.4 | 2.6.4 | 2024-05-06 |
