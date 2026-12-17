---
id: "ghsa-package-pypi-langflow-base"
title: "langflow-base"
aliases:
  - "PyPI/langflow-base"
  - "langflow-base (PyPI)"
  - "pkg:pypi/langflow-base"
ghsaPackage:
  ecosystem: "PyPI"
  name: "langflow-base"
  advisories: 8
  critical: 2
  moderate: 3
  high: 3
  latest: "2026-10-07"
---

# langflow-base

Security advisories reviewed by GitHub for the PyPI package langflow-base: 8 advisories (2 critical, 3 high, 3 moderate), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=langflow-base>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w794-rj3p-xv45](../../2026/10/GHSA-w794-rj3p-xv45.md) (CVE-2026-105697) | CRITICAL | Langflow: OS command injection (RCE) via arbitrary command in MCP stdio server configuration | introduced 0.1.2, fixed 0.10.3 | 0.10.3 | 2026-10-07 |
| [GHSA-gh98-4phw-6fmw](https://github.com/advisories/GHSA-gh98-4phw-6fmw) (CVE-2026-105698) | MODERATE | Langflow : Cross-user flow access and vertex execution via deprecated /api/v1/build/\{flow_id\}/vertices endpoints | introduced 0, fixed 0.10.1 | 0.10.1 | 2026-10-07 |
| [GHSA-j8f7-x8jm-wmm4](https://github.com/advisories/GHSA-j8f7-x8jm-wmm4) | MODERATE | Langflow: SSRF in URL-taking components (protection disabled by default / warn-only, not applied to RSS, SearXNG, Web Search, Home Assistant, Glean, Docling) | introduced 0, fixed 0.10.3 | 0.10.3 | 2026-10-06 |
| [GHSA-vvfc-fp59-m92g](https://github.com/advisories/GHSA-vvfc-fp59-m92g) (CVE-2026-6596) | MODERATE | Langflow: DoS Through Lack of File Size Restriction via Deprecated Unauthenticated File Upload API | introduced 0, fixed 0.9.1 | 0.9.1 | 2026-04-20 |
| [GHSA-8c4j-f57c-35cf](https://github.com/advisories/GHSA-8c4j-f57c-35cf) (CVE-2026-34046) | HIGH | Langflow: Authenticated Users Can Read, Modify, and Delete Any Flow via Missing Ownership Check | introduced 0, fixed 0.5.1 | 0.5.1 | 2026-03-27 |
| [GHSA-c5cp-vx83-jhqx](https://github.com/advisories/GHSA-c5cp-vx83-jhqx) (CVE-2026-21445) | HIGH | Langflow Missing Authentication on Critical API Endpoints | introduced 0, fixed 0.7.1 | 0.7.1 | 2026-01-02 |
| [GHSA-4gv9-mp8m-592r](https://github.com/advisories/GHSA-4gv9-mp8m-592r) (CVE-2025-57760) | HIGH | Langflow Vulnerable to Privilege Escalation via CLI Superuser Creation (Post-RCE) | introduced 0, fixed 0.5.1 | 0.5.1 | 2025-08-25 |
| [GHSA-rvqx-wpfh-mfx7](https://github.com/advisories/GHSA-rvqx-wpfh-mfx7) (CVE-2025-3248) (known exploited: [CVE-2025-3248](../../../kev/2025/CVE-2025-3248.md)) | CRITICAL | Langflow Unauth RCE | introduced 0, fixed 0.3.0 | 0.3.0 | 2025-06-17 |
