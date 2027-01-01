---
id: "ghsa-package-pypi-virtualenv"
title: "virtualenv"
aliases:
  - "PyPI/virtualenv"
  - "virtualenv (PyPI)"
  - "pkg:pypi/virtualenv"
ghsaPackage:
  ecosystem: "PyPI"
  name: "virtualenv"
  advisories: 24
  moderate: 9
  low: 3
  high: 12
  latest: "2026-10-23"
---

# virtualenv

Security advisories reviewed by GitHub for the PyPI package virtualenv: 24 advisories (12 high, 9 moderate, 3 low), most recently published 2026-10-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=virtualenv>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4f8h-vr72-p32c](https://github.com/advisories/GHSA-4f8h-vr72-p32c) (CVE-2026-113713) | MODERATE | virtualenv: Temporary app-data can leave dangling seed package links | introduced 21.14.8, fixed 21.14.10 | 21.14.10 | 2026-10-23 |
| [GHSA-cx28-75q4-x26q](https://github.com/advisories/GHSA-cx28-75q4-x26q) (CVE-2026-113717) | LOW | virtualenv: Pip seeding with download omits wheel digest verification | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-23 |
| [GHSA-494p-63j8-28p3](https://github.com/advisories/GHSA-494p-63j8-28p3) (CVE-2026-113714) | LOW | virtualenv: Downloaded wheel selection and caching precede verification | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-23 |
| [GHSA-394h-qwmc-48pf](../../2026/10/GHSA-394h-qwmc-48pf.md) (CVE-2026-113718) | HIGH | virtualenv: Xonsh activation literals depend on the script decoding codec | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-23 |
| [GHSA-fc2g-4w5p-6whm](https://github.com/advisories/GHSA-fc2g-4w5p-6whm) (CVE-2026-113720) | MODERATE | virtualenv: Seeded files retain permissions from an older cache | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-23 |
| [GHSA-6w3r-xr62-4xcp](../../2026/10/GHSA-6w3r-xr62-4xcp.md) (CVE-2026-113723) | HIGH | virtualenv: Bash prompt values can change meaning under older compatibility modes | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-23 |
| [GHSA-qmx5-4p3x-wvqf](https://github.com/advisories/GHSA-qmx5-4p3x-wvqf) (CVE-2026-113715) | LOW | virtualenv: Venv configuration readback can reinterpret path boundaries | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-23 |
| [GHSA-hhxq-47xx-j5xx](https://github.com/advisories/GHSA-hhxq-47xx-j5xx) (CVE-2026-113719) | MODERATE | virtualenv: Seed replacement does not contain metadata deletion paths | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-23 |
| [GHSA-cx6f-vjhg-g3cc](../../2026/10/GHSA-cx6f-vjhg-g3cc.md) (CVE-2026-115586) | HIGH | virtualenv: Bash activator leaves the --prompt value unescaped in PS1 when promptvars is off, so prompt expansion later executes it (regression in 21.14.9) | introduced 21.14.9, fixed 21.14.13 | 21.14.13 | 2026-10-23 |
| [GHSA-558c-9hv2-4prj](https://github.com/advisories/GHSA-558c-9hv2-4prj) (CVE-2026-113721) | MODERATE | virtualenv: Generated files can follow existing destination links | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-22 |
| [GHSA-cw65-gx24-rc82](https://github.com/advisories/GHSA-cw65-gx24-rc82) (CVE-2026-113716) | MODERATE | virtualenv: Builtin creation follows linked environment directories | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-21 |
| [GHSA-43mp-35q3-x3fq](https://github.com/advisories/GHSA-43mp-35q3-x3fq) (CVE-2026-113724) | MODERATE | virtualenv: Deletion recovery can change a symlink target's mode | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-21 |
| [GHSA-c978-59m8-c77v](../../2026/10/GHSA-c978-59m8-c77v.md) (CVE-2026-113722) | HIGH | virtualenv: Generated POSIX console launchers interpret destination paths as shell syntax | introduced 0, fixed 21.14.9 | 21.14.9 | 2026-10-21 |
| [GHSA-vxj4-q4g9-crj7](../../2026/10/GHSA-vxj4-q4g9-crj7.md) (CVE-2026-113725) | HIGH | virtualenv bash activate runs commands from an environment name with a backslash before \$ | introduced 0, fixed 21.14.7 | 21.14.7 | 2026-10-21 |
| [GHSA-5vjq-rrrf-7h2q](../../2026/10/GHSA-5vjq-rrrf-7h2q.md) (CVE-2026-113726) | HIGH | virtualenv activate runs commands from the environment name in zsh with PROMPT_SUBST | introduced 0, fixed 21.14.4 | 21.14.4 | 2026-10-21 |
| [GHSA-c947-3pg5-gm8q](../../2026/10/GHSA-c947-3pg5-gm8q.md) (CVE-2026-113732) | HIGH | virtualenv activate.fish runs commands from a path or prompt with a backslash before a quote | introduced 0, fixed 21.14.2 | 21.14.2 | 2026-10-21 |
| [GHSA-8rjx-v5ww-45pp](../../2026/10/GHSA-8rjx-v5ww-45pp.md) (CVE-2026-113776) | HIGH | virtualenv activation scripts run code from a path that contains a placeholder name | introduced 20.26.6, fixed 21.14.2 | 21.14.2 | 2026-10-21 |
| [GHSA-p58f-9548-mpm2](https://github.com/advisories/GHSA-p58f-9548-mpm2) (CVE-2026-102925) | HIGH | virtualenv bash and fish activation scripts execute commands embedded in paths | introduced 0, fixed 21.7.13 | 21.7.13 | 2026-10-01 |
| [GHSA-x78j-v8h9-3j2q](https://github.com/advisories/GHSA-x78j-v8h9-3j2q) (CVE-2026-102937) | HIGH | virtualenv: Command injection via --prompt in activate.bat (batch activator) | introduced 0, fixed 21.7.12 | 21.7.12 | 2026-10-01 |
| [GHSA-94p9-xgh2-xp45](https://github.com/advisories/GHSA-94p9-xgh2-xp45) (CVE-2026-102930) | HIGH | virtualenv: Downloaded seed wheels (pip/setuptools) are not integrity-checked before use | introduced 0, fixed 21.7.12 | 21.7.12 | 2026-09-30 |
| [GHSA-9h9j-4vrj-gf7g](https://github.com/advisories/GHSA-9h9j-4vrj-gf7g) (CVE-2026-102938) | MODERATE | virtualenv writes prompt values into pyvenv.cfg without sanitizing line boundaries, allowing configuration injection | introduced 0, fixed 21.7.11 | 21.7.11 | 2026-09-30 |
| [GHSA-597g-3phw-6986](https://github.com/advisories/GHSA-597g-3phw-6986) (CVE-2026-22702) | MODERATE | virtualenv Has TOCTOU Vulnerabilities in Directory Creation | introduced 0, fixed 20.36.1 | 20.36.1 | 2026-01-13 |
| [GHSA-rqc4-2hc7-8c8v](https://github.com/advisories/GHSA-rqc4-2hc7-8c8v) (CVE-2024-53899) | HIGH | virtualenv allows command injection through activation scripts for a virtual environment | introduced 0, fixed 20.26.6 | 20.26.6 | 2024-11-24 |
| [GHSA-3jhc-wjqf-5f2c](https://github.com/advisories/GHSA-3jhc-wjqf-5f2c) (CVE-2011-4617) | MODERATE | Virtualenv Allows Symlink Attack on /tmp/ | introduced 0, fixed 1.5 | 1.5 | 2022-05-17 |
