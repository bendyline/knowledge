---
id: "ghsa-package-npm-enclave-vm"
title: "enclave-vm"
aliases:
  - "npm/enclave-vm"
  - "enclave-vm (npm)"
  - "pkg:npm/enclave-vm"
ghsaPackage:
  ecosystem: "npm"
  name: "enclave-vm"
  advisories: 4
  critical: 3
  moderate: 1
  latest: "2026-12-09"
---

# enclave-vm

Security advisories reviewed by GitHub for the npm package enclave-vm: 4 advisories (3 critical, 1 moderate), most recently published 2026-12-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=enclave-vm>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6mpw-63xj-mghh](../../2026/12/GHSA-6mpw-63xj-mghh.md) (CVE-2026-85283) | CRITICAL | Enclave: Sandbox Escape - return-value sanitizer leaks host callback via Proxy .map() | introduced 0, fixed 2.15.0 | 2.15.0 | 2026-12-09 |
| [GHSA-grmc-r8vw-226r](../../2026/12/GHSA-grmc-r8vw-226r.md) (CVE-2026-85282) | CRITICAL | Enclave: Sandbox Escape - callTool().then() leaks unwrapped host Promise | introduced 0, fixed 2.15.0 | 2.15.0 | 2026-12-09 |
| [GHSA-x39w-8vm5-5m3p](https://github.com/advisories/GHSA-x39w-8vm5-5m3p) (CVE-2026-25533) | MODERATE | Sandbox escape via infinite recursion and error objects | introduced 0, last_affected 2.7.0 |  | 2026-02-05 |
| [GHSA-7qm7-455j-5p63](https://github.com/advisories/GHSA-7qm7-455j-5p63) (CVE-2026-22686) | CRITICAL | enclave-vm Vulnerable to Sandbox Escape via Host Error Prototype Chain | introduced 0, fixed 2.7.0 | 2.7.0 | 2026-01-14 |
