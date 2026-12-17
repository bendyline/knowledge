---
id: "ghsa-package-pypi-prefect"
title: "prefect"
aliases:
  - "PyPI/prefect"
  - "prefect (PyPI)"
  - "pkg:pypi/prefect"
ghsaPackage:
  ecosystem: "PyPI"
  name: "prefect"
  advisories: 10
  critical: 1
  high: 5
  low: 2
  moderate: 2
  latest: "2026-06-20"
---

# prefect

Security advisories reviewed by GitHub for the PyPI package prefect: 10 advisories (1 critical, 5 high, 2 moderate, 2 low), most recently published 2026-06-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=prefect>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7pm4-56h2-5rxr](https://github.com/advisories/GHSA-7pm4-56h2-5rxr) (CVE-2026-5366) | CRITICAL | Prefect has Git Flag Injection via commit_sha and directories Parameters Leading to Remote Code Execution (RCE) | introduced 3.1.11, fixed 3.6.25 | 3.6.25 | 2026-06-20 |
| [GHSA-c635-393c-hcx2](https://github.com/advisories/GHSA-c635-393c-hcx2) (CVE-2026-3514) | HIGH | Prefect has an Authentication Middleware Bypass when URL paths are appended with 'health' or 'ready' | introduced 0, fixed 3.6.22.dev7 | 3.6.22.dev7 | 2026-06-02 |
| [GHSA-cw25-2p92-7f75](https://github.com/advisories/GHSA-cw25-2p92-7f75) (CVE-2026-3515) | HIGH | Prefect has an Argument Injection issue | introduced 0, last_affected 3.6.18 |  | 2026-05-26 |
| [GHSA-6rcx-55r6-jx65](https://github.com/advisories/GHSA-6rcx-55r6-jx65) (CVE-2026-7725) | LOW | Prefect Git Argument Injection in GitRepository Pull Steps | introduced 0, fixed 3.6.25.dev7 | 3.6.25.dev7 | 2026-05-04 |
| [GHSA-6rr6-v7cj-mxpg](https://github.com/advisories/GHSA-6rr6-v7cj-mxpg) (CVE-2026-7722) | MODERATE | Prefect Auth Bypass via endswith() Health Check Exemption | introduced 0, fixed 3.6.22 | 3.6.22 | 2026-05-04 |
| [GHSA-hvph-5985-r63v](https://github.com/advisories/GHSA-hvph-5985-r63v) (CVE-2026-7723) | MODERATE | Prefect Unauthenticated Event Injection via /api/events/in WebSocket | introduced 0, fixed 3.6.14 | 3.6.14 | 2026-05-04 |
| [GHSA-p3pq-hxmr-vqqr](https://github.com/advisories/GHSA-p3pq-hxmr-vqqr) (CVE-2026-7724) | LOW | Prefect SSRF Bypass via DNS Rebinding in validate_restricted_url | introduced 0, fixed 3.6.28.dev2 | 3.6.28.dev2 | 2026-05-04 |
| [GHSA-4v9f-r55g-g6hc](https://github.com/advisories/GHSA-4v9f-r55g-g6hc) (CVE-2024-8183) | HIGH | Prefect CORS (Cross-Origin Resource Sharing) misconfiguration | introduced 3.0.0rc1, fixed 3.0.3 | 3.0.3 | 2025-03-20 |
| [GHSA-4v9f-r55g-g6hc](https://github.com/advisories/GHSA-4v9f-r55g-g6hc) (CVE-2024-8183) | HIGH | Prefect CORS (Cross-Origin Resource Sharing) misconfiguration | introduced 0, fixed 2.20.17 | 2.20.17 | 2025-03-20 |
| [GHSA-4hh5-2678-83fx](https://github.com/advisories/GHSA-4hh5-2678-83fx) (CVE-2023-6022) | HIGH | Cross-Site Request Forgery vulnerability in Prefect | introduced 2.0.0, fixed 2.16.5 | 2.16.5 | 2023-11-16 |
