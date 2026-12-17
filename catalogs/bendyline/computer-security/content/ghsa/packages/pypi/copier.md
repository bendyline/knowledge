---
id: "ghsa-package-pypi-copier"
title: "copier"
aliases:
  - "PyPI/copier"
  - "copier (PyPI)"
  - "pkg:pypi/copier"
ghsaPackage:
  ecosystem: "PyPI"
  name: "copier"
  advisories: 7
  high: 2
  moderate: 5
  latest: "2026-08-19"
---

# copier

Security advisories reviewed by GitHub for the PyPI package copier: 7 advisories (2 high, 5 moderate), most recently published 2026-08-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=copier>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-9gmc-jqmh-3rvm](https://github.com/advisories/GHSA-9gmc-jqmh-3rvm) (CVE-2026-53951) | HIGH | Copier has a trust-prefix bypass via path traversal that runs tasks unprompted | introduced 9.5.0, fixed 9.15.2 | 9.15.2 | 2026-08-19 |
| [GHSA-hgjq-p8cr-gg4h](https://github.com/advisories/GHSA-hgjq-p8cr-gg4h) (CVE-2026-34730) | MODERATE | Copier \`\_external_data\` allows path traversal and absolute-path local file read without unsafe mode | introduced 0, fixed 9.14.1 | 9.14.1 | 2026-04-01 |
| [GHSA-85v3-4m8g-hrh6](https://github.com/advisories/GHSA-85v3-4m8g-hrh6) (CVE-2026-34726) | MODERATE | Copier \`\_subdirectory\` allows template root escape via parent-directory traversal | introduced 0, fixed 9.14.1 | 9.14.1 | 2026-04-01 |
| [GHSA-4fqp-r85r-hxqh](https://github.com/advisories/GHSA-4fqp-r85r-hxqh) (CVE-2026-23986) | MODERATE | Copier safe template has arbitrary filesystem write access via directory symlinks when \_preserve_symlinks: true | introduced 0, fixed 9.11.2 | 9.11.2 | 2026-01-21 |
| [GHSA-xjhm-gp88-8pfx](https://github.com/advisories/GHSA-xjhm-gp88-8pfx) (CVE-2026-23968) | MODERATE | Copier safe template has arbitrary filesystem read access via symlinks when \_preserve_symlinks: false | introduced 0, fixed 9.11.2 | 9.11.2 | 2026-01-21 |
| [GHSA-p7q8-grrj-3m8w](https://github.com/advisories/GHSA-p7q8-grrj-3m8w) (CVE-2025-55214) | MODERATE | Copier's safe template has filesystem write access outside destination path | introduced 7.1.0, fixed 9.9.1 | 9.9.1 | 2025-08-18 |
| [GHSA-3xw7-v6cj-5q8h](https://github.com/advisories/GHSA-3xw7-v6cj-5q8h) (CVE-2025-55201) | HIGH | Copier's safe template has arbitrary filesystem read/write access | introduced 0, fixed 9.9.1 | 9.9.1 | 2025-08-18 |
