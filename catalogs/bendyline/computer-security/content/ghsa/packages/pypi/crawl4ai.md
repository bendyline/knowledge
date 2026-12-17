---
id: "ghsa-package-pypi-crawl4ai"
title: "crawl4ai"
aliases:
  - "PyPI/crawl4ai"
  - "crawl4ai (PyPI)"
  - "pkg:pypi/crawl4ai"
ghsaPackage:
  ecosystem: "PyPI"
  name: "crawl4ai"
  advisories: 10
  critical: 5
  high: 5
  latest: "2026-06-21"
---

# crawl4ai

Security advisories reviewed by GitHub for the PyPI package crawl4ai: 10 advisories (5 critical, 5 high), most recently published 2026-06-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=crawl4ai>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8qrg-7j2f-rf2h](https://github.com/advisories/GHSA-8qrg-7j2f-rf2h) (CVE-2026-56265) | CRITICAL | Crawl4AI: authentication bypass vulnerability due to a hardcoded default JWT signing key in the Docker API server | introduced 0, fixed 0.8.7 | 0.8.7 | 2026-06-21 |
| [GHSA-wm69-2pc3-rmmf](https://github.com/advisories/GHSA-wm69-2pc3-rmmf) | HIGH | Crawl4AI: Unauthenticated SSRF on the Docker server streaming crawl path (/crawl/stream) | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-06-18 |
| [GHSA-r253-r9jw-qg44](https://github.com/advisories/GHSA-r253-r9jw-qg44) | CRITICAL | Crawl4AI: Unauthenticated RCE via Chromium launch-argument injection in browser_config.extra_args | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-06-18 |
| [GHSA-2jq4-q6vv-4cp3](https://github.com/advisories/GHSA-2jq4-q6vv-4cp3) | CRITICAL | Crawl4AI: Arbitrary file write (path traversal) in crawler downloads can lead to RCE | introduced 0, fixed 0.9.0 | 0.9.0 | 2026-06-18 |
| [GHSA-6qhc-x826-342c](https://github.com/advisories/GHSA-6qhc-x826-342c) (CVE-2026-53755) | HIGH | Crawl4AI: SSRF via proxy settings in the Docker server bypasses the crawl-URL SSRF check | introduced 0, fixed 0.8.9 | 0.8.9 | 2026-06-16 |
| [GHSA-7cx2-g3h9-382p](https://github.com/advisories/GHSA-7cx2-g3h9-382p) | HIGH | Crawl4AI: Arbitrary file write (symlink/TOCTOU) plus log and webhook-header injection in Docker server | introduced 0, fixed 0.8.8 | 0.8.8 | 2026-06-16 |
| [GHSA-f989-c77f-r2cq](https://github.com/advisories/GHSA-f989-c77f-r2cq) | HIGH | Crawl4AI: LLM credential exfiltration in Docker server via request base_url and env: token resolution | introduced 0, fixed 0.8.8 | 0.8.8 | 2026-06-16 |
| [GHSA-4qqr-vv2q-cmr5](https://github.com/advisories/GHSA-4qqr-vv2q-cmr5) (CVE-2026-53754) | HIGH | Crawl4AI: SSRF filter bypass in Docker server via IPv6 transition forms (NAT64 / 6to4 / unspecified / v4-mapped) | introduced 0, fixed 0.8.8 | 0.8.8 | 2026-06-16 |
| [GHSA-365w-hqf6-vxfg](https://github.com/advisories/GHSA-365w-hqf6-vxfg) (CVE-2026-56266) | CRITICAL | Crawl4AI: Multiple Docker API Vulnerabilities - File Write, SSRF, Auth Bypass, XSS, JS Execution | introduced 0, fixed 0.8.7 | 0.8.7 | 2026-06-16 |
| [GHSA-qxjp-w3pj-48m7](https://github.com/advisories/GHSA-qxjp-w3pj-48m7) (CVE-2026-53753) | CRITICAL | Crawl4AI: AST Sandbox Escape via gi_frame.f_back Chain - Pre-Auth RCE in Docker API | introduced 0, fixed 0.8.7 | 0.8.7 | 2026-06-16 |
