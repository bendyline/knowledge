---
id: "ghsa-package-pypi-restrictedpython-6b924b01"
title: "RestrictedPython"
aliases:
  - "PyPI/RestrictedPython"
  - "RestrictedPython (PyPI)"
  - "pkg:pypi/RestrictedPython"
ghsaPackage:
  ecosystem: "PyPI"
  name: "RestrictedPython"
  advisories: 8
  high: 8
  latest: "2026-09-17"
---

# RestrictedPython

Security advisories reviewed by GitHub for the PyPI package RestrictedPython: 8 advisories (8 high), most recently published 2026-09-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=RestrictedPython>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hp3v-5vw7-fx9w](https://github.com/advisories/GHSA-hp3v-5vw7-fx9w) (CVE-2026-76825) | HIGH | RestrictedPython vulnerable to sandbox escape via string.Formatter field resolution | introduced 0, fixed 8.4 | 8.4 | 2026-09-17 |
| [GHSA-ffg3-p8fm-mjx2](https://github.com/advisories/GHSA-ffg3-p8fm-mjx2) (CVE-2026-55830) | HIGH | RestrictedPython guard hooks can be shadowed via positional-only arguments | introduced 0, fixed 8.3 | 8.3 | 2026-08-28 |
| [GHSA-gmj9-h825-chq2](https://github.com/advisories/GHSA-gmj9-h825-chq2) (CVE-2025-22153) | HIGH | try/except\* clauses could allow bypass RestrictedPython via type confusion bug in the CPython interpreter | introduced 6.0, fixed 8.0 | 8.0 | 2025-01-23 |
| [GHSA-5rfv-66g4-jr8h](https://github.com/advisories/GHSA-5rfv-66g4-jr8h) (CVE-2024-47532) | HIGH | RestrictedPython information leakage via \`AttributeError.obj\` and the \`string\` module | introduced 0, fixed 7.3 | 7.3 | 2024-09-30 |
| [GHSA-xjw2-6jm9-rf67](https://github.com/advisories/GHSA-xjw2-6jm9-rf67) (CVE-2023-41039) | HIGH | Sandbox escape via various forms of "format". | introduced 0, fixed 5.4 | 5.4 | 2023-08-30 |
| [GHSA-xjw2-6jm9-rf67](https://github.com/advisories/GHSA-xjw2-6jm9-rf67) (CVE-2023-41039) | HIGH | Sandbox escape via various forms of "format". | introduced 6.0, fixed 6.2 | 6.2 | 2023-08-30 |
| [GHSA-wqc8-x2pr-7jqh](https://github.com/advisories/GHSA-wqc8-x2pr-7jqh) (CVE-2023-37271) | HIGH | RestrictedPython vulnerable to arbitrary code execution via stack frame sandbox escape | introduced 0, fixed 5.3 | 5.3 | 2023-07-10 |
| [GHSA-wqc8-x2pr-7jqh](https://github.com/advisories/GHSA-wqc8-x2pr-7jqh) (CVE-2023-37271) | HIGH | RestrictedPython vulnerable to arbitrary code execution via stack frame sandbox escape | introduced 6.0a1.dev0, fixed 6.1 | 6.1 | 2023-07-10 |
