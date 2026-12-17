---
id: "ghsa-package-pypi-fickling"
title: "fickling"
aliases:
  - "PyPI/fickling"
  - "fickling (PyPI)"
  - "pkg:pypi/fickling"
ghsaPackage:
  ecosystem: "PyPI"
  name: "fickling"
  advisories: 18
  high: 14
  moderate: 3
  low: 1
  latest: "2026-12-03"
---

# fickling

Security advisories reviewed by GitHub for the PyPI package fickling: 18 advisories (14 high, 3 moderate, 1 low), most recently published 2026-12-03. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=fickling>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m6fh-58r7-x697](../../2026/12/GHSA-m6fh-58r7-x697.md) (CVE-2026-14534) | HIGH | Fickling safety checks can miss dangerous standard-library imports | introduced 0, fixed 0.1.11 | 0.1.11 | 2026-12-03 |
| [GHSA-cffv-grgg-g429](../../2026/12/GHSA-cffv-grgg-g429.md) (CVE-2026-14535) | HIGH | Fickling MLAllowlist analysis can miss non-allowlisted imports | introduced 0.1.4, fixed 0.1.12 | 0.1.12 | 2026-12-03 |
| [GHSA-mgx3-9w7v-8674](https://github.com/advisories/GHSA-mgx3-9w7v-8674) (withdrawn) | HIGH | Duplicate Advisory: Fickling MLAllowlist analysis can miss non-allowlisted imports | introduced 0.1.4, fixed 0.1.12 | 0.1.12 | 2026-07-04 |
| [GHSA-v8cr-9jrc-fwf9](https://github.com/advisories/GHSA-v8cr-9jrc-fwf9) (withdrawn) | HIGH | Duplicate Advisory: Fickling safety checks can miss dangerous standard-library imports | introduced 0, fixed 0.1.11 | 0.1.11 | 2026-07-04 |
| [GHSA-5cxw-w2xg-2m8h](https://github.com/advisories/GHSA-5cxw-w2xg-2m8h) | MODERATE | fickling's \`platform\` module subprocess invocation evades \`check_safety()\` with \`LIKELY_SAFE\` | introduced 0, fixed 0.1.10 | 0.1.10 | 2026-03-13 |
| [GHSA-r48f-3986-4f9c](https://github.com/advisories/GHSA-r48f-3986-4f9c) | MODERATE | fickling modules linecache, difflib and gc are missing from the unsafe modules blocklist | introduced 0, fixed 0.1.10 | 0.1.10 | 2026-03-13 |
| [GHSA-5hwf-rc88-82xm](https://github.com/advisories/GHSA-5hwf-rc88-82xm) | HIGH | Fickling missing RCE-capable modules in UNSAFE_IMPORTS | introduced 0, fixed 0.1.9 | 0.1.9 | 2026-03-04 |
| [GHSA-wccx-j62j-r448](https://github.com/advisories/GHSA-wccx-j62j-r448) | HIGH | Fickling has \`always_check_safety()\` bypass: pickle.loads and \_pickle.loads remain unhooked | introduced 0, fixed 0.1.9 | 0.1.9 | 2026-03-04 |
| [GHSA-mhc9-48gj-9gp3](https://github.com/advisories/GHSA-mhc9-48gj-9gp3) | MODERATE | Fickling has safety check bypass via REDUCE+BUILD opcode sequence | introduced 0, fixed 0.1.8 | 0.1.8 | 2026-02-25 |
| [GHSA-mxhj-88fx-4pcv](https://github.com/advisories/GHSA-mxhj-88fx-4pcv) | HIGH | Fickling: OBJ opcode call invisibility bypasses all safety checks | introduced 0, fixed 0.1.8 | 0.1.8 | 2026-02-24 |
| [GHSA-83pf-v6qq-pwmr](https://github.com/advisories/GHSA-83pf-v6qq-pwmr) | LOW | Fickling has a detection bypass via stdlib network-protocol constructors | introduced 0, fixed 0.1.8 | 0.1.8 | 2026-02-20 |
| [GHSA-h4rm-mm56-xf63](https://github.com/advisories/GHSA-h4rm-mm56-xf63) (CVE-2026-22612) | HIGH | Fickling vulnerable to detection bypass due to "builtins" blindness | introduced 0, fixed 0.1.7 | 0.1.7 | 2026-01-09 |
| [GHSA-q5qq-mvfm-j35x](https://github.com/advisories/GHSA-q5qq-mvfm-j35x) (CVE-2026-22609) | HIGH | Fickling has Static Analysis Bypass via Incomplete Dangerous Module Blocklist | introduced 0, fixed 0.1.7 | 0.1.7 | 2026-01-09 |
| [GHSA-5hvc-6wx8-mvv4](https://github.com/advisories/GHSA-5hvc-6wx8-mvv4) (CVE-2026-22608) | HIGH | Fickling vulnerable to use of ctypes and pydoc gadget chain to bypass detection | introduced 0, fixed 0.1.7 | 0.1.7 | 2026-01-09 |
| [GHSA-p523-jq9w-64x9](https://github.com/advisories/GHSA-p523-jq9w-64x9) (CVE-2026-22607) | HIGH | Fickling Blocklist Bypass: cProfile.run() | introduced 0, fixed 0.1.7 | 0.1.7 | 2026-01-09 |
| [GHSA-wfq2-52f7-7qvj](https://github.com/advisories/GHSA-wfq2-52f7-7qvj) (CVE-2026-22606) | HIGH | Fickling has a bypass via runpy.run_path() and runpy.run_module() | introduced 0, fixed 0.1.7 | 0.1.7 | 2026-01-09 |
| [GHSA-r7v6-mfhq-g3m2](https://github.com/advisories/GHSA-r7v6-mfhq-g3m2) (CVE-2025-67748) | HIGH | Fickling has Code Injection vulnerability via pty.spawn() | introduced 0, fixed 0.1.6 | 0.1.6 | 2025-12-15 |
| [GHSA-565g-hwwr-4pp3](https://github.com/advisories/GHSA-565g-hwwr-4pp3) (CVE-2025-67747) | HIGH | Fickling has missing detection for marshal.loads and types.FunctionType in unsafe modules list | introduced 0, fixed 0.1.6 | 0.1.6 | 2025-12-15 |
