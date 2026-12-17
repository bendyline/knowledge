---
id: "ghsa-package-pypi-mcp-contextforge-gateway"
title: "mcp-contextforge-gateway"
aliases:
  - "PyPI/mcp-contextforge-gateway"
  - "mcp-contextforge-gateway (PyPI)"
  - "pkg:pypi/mcp-contextforge-gateway"
ghsaPackage:
  ecosystem: "PyPI"
  name: "mcp-contextforge-gateway"
  advisories: 3
  high: 1
  critical: 1
  moderate: 1
  latest: "2026-08-25"
---

# mcp-contextforge-gateway

Security advisories reviewed by GitHub for the PyPI package mcp-contextforge-gateway: 3 advisories (1 critical, 1 high, 1 moderate), most recently published 2026-08-25. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=mcp-contextforge-gateway>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vwf3-4xxj-qg6h](https://github.com/advisories/GHSA-vwf3-4xxj-qg6h) | HIGH | mcp-contextforge-gateway has Server-Side Template Injection (SSTI) leading to Remote Code Execution in \`PromptService.\_render_template\` via unsandboxed Jinja2 Environment | introduced 0, fixed 1.0.0 | 1.0.0 | 2026-08-25 |
| [GHSA-xm98-3vcf-fph7](https://github.com/advisories/GHSA-xm98-3vcf-fph7) (CVE-2026-53710) | CRITICAL | mcp-contextforge-gateway has RestrictedPython sandbox bypass via getattr builtin in python_sandbox_server | introduced 0, fixed 1.0.2 | 1.0.2 | 2026-08-24 |
| [GHSA-9hgc-g3w5-67cm](https://github.com/advisories/GHSA-9hgc-g3w5-67cm) (CVE-2026-53708) | MODERATE | ContextForge: DNS TOCTOU race condition causes SSRF protection bypass (\`/admin/gateways/test\`) | introduced 0, fixed 1.0.3 | 1.0.3 | 2026-08-14 |
