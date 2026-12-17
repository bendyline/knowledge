---
id: "ghsa-package-pypi-glances"
title: "glances"
aliases:
  - "PyPI/glances"
  - "glances (PyPI)"
  - "pkg:pypi/glances"
ghsaPackage:
  ecosystem: "PyPI"
  name: "glances"
  advisories: 12
  moderate: 4
  high: 8
  latest: "2026-08-17"
---

# glances

Security advisories reviewed by GitHub for the PyPI package glances: 12 advisories (8 high, 4 moderate), most recently published 2026-08-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=glances>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4h34-v6r8-mmjc](https://github.com/advisories/GHSA-4h34-v6r8-mmjc) (CVE-2026-68520) | MODERATE | Glances: as_dict_secure() Value-Level Bypass Leaks Credentials in URL Values via /api/4/config | introduced 0, fixed 4.5.6 | 4.5.6 | 2026-08-17 |
| [GHSA-59fj-m2j6-hcxh](https://github.com/advisories/GHSA-59fj-m2j6-hcxh) (CVE-2026-68519) | HIGH | Glances: \`--disable-config-exec\` does not cover on-alert action commands (incomplete fix of CVE-2026-53925) | introduced 0, fixed 4.5.6 | 4.5.6 | 2026-08-17 |
| [GHSA-73wf-9vmv-5pv9](https://github.com/advisories/GHSA-73wf-9vmv-5pv9) (CVE-2026-62982) | HIGH | Glances: Incomplete fix of CVE-2026-32608: action-template sanitizer is bypassed by nested stat values (process 'cmdline') → OS command injection | introduced 4.5.2, fixed 4.5.6 | 4.5.6 | 2026-08-17 |
| [GHSA-fp27-88fp-2phg](https://github.com/advisories/GHSA-fp27-88fp-2phg) (CVE-2026-68517) | MODERATE | Glances: REST API CORS Credentials Guard Uses Exact-Match Instead of Membership Test — Bypassed by Any Multi-Origin Allowlist Containing the Wildcard | introduced 0, fixed 4.5.6 | 4.5.6 | 2026-08-17 |
| [GHSA-qcpp-8x79-hhp3](https://github.com/advisories/GHSA-qcpp-8x79-hhp3) (CVE-2026-68518) | HIGH | Glances has a command injection bypass of action-template sanitizer via cross-field shell-operator reconstruction | introduced 0, fixed 4.5.6 | 4.5.6 | 2026-08-17 |
| [GHSA-3vwc-qwhc-3mj7](https://github.com/advisories/GHSA-3vwc-qwhc-3mj7) (CVE-2026-53925) | HIGH | Glances has arbitrary file write and command execution via \`secure_popen\` redirection and chaining operators in AMP command configuration | introduced 4.0.8, fixed 4.5.5 | 4.5.5 | 2026-06-23 |
| [GHSA-w856-8p3r-p338](https://github.com/advisories/GHSA-w856-8p3r-p338) (CVE-2026-46611) | MODERATE | Glances: XML-RPC Server Missing Host Header Validation Enables DNS Rebinding Attack | introduced 0, fixed 4.5.5 | 4.5.5 | 2026-06-22 |
| [GHSA-87qc-fj39-wccr](https://github.com/advisories/GHSA-87qc-fj39-wccr) (CVE-2026-46608) | HIGH | Glances: XML-RPC Multi-Origin CORS Configuration Silently Falls Back to Wildcard (Incomplete Fix for CVE-2026-33533) | introduced 0, fixed 4.5.5 | 4.5.5 | 2026-06-22 |
| [GHSA-9837-48hr-q32j](https://github.com/advisories/GHSA-9837-48hr-q32j) (CVE-2026-46607) | HIGH | Glances has Insecure Pickle Deserialization in its Version Cache that Leads to Arbitrary Code Execution | introduced 0, fixed 4.5.5 | 4.5.5 | 2026-06-22 |
| [GHSA-v5r2-qh84-fjx5](https://github.com/advisories/GHSA-v5r2-qh84-fjx5) (CVE-2026-46606) | HIGH | Glances is Vulnerable to Command Injection via KVM/QEMU VM Domain Names in glances/plugins/vms/engines/virsh.py | introduced 0, fixed 4.5.5 | 4.5.5 | 2026-06-22 |
| [GHSA-grp3-h8m8-45p7](https://github.com/advisories/GHSA-grp3-h8m8-45p7) (CVE-2026-35588) | MODERATE | Glances has CQL Injection in its Cassandra Export Module via Unsanitized Config Values | introduced 0, fixed 4.5.4 | 4.5.4 | 2026-04-21 |
| [GHSA-g5pq-48mj-jvw8](https://github.com/advisories/GHSA-g5pq-48mj-jvw8) (CVE-2026-35587) | HIGH | Glances has SSRF in IP Plugin via public_api leading to credential leakage | introduced 0, fixed 4.5.4 | 4.5.4 | 2026-04-21 |
