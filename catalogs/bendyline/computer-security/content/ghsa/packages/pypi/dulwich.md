---
id: "ghsa-package-pypi-dulwich"
title: "dulwich"
aliases:
  - "PyPI/dulwich"
  - "dulwich (PyPI)"
  - "pkg:pypi/dulwich"
ghsaPackage:
  ecosystem: "PyPI"
  name: "dulwich"
  advisories: 13
  high: 7
  moderate: 2
  low: 1
  critical: 3
  latest: "2026-10-02"
---

# dulwich

Security advisories reviewed by GitHub for the PyPI package dulwich: 13 advisories (3 critical, 7 high, 2 moderate, 1 low), most recently published 2026-10-02. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=dulwich>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8mcx-5rqc-vhmf](https://github.com/advisories/GHSA-8mcx-5rqc-vhmf) | HIGH | Dulwich: Arbitrary File Write (RCE) on Windows via Unvalidated Drive Letters in Tree Paths | introduced 0, fixed 1.2.9 | 1.2.9 | 2026-10-02 |
| [GHSA-35mr-4567-66vg](https://github.com/advisories/GHSA-35mr-4567-66vg) | MODERATE | Dulwich: Infinite Loop Denial of Service (DoS) in Packfile Object Resolution | introduced 0, fixed 1.2.9 | 1.2.9 | 2026-10-02 |
| [GHSA-8w8g-wq8h-fq33](https://github.com/advisories/GHSA-8w8g-wq8h-fq33) | HIGH | Dulwich: Symlink write-through in checkout(paths=\[\]) via raw os.open bypasses all symlink protections | introduced 0.24.0, fixed 1.2.8 | 1.2.8 | 2026-10-02 |
| [GHSA-5fqc-mrg8-w798](https://github.com/advisories/GHSA-5fqc-mrg8-w798) | HIGH | Dulwich: Symlink directory traversal in filter-branch index_filter via cross-commit state persistence | introduced 0.23.1, fixed 1.2.8 | 1.2.8 | 2026-10-02 |
| [GHSA-cm62-gvxx-vmxx](https://github.com/advisories/GHSA-cm62-gvxx-vmxx) | HIGH | Dulwich: Symlink directory traversal in stash pop allows arbitrary file write via intermediate directory symlinks | introduced 0.22.5, fixed 1.2.8 | 1.2.8 | 2026-10-02 |
| [GHSA-gfhv-vqv2-4544](https://github.com/advisories/GHSA-gfhv-vqv2-4544) (CVE-2026-52726) | HIGH | Dulwich's submodule path traversal in porcelain.submodule_update / porcelain.clone(recurse_submodules=True) yields RCE via attacker-dropped .git/hooks payload | introduced 0.23.2, fixed 1.2.5 | 1.2.5 | 2026-07-02 |
| [GHSA-xrvj-v92f-53gj](https://github.com/advisories/GHSA-xrvj-v92f-53gj) (CVE-2026-47734) | MODERATE | Dulwich has unbounded memory allocation in receive-pack from crafted thin packs | introduced 0.1.0, fixed 1.2.5 | 1.2.5 | 2026-06-08 |
| [GHSA-555p-6grf-mh7f](https://github.com/advisories/GHSA-555p-6grf-mh7f) (CVE-2026-47712) | LOW | Dulwich doesn't sanitize commit subjects in \`porcelain.format_patch\` | introduced 0.24.0, fixed 1.2.5 | 1.2.5 | 2026-06-08 |
| [GHSA-9277-mp7x-85jf](https://github.com/advisories/GHSA-9277-mp7x-85jf) (CVE-2026-42563) | HIGH | Dulwich Vulnerable to Command Injection via Merge Driver Path | introduced 0.24.0, fixed 1.2.5 | 1.2.5 | 2026-05-28 |
| [GHSA-897w-fcg9-f6xj](https://github.com/advisories/GHSA-897w-fcg9-f6xj) (CVE-2026-42305) | HIGH | Dulwich has an arbitrary file write via NTFS-hostile tree entries on Windows | introduced 0.10.0, fixed 1.2.5 | 1.2.5 | 2026-05-28 |
| [GHSA-vjjf-3rvg-gv3v](https://github.com/advisories/GHSA-vjjf-3rvg-gv3v) (CVE-2015-0838) | CRITICAL | Dulwich Buffer Overflow when handling pack files | introduced 0, fixed 0.9.9 | 0.9.9 | 2022-05-17 |
| [GHSA-4j5j-58j7-6c3w](https://github.com/advisories/GHSA-4j5j-58j7-6c3w) (CVE-2014-9706) | CRITICAL | Dulwich Arbitrary code execution via commit with directory path starting with .git | introduced 0, fixed 0.9.10 | 0.9.10 | 2022-05-17 |
| [GHSA-cwwh-4382-6fwr](https://github.com/advisories/GHSA-cwwh-4382-6fwr) (CVE-2017-16228) | CRITICAL | Dulwich RCE Vulnerability | introduced 0, fixed 0.18.5 | 0.18.5 | 2022-05-13 |
