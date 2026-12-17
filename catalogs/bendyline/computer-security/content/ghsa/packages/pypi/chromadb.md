---
id: "ghsa-package-pypi-chromadb"
title: "chromadb"
aliases:
  - "PyPI/chromadb"
  - "chromadb (PyPI)"
  - "pkg:pypi/chromadb"
ghsaPackage:
  ecosystem: "PyPI"
  name: "chromadb"
  advisories: 4
  high: 2
  critical: 2
  latest: "2026-06-12"
---

# chromadb

Security advisories reviewed by GitHub for the PyPI package chromadb: 4 advisories (2 critical, 2 high), most recently published 2026-06-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=chromadb>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2wm9-hf6c-p5cr](https://github.com/advisories/GHSA-2wm9-hf6c-p5cr) (CVE-2026-45830) | HIGH | ChromaDB allows any authenticated users to arbitrarily read, write, update, or delete data in any tenant's collection | introduced 0.4.17, last_affected 1.5.9 |  | 2026-06-12 |
| [GHSA-36p7-vc44-83pf](https://github.com/advisories/GHSA-36p7-vc44-83pf) (CVE-2026-45833) | CRITICAL | ChromaDB has a code injection vulnerability | introduced 0.4.17, last_affected 1.5.9 |  | 2026-06-12 |
| [GHSA-xph7-9rjv-w5fr](https://github.com/advisories/GHSA-xph7-9rjv-w5fr) (CVE-2026-45831) | HIGH | ChromaDB's SimpleRBACAuthorizationProvider doesn't check which tenant, database, or collection a permission applies to | introduced 0.5.0, last_affected 1.5.9 |  | 2026-06-12 |
| [GHSA-f4j7-r4q5-qw2c](https://github.com/advisories/GHSA-f4j7-r4q5-qw2c) (CVE-2026-45829) | CRITICAL | ChromaDB Python project has a pre-authentication code injection vulnerability | introduced 1.0.0, last_affected 1.5.9 |  | 2026-05-18 |
