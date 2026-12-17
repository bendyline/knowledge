---
id: "ghsa-package-pypi-ray"
title: "ray"
aliases:
  - "PyPI/ray"
  - "ray (PyPI)"
  - "pkg:pypi/ray"
ghsaPackage:
  ecosystem: "PyPI"
  name: "ray"
  advisories: 13
  high: 4
  moderate: 2
  critical: 7
  latest: "2026-12-09"
---

# ray

Security advisories reviewed by GitHub for the PyPI package ray: 13 advisories (7 critical, 4 high, 2 moderate), most recently published 2026-12-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=ray>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3pfc-79r8-p8r7](../../2026/12/GHSA-3pfc-79r8-p8r7.md) (CVE-2026-126195) | HIGH | Ray Data read_numpy deserialization of untrusted data via hardcoded allow_pickle=True | introduced 0, fixed 2.57.0 | 2.57.0 | 2026-12-09 |
| [GHSA-hhrp-gw25-jr43](https://github.com/advisories/GHSA-hhrp-gw25-jr43) (CVE-2026-57516) | HIGH | Ray: Arbitrary code execution via ray.data.read_webdataset default decoder: pickle.loads(value) and torch.load(weights_only=False) | introduced 0, fixed 2.56.0 | 2.56.0 | 2026-07-24 |
| [GHSA-mw35-8rx3-xf9r](https://github.com/advisories/GHSA-mw35-8rx3-xf9r) (CVE-2026-41486) | HIGH | Ray: Remote Code Execution via Parquet Arrow Extension Type Deserialization | introduced 2.49.0, fixed 2.55.0 | 2.55.0 | 2026-04-24 |
| [GHSA-j3mh-qmjj-xp83](https://github.com/advisories/GHSA-j3mh-qmjj-xp83) (CVE-2026-32981) | HIGH | Ray Dashboard is vulnerable to path traversal through its static file handling mechanism | introduced 0, fixed 2.8.1 | 2.8.1 | 2026-03-17 |
| [GHSA-q5fh-2hc8-f6rq](https://github.com/advisories/GHSA-q5fh-2hc8-f6rq) (CVE-2026-27482) | MODERATE | Ray dashboard DELETE endpoints allow unauthenticated browser-triggered DoS (Serve shutdown / job deletion) | introduced 0, fixed 2.54.0 | 2.54.0 | 2026-02-20 |
| [GHSA-gx77-xgc2-4888](https://github.com/advisories/GHSA-gx77-xgc2-4888) (CVE-2025-34351) | CRITICAL | Ray's New Token Authentication is Disabled By Default | introduced 0, last_affected 2.52.0 |  | 2025-11-27 |
| [GHSA-q279-jhrf-cc6v](https://github.com/advisories/GHSA-q279-jhrf-cc6v) (CVE-2025-62593) (known exploited: [CVE-2025-62593](../../../kev/2026/CVE-2025-62593.md)) | CRITICAL | Ray is vulnerable to Critical RCE via Safari & Firefox Browsers through DNS Rebinding Attack | introduced 0, fixed 2.52.0 | 2.52.0 | 2025-11-26 |
| [GHSA-w4rh-fgx7-q63m](https://github.com/advisories/GHSA-w4rh-fgx7-q63m) (CVE-2025-1979) | MODERATE | ray vulnerable to Insertion of Sensitive Information into Log File | introduced 0, fixed 2.43.0 | 2.43.0 | 2025-03-06 |
| [GHSA-xg2h-7cxj-3gvh](https://github.com/advisories/GHSA-xg2h-7cxj-3gvh) (CVE-2024-57000) (withdrawn) | CRITICAL | Withdrawn Advisory: Command injection in Ray | introduced 2.9.3, last_affected 2.40.0 |  | 2025-02-12 |
| [GHSA-6wgj-66m2-xxp2](https://github.com/advisories/GHSA-6wgj-66m2-xxp2) (CVE-2023-48022) | CRITICAL | Ray has arbitrary code execution via jobs submission API | introduced 0, last_affected 2.49.2 |  | 2023-11-28 |
| [GHSA-6cxr-8q3m-jwrr](https://github.com/advisories/GHSA-6cxr-8q3m-jwrr) (CVE-2023-6020) | CRITICAL | Ray Missing Authorization vulnerability | introduced 0, fixed 2.8.1 | 2.8.1 | 2023-11-16 |
| [GHSA-3pww-qvr8-6mhp](https://github.com/advisories/GHSA-3pww-qvr8-6mhp) (CVE-2023-6021) | CRITICAL | Ray Path Traversal vulnerability | introduced 0, fixed 2.8.1 | 2.8.1 | 2023-11-16 |
| [GHSA-h3xg-wv58-5p43](https://github.com/advisories/GHSA-h3xg-wv58-5p43) (CVE-2023-6019) | CRITICAL | Ray OS Command Injection vulnerability | introduced 0, fixed 2.8.1 | 2.8.1 | 2023-11-16 |
