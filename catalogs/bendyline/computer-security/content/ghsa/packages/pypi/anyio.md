---
id: "ghsa-package-pypi-anyio"
title: "anyio"
aliases:
  - "PyPI/anyio"
  - "anyio (PyPI)"
  - "pkg:pypi/anyio"
ghsaPackage:
  ecosystem: "PyPI"
  name: "anyio"
  advisories: 3
  high: 1
  critical: 1
  moderate: 1
  latest: "2026-09-18"
---

# anyio

Security advisories reviewed by GitHub for the PyPI package anyio: 3 advisories (1 critical, 1 high, 1 moderate), most recently published 2026-09-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=anyio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3w57-8xmc-8v26](https://github.com/advisories/GHSA-3w57-8xmc-8v26) (CVE-2026-63349) | HIGH | AnyIO run_process/open_process ignores extra_groups and can retain parent supplementary groups | introduced 4.14.0, fixed 4.14.2 | 4.14.2 | 2026-09-18 |
| [GHSA-82r6-8w77-94w6](https://github.com/advisories/GHSA-82r6-8w77-94w6) (CVE-2026-63374) | CRITICAL | AnyIO: TLSStream IDNA 2003 host name encoding enables potential TLS certificate spoofing | introduced 0, fixed 4.14.2 | 4.14.2 | 2026-09-18 |
| [GHSA-5p39-cfhj-2xmp](https://github.com/advisories/GHSA-5p39-cfhj-2xmp) (CVE-2026-64847) | MODERATE | AnyIO process-pool workers can block indefinitely on undrained stderr | introduced 0, fixed 4.14.2 | 4.14.2 | 2026-09-18 |
