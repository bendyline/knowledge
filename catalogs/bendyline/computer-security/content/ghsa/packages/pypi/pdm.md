---
id: "ghsa-package-pypi-pdm"
title: "pdm"
aliases:
  - "PyPI/pdm"
  - "pdm (PyPI)"
  - "pkg:pypi/pdm"
ghsaPackage:
  ecosystem: "PyPI"
  name: "pdm"
  advisories: 5
  high: 4
  moderate: 1
  latest: "2026-12-04"
---

# pdm

Security advisories reviewed by GitHub for the PyPI package pdm: 5 advisories (4 high, 1 moderate), most recently published 2026-12-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=pdm>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fv38-chg5-6pg2](../../2026/12/GHSA-fv38-chg5-6pg2.md) (CVE-2026-141547) | HIGH | PDM: A project pdm.toml can still set cache_dir, which brings back project-controlled plugin code at pdm startup | introduced 2.27.0, fixed 2.29.8 | 2.29.8 | 2026-12-04 |
| [GHSA-qq6c-99pv-prvf](https://github.com/advisories/GHSA-qq6c-99pv-prvf) (CVE-2026-47781) | HIGH | PDM: Project-Controlled \`.pdm-plugins\` Content Executes Before CLI Parsing | introduced 0, fixed 2.27.0 | 2.27.0 | 2026-06-11 |
| [GHSA-78v8-vpjp-cjqh](https://github.com/advisories/GHSA-78v8-vpjp-cjqh) (CVE-2026-47764) | HIGH | PDM wheel installation leads to Path Traversal via overridden write_to_fs | introduced 0, fixed 2.27.0 | 2.27.0 | 2026-06-10 |
| [GHSA-ghq2-5c67-fprm](https://github.com/advisories/GHSA-ghq2-5c67-fprm) (CVE-2026-47763) | MODERATE | PDM: Project-Local State and Config Writes Follow Symlinks | introduced 0, fixed 2.27.0 | 2.27.0 | 2026-06-10 |
| [GHSA-j44v-mmf2-xvm9](https://github.com/advisories/GHSA-j44v-mmf2-xvm9) (CVE-2023-45805) | HIGH | PDM Trojan Lockfile | introduced 0, last_affected 2.9.3 |  | 2023-10-20 |
