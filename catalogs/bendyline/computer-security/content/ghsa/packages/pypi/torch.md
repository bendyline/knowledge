---
id: "ghsa-package-pypi-torch"
title: "torch"
aliases:
  - "PyPI/torch"
  - "torch (PyPI)"
  - "pkg:pypi/torch"
ghsaPackage:
  ecosystem: "PyPI"
  name: "torch"
  advisories: 14
  high: 3
  critical: 3
  moderate: 3
  low: 5
  latest: "2026-01-27"
---

# torch

Security advisories reviewed by GitHub for the PyPI package torch: 14 advisories (3 critical, 3 high, 3 moderate, 5 low), most recently published 2026-01-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=torch>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-63cw-57p8-fm3p](https://github.com/advisories/GHSA-63cw-57p8-fm3p) (CVE-2026-24747) | HIGH | PyTorch Vulnerable to Remote Code Execution via Untrusted Checkpoint Files | introduced 0, fixed 2.10.0 | 2.10.0 | 2026-01-27 |
| [GHSA-53q9-r3pm-6pq6](https://github.com/advisories/GHSA-53q9-r3pm-6pq6) (CVE-2025-32434) | CRITICAL | PyTorch: \`torch.load\` with \`weights_only=True\` leads to remote code execution | introduced 0, fixed 2.6.0 | 2.6.0 | 2025-04-18 |
| [GHSA-887c-mr87-cxwp](https://github.com/advisories/GHSA-887c-mr87-cxwp) (CVE-2025-3730) | MODERATE | PyTorch Improper Resource Shutdown or Release vulnerability | introduced 0, fixed 2.8.0 | 2.8.0 | 2025-04-16 |
| [GHSA-qfhq-4f3w-5fph](https://github.com/advisories/GHSA-qfhq-4f3w-5fph) (CVE-2025-3001) | LOW | PyTorch is vulnerable to memory corruption through its torch.lstm_cell function | introduced 0, fixed 2.10.0 | 2.10.0 | 2025-03-31 |
| [GHSA-f4hp-rmr7-r7v8](https://github.com/advisories/GHSA-f4hp-rmr7-r7v8) (CVE-2025-2998) | MODERATE | PyTorch is Vulnerable to Memory Consumption through pad_packed_sequence Function | introduced 0, last_affected 2.6.0 |  | 2025-03-31 |
| [GHSA-rrmf-rvhw-rf47](https://github.com/advisories/GHSA-rrmf-rvhw-rf47) (CVE-2025-3000) | LOW | PyTorch is vulnerable to memory corruption through its torch.jit.script function | introduced 0, fixed 2.13.0 | 2.13.0 | 2025-03-31 |
| [GHSA-vgrw-7cvw-pwgx](https://github.com/advisories/GHSA-vgrw-7cvw-pwgx) (CVE-2025-2999) | MODERATE | PyTorch is vulnerable to memory corruption through its unpack_sequence function | introduced 0, fixed 2.9.1 | 2.9.1 | 2025-03-31 |
| [GHSA-3749-ghw9-m3mg](https://github.com/advisories/GHSA-3749-ghw9-m3mg) (CVE-2025-2953) | LOW | PyTorch susceptible to local Denial of Service | introduced 0, fixed 2.7.1-rc1 | 2.7.1-rc1 | 2025-03-30 |
| [GHSA-4vmg-rw8f-92f9](https://github.com/advisories/GHSA-4vmg-rw8f-92f9) (CVE-2024-7804) (withdrawn) | CRITICAL | Withdrawn Advisory: PyTorch deserialization vulnerability | introduced 0, last_affected 2.3.1 |  | 2025-03-20 |
| [GHSA-x3gm-94wq-g975](https://github.com/advisories/GHSA-x3gm-94wq-g975) (CVE-2025-2149) | LOW | PyTorch: Manipulation of the argument scale/zero_point leads to improper initialization via Quantized Sigmoid Module | introduced 0, last_affected 2.6.0 |  | 2025-03-10 |
| [GHSA-c678-jfcj-6jmf](https://github.com/advisories/GHSA-c678-jfcj-6jmf) (CVE-2025-2148) | LOW | PyTorch Tuple Handler is Vulnerable to Memory Corruption through Manipulation of None Argument | introduced 0, last_affected 2.6.0 |  | 2025-03-10 |
| [GHSA-5pcm-hx3q-hm94](https://github.com/advisories/GHSA-5pcm-hx3q-hm94) (CVE-2024-31580) | HIGH | PyTorch heap buffer overflow vulnerability | introduced 0, fixed 2.2.0 | 2.2.0 | 2024-04-17 |
| [GHSA-pg7h-5qx3-wjr3](https://github.com/advisories/GHSA-pg7h-5qx3-wjr3) (CVE-2024-31583) | HIGH | Pytorch use-after-free vulnerability | introduced 0, fixed 2.2.0 | 2.2.0 | 2024-04-17 |
| [GHSA-47fc-vmwq-366v](https://github.com/advisories/GHSA-47fc-vmwq-366v) (CVE-2022-45907) | CRITICAL | PyTorch vulnerable to arbitrary code execution | introduced 0, fixed 1.13.1 | 1.13.1 | 2022-11-26 |
