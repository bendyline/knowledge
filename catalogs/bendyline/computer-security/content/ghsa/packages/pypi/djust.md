---
id: "ghsa-package-pypi-djust"
title: "djust"
aliases:
  - "PyPI/djust"
  - "djust (PyPI)"
  - "pkg:pypi/djust"
ghsaPackage:
  ecosystem: "PyPI"
  name: "djust"
  advisories: 20
  low: 4
  high: 12
  moderate: 3
  critical: 1
  latest: "2026-10-21"
---

# djust

Security advisories reviewed by GitHub for the PyPI package djust: 20 advisories (1 critical, 12 high, 3 moderate, 4 low), most recently published 2026-10-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=djust>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-r57g-mc79-8hj2](https://github.com/advisories/GHSA-r57g-mc79-8hj2) (CVE-2026-113731) | LOW | djust: Arbitrary absolute-path file read in the find_handlers_for_template MCP tool | introduced 0.9.0, fixed 1.0.10 | 1.0.10 | 2026-10-21 |
| [GHSA-r57g-mc79-8hj2](https://github.com/advisories/GHSA-r57g-mc79-8hj2) (CVE-2026-113731) | LOW | djust: Arbitrary absolute-path file read in the find_handlers_for_template MCP tool | introduced 1.1.0, fixed 1.1.7 | 1.1.7 | 2026-10-21 |
| [GHSA-r57g-mc79-8hj2](https://github.com/advisories/GHSA-r57g-mc79-8hj2) (CVE-2026-113731) | LOW | djust: Arbitrary absolute-path file read in the find_handlers_for_template MCP tool | introduced 1.2.0.dev0, fixed 1.2.4 | 1.2.4 | 2026-10-21 |
| [GHSA-r57g-mc79-8hj2](https://github.com/advisories/GHSA-r57g-mc79-8hj2) (CVE-2026-113731) | LOW | djust: Arbitrary absolute-path file read in the find_handlers_for_template MCP tool | introduced 1.3.0.dev0, fixed 1.3.0rc8 | 1.3.0rc8 | 2026-10-21 |
| [GHSA-xjw9-38cr-6372](../../2026/09/GHSA-xjw9-38cr-6372.md) (CVE-2026-125112) | HIGH | djust: A template binding inherits a context safety grant it never earned (XSS) | introduced 0, fixed 1.0.10 | 1.0.10 | 2026-09-17 |
| [GHSA-xjw9-38cr-6372](../../2026/09/GHSA-xjw9-38cr-6372.md) (CVE-2026-125112) | HIGH | djust: A template binding inherits a context safety grant it never earned (XSS) | introduced 1.1.0, fixed 1.1.2 | 1.1.2 | 2026-09-17 |
| [GHSA-9395-2g46-rj3f](../../2026/09/GHSA-9395-2g46-rj3f.md) | HIGH | djust: Six template-layer defects emit attacker-controlled markup unescaped (XSS) | introduced 0, fixed 1.1.1 | 1.1.1 | 2026-09-17 |
| [GHSA-7prp-2623-8g45](../../2026/09/GHSA-7prp-2623-8g45.md) (CVE-2026-61599) | HIGH | djust has an unauthenticated arbitrary module import via the WebSocket/SSE view-mount path | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-v9rj-xjfv-xj9r](https://github.com/advisories/GHSA-v9rj-xjfv-xj9r) (CVE-2026-61589) | MODERATE | djust: WebSocket/runtime reconstructed request omits the client Host, causing host/subdomain TenantResolvers to misresolve the tenant on the live path | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-c7c5-5j6r-q957](../../2026/09/GHSA-c7c5-5j6r-q957.md) (CVE-2026-61596) | HIGH | djust has broken object-level access control (IDOR) | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-pvg3-6q9j-mj3x](https://github.com/advisories/GHSA-pvg3-6q9j-mj3x) (CVE-2026-61588) | MODERATE | djust's Django model serialization has no sensitive-field denylist: password hashes, privilege flags, and PII on a public view attribute are sent to the client | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-xhhm-f6hp-2qwj](../../2026/09/GHSA-xhhm-f6hp-2qwj.md) (CVE-2026-61594) | CRITICAL | djust has an authorization bypass on the WebSocket/SSE mount path | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-c67v-vqrp-m5wj](../../2026/09/GHSA-c67v-vqrp-m5wj.md) (CVE-2026-61591) | HIGH | djust: Unsigned client state snapshot is restored as trusted view state (privilege escalation / state injection) | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-f795-p5jw-j6g2](../../2026/09/GHSA-f795-p5jw-j6g2.md) (CVE-2026-61592) | HIGH | djust: SSE sessions are not bound to the authenticated user; the client-chosen session_id is the sole authorization capability (session hijack) | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-4mf4-73j6-mvrw](https://github.com/advisories/GHSA-4mf4-73j6-mvrw) (CVE-2026-61597) | MODERATE | djust is vulnerable to stored/reflected XSS via javascript: URLs in built-in component template tags | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-pg97-jvmf-qfvc](../../2026/09/GHSA-pg97-jvmf-qfvc.md) (CVE-2026-61593) | HIGH | djust has Cross-Site Request Forgery on the Server-Sent-Events transport: a cross-origin page can drive a victim-authenticated SSE session | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-3492-cvg7-9mr2](../../2026/09/GHSA-3492-cvg7-9mr2.md) (CVE-2026-61595) | HIGH | djust: Multi-tenant isolation fails open on the WebSocket/SSE path, disclosing other tenants' data | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-cc7c-9jff-58wj](../../2026/09/GHSA-cc7c-9jff-58wj.md) (CVE-2026-61598) | HIGH | djust: Client mass-assignment of arbitrary view attributes via the default dj-model update_model handler | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-8g2f-g3gq-5rjv](../../2026/09/GHSA-8g2f-g3gq-5rjv.md) (CVE-2026-61590) | HIGH | djust's observability endpoints are network-exposed: the localhost gate is an opt-in middleware the docs omit, and the views enforce only DEBUG | introduced 0, fixed 1.0.7 | 1.0.7 | 2026-09-16 |
| [GHSA-xx4j-w367-7247](https://github.com/advisories/GHSA-xx4j-w367-7247) (CVE-2026-55571) | HIGH | djust authentication bypass: a login_required / on_mount LiveView mount redirect does not close the WebSocket, allowing an unauthenticated client to dispatch event-handler calls | introduced 0, fixed 1.0.4 | 1.0.4 | 2026-08-25 |
