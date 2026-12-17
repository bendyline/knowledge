---
id: "ghsa-package-pypi-fastapi-code-generator"
title: "fastapi-code-generator"
aliases:
  - "PyPI/fastapi-code-generator"
  - "fastapi-code-generator (PyPI)"
  - "pkg:pypi/fastapi-code-generator"
ghsaPackage:
  ecosystem: "PyPI"
  name: "fastapi-code-generator"
  advisories: 3
  critical: 3
  latest: "2026-11-09"
---

# fastapi-code-generator

Security advisories reviewed by GitHub for the PyPI package fastapi-code-generator: 3 advisories (3 critical), most recently published 2026-11-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=fastapi-code-generator>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-p2mm-64f6-gmpp](../../2026/11/GHSA-p2mm-64f6-gmpp.md) (CVE-2026-63471) | CRITICAL | fastapi-code-generator: Import-time RCE via route path -\> unescaped @app.get('...') decorator | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-11-09 |
| [GHSA-6xmv-cjr5-w3q8](../../2026/11/GHSA-6xmv-cjr5-w3q8.md) (CVE-2026-63469) | CRITICAL | fastapi-code-generator: Import-time RCE via response status-code key -\> unescaped @app.get(..., responses=\{...\}) dict | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-11-09 |
| [GHSA-h667-4jj2-cgv4](../../2026/11/GHSA-h667-4jj2-cgv4.md) (CVE-2026-63470) | CRITICAL | fastapi-code-generator: Call-time RCE via operation summary -\> unescaped route-handler docstring | introduced 0, fixed 0.8.1 | 0.8.1 | 2026-11-09 |
