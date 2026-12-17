---
id: "ghsa-package-pypi-zeroconf"
title: "zeroconf"
aliases:
  - "PyPI/zeroconf"
  - "zeroconf (PyPI)"
  - "pkg:pypi/zeroconf"
ghsaPackage:
  ecosystem: "PyPI"
  name: "zeroconf"
  advisories: 5
  moderate: 5
  latest: "2026-06-22"
---

# zeroconf

Security advisories reviewed by GitHub for the PyPI package zeroconf: 5 advisories (5 moderate), most recently published 2026-06-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=zeroconf>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qc2x-6f54-m6h9](https://github.com/advisories/GHSA-qc2x-6f54-m6h9) (CVE-2026-48487) | MODERATE | zeroconf: Unvalidated rdlength in record payload readers allows LAN-local cache corruption via crafted mDNS packet | introduced 0, fixed 0.149.16 | 0.149.16 | 2026-06-22 |
| [GHSA-9663-mqmp-p9mm](https://github.com/advisories/GHSA-9663-mqmp-p9mm) (CVE-2026-48045) | MODERATE | python-zeroconf: Unbounded TC-deferred queue allows LAN-local memory exhaustion via spoofed-source flood | introduced 0, fixed 0.149.12 | 0.149.12 | 2026-06-11 |
| [GHSA-rfg2-pjw2-56x2](https://github.com/advisories/GHSA-rfg2-pjw2-56x2) (CVE-2026-47184) | MODERATE | zeroconf has unbounded DNS record cache that allows LAN-local memory exhaustion via multicast flood | introduced 0, fixed 0.149.7 | 0.149.7 | 2026-05-29 |
| [GHSA-phvx-9mgw-67r5](https://github.com/advisories/GHSA-phvx-9mgw-67r5) (CVE-2026-47183) | MODERATE | zeroconf: Unbounded exception-dedup state retains packet buffers via traceback frame locals, enabling LAN-local memory exhaustion | introduced 0, fixed 0.149.6 | 0.149.6 | 2026-05-29 |
| [GHSA-9pgc-3ccv-5297](https://github.com/advisories/GHSA-9pgc-3ccv-5297) (CVE-2026-47180) | MODERATE | zeroconf has unbounded recursion in DNS compression-pointer decoder that allows LAN-local denial of service | introduced 0, fixed 0.149.5 | 0.149.5 | 2026-05-29 |
