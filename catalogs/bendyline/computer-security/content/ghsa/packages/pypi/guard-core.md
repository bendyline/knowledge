---
id: "ghsa-package-pypi-guard-core"
title: "guard-core"
aliases:
  - "PyPI/guard-core"
  - "guard-core (PyPI)"
  - "pkg:pypi/guard-core"
ghsaPackage:
  ecosystem: "PyPI"
  name: "guard-core"
  advisories: 3
  moderate: 1
  low: 1
  high: 1
  latest: "2026-11-19"
---

# guard-core

Security advisories reviewed by GitHub for the PyPI package guard-core: 3 advisories (1 high, 1 moderate, 1 low), most recently published 2026-11-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=guard-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gm9r-hvc9-96gv](https://github.com/advisories/GHSA-gm9r-hvc9-96gv) (CVE-2026-129304) | MODERATE | Guard Core: Unvalidated X-Forwarded-For-derived string used as a Redis key component and interpolated into a KEYS glob pattern | introduced 1.0.0, fixed 3.13.0 | 3.13.0 | 2026-11-19 |
| [GHSA-w7wg-6q7v-44f2](https://github.com/advisories/GHSA-w7wg-6q7v-44f2) (CVE-2026-129303) | LOW | Guard Core: Whitespace-collapse preprocessing permanently disables the CRLF-anchored http-splitting and command-injection detectors in the default detection mode | introduced 1.0.0, fixed 3.13.0 | 3.13.0 | 2026-11-19 |
| [GHSA-r7hm-rjvg-xx7j](../../2026/11/GHSA-r7hm-rjvg-xx7j.md) (CVE-2026-129302) | HIGH | Guard Core: Quadratic ReDoS in built-in detection pattern freezes the event loop with a single request | introduced 3.5.0, fixed 3.13.0 | 3.13.0 | 2026-11-19 |
