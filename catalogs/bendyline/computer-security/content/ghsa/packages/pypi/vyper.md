---
id: "ghsa-package-pypi-vyper"
title: "vyper"
aliases:
  - "PyPI/vyper"
  - "vyper (PyPI)"
  - "pkg:pypi/vyper"
ghsaPackage:
  ecosystem: "PyPI"
  name: "vyper"
  advisories: 47
  moderate: 18
  low: 12
  critical: 3
  high: 14
  latest: "2026-10-06"
---

# vyper

Security advisories reviewed by GitHub for the PyPI package vyper: 47 advisories (3 critical, 14 high, 18 moderate, 12 low), most recently published 2026-10-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=vyper>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2r3x-4mrv-mcxf](https://github.com/advisories/GHSA-2r3x-4mrv-mcxf) | MODERATE | Vyper: Memory corruption using function calls within tuples / nested calls | introduced 0, fixed 0.2.6 | 0.2.6 | 2026-10-06 |
| [GHSA-4v7v-gqf9-ww2g](https://github.com/advisories/GHSA-4v7v-gqf9-ww2g) | MODERATE | Vyper: Call stack corruption when passing complex type containing non-base type members as argument | introduced 0, fixed 0.2.6 | 0.2.6 | 2026-10-06 |
| [GHSA-vg88-3v92-rjx2](https://github.com/advisories/GHSA-vg88-3v92-rjx2) | MODERATE | Vyper: Return inside for loop more than 1 level deep | introduced 0.1.0b10, fixed 0.2.3 | 0.2.3 | 2026-10-06 |
| [GHSA-3vcg-j39x-cwfm](https://github.com/advisories/GHSA-3vcg-j39x-cwfm) (CVE-2025-47774) | LOW | Vyper's \`slice()\` may elide side-effects when output length is 0 | introduced 0, last_affected 0.4.2rc1 |  | 2025-05-16 |
| [GHSA-qhr6-mgqr-mchm](https://github.com/advisories/GHSA-qhr6-mgqr-mchm) (CVE-2025-47285) | LOW | Vyper's \`concat()\` builtin may elide side-effects for zero-length arguments | introduced 0, last_affected 0.4.2rc1 |  | 2025-05-16 |
| [GHSA-h33q-mhmp-8p67](https://github.com/advisories/GHSA-h33q-mhmp-8p67) (CVE-2025-27104) | LOW | Vyper has a double eval in For List Iter | introduced 0, fixed 0.4.1 | 0.4.1 | 2025-02-21 |
| [GHSA-4w26-8p97-f4jp](https://github.com/advisories/GHSA-4w26-8p97-f4jp) (CVE-2025-27105) | LOW | AugAssign evaluation order causing OOB write within the object in Vyper | introduced 0, fixed 0.4.1 | 0.4.1 | 2025-02-21 |
| [GHSA-2p94-8669-xg86](https://github.com/advisories/GHSA-2p94-8669-xg86) (CVE-2025-26622) | LOW | Vyper's sqrt doesn't define rounding behavior | introduced 0, fixed 0.4.1 | 0.4.1 | 2025-02-21 |
| [GHSA-vgf2-gvx8-xwc3](https://github.com/advisories/GHSA-vgf2-gvx8-xwc3) (CVE-2025-21607) | LOW | Vyper Does Not Check the Success of Certain Precompile Calls | introduced 0 |  | 2025-01-14 |
| [GHSA-ppx5-q359-pvwj](https://github.com/advisories/GHSA-ppx5-q359-pvwj) (CVE-2024-32481) | MODERATE | vyper's range(start, start + N) reverts for negative numbers | introduced 0.3.8, fixed 0.4.0 | 0.4.0 | 2024-04-25 |
| [GHSA-xchq-w5r3-4wg3](https://github.com/advisories/GHSA-xchq-w5r3-4wg3) (CVE-2024-32645) | MODERATE | vyper performs incorrect topic logging in raw_log | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-04-25 |
| [GHSA-r56x-j438-vw5m](https://github.com/advisories/GHSA-r56x-j438-vw5m) (CVE-2024-32646) | MODERATE | vyper performs double eval of the slice start/length args in certain cases | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-04-25 |
| [GHSA-3whq-64q2-qfj6](https://github.com/advisories/GHSA-3whq-64q2-qfj6) (CVE-2024-32647) | MODERATE | vyper performs double eval of raw_args in create_from_blueprint | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-04-25 |
| [GHSA-m2v9-w374-5hj9](https://github.com/advisories/GHSA-m2v9-w374-5hj9) (CVE-2024-32648) | MODERATE | vyper default functions don't respect nonreentrancy keys | introduced 0, fixed 0.3.0 | 0.3.0 | 2024-04-25 |
| [GHSA-5jrj-52x8-m64h](https://github.com/advisories/GHSA-5jrj-52x8-m64h) (CVE-2024-32649) | MODERATE | vyper performs multiple eval of \`sqrt()\` argument built in | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-04-25 |
| [GHSA-4hwq-4cpm-8vmx](https://github.com/advisories/GHSA-4hwq-4cpm-8vmx) (CVE-2024-24564) | LOW | Vyper's \`extract32\` can ready dirty memory | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-02-26 |
| [GHSA-9p8r-4xp4-gw5w](https://github.com/advisories/GHSA-9p8r-4xp4-gw5w) (CVE-2024-26149) | LOW | Vyper's \`\_abi_decode\` vulnerable to Memory Overflow | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-02-26 |
| [GHSA-52xq-j7v9-v4v2](https://github.com/advisories/GHSA-52xq-j7v9-v4v2) (CVE-2024-24563) | CRITICAL | Vyper negative array index bounds checks | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-02-07 |
| [GHSA-6845-xw22-ffxv](https://github.com/advisories/GHSA-6845-xw22-ffxv) (CVE-2024-24559) | LOW | Vyper sha3 codegen bug | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-02-05 |
| [GHSA-gp3w-2v2m-p686](https://github.com/advisories/GHSA-gp3w-2v2m-p686) (CVE-2024-24560) | LOW | Vyper's external calls can overflow return data to return input buffer | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-02-02 |
| [GHSA-9x7f-gwxq-6f2c](https://github.com/advisories/GHSA-9x7f-gwxq-6f2c) (CVE-2024-24561) | CRITICAL | Vyper's bounds check on built-in \`slice()\` function can be overflowed | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-02-01 |
| [GHSA-x2c2-q32w-4w6m](https://github.com/advisories/GHSA-x2c2-q32w-4w6m) (CVE-2024-24567) | MODERATE | Vyper's raw_call \`value=\` kwargs not disabled for static and delegate calls | introduced 0, fixed 0.4.0 | 0.4.0 | 2024-01-30 |
| [GHSA-2q8v-3gqq-4f8p](https://github.com/advisories/GHSA-2q8v-3gqq-4f8p) (CVE-2024-22419) | HIGH | concat built-in can corrupt memory in vyper | introduced 0.3.0, fixed 0.4.0 | 0.4.0 | 2024-01-19 |
| [GHSA-6m97-7527-mh74](https://github.com/advisories/GHSA-6m97-7527-mh74) (CVE-2023-46247) | HIGH | incorrect storage layout for contracts containing large arrays | introduced 0, fixed 0.3.8 | 0.3.8 | 2023-12-13 |
| [GHSA-cx2q-hfxr-rj97](https://github.com/advisories/GHSA-cx2q-hfxr-rj97) (CVE-2023-42460) | MODERATE | Vyper's \`\_abi_decode\` input not validated in complex expressions | introduced 0.3.4, fixed 0.3.10 | 0.3.10 | 2023-09-26 |
| [GHSA-c647-pxm2-c52w](https://github.com/advisories/GHSA-c647-pxm2-c52w) (CVE-2023-42443) | HIGH | Vyper vulnerable to memory corruption in certain builtins utilizing \`msize\` | introduced 0.3.4, fixed 0.3.10 | 0.3.10 | 2023-09-20 |
| [GHSA-3hg2-r75x-g69m](https://github.com/advisories/GHSA-3hg2-r75x-g69m) (CVE-2023-42441) | MODERATE | Vyper has incorrect re-entrancy lock when key is empty string | introduced 0.2.9, fixed 0.3.10 | 0.3.10 | 2023-09-18 |
| [GHSA-4hg4-9mf5-wxxq](https://github.com/advisories/GHSA-4hg4-9mf5-wxxq) (CVE-2023-41052) | MODERATE | incorrect order of evaluation of side effects for some builtins | introduced 0, fixed 0.3.10 | 0.3.10 | 2023-09-04 |
| [GHSA-g2xh-c426-v8mf](https://github.com/advisories/GHSA-g2xh-c426-v8mf) (CVE-2023-40015) | MODERATE | Vyper: reversed order of side effects for some operations | introduced 0, last_affected 0.4.2 |  | 2023-09-04 |
| [GHSA-5824-cm3x-3c38](https://github.com/advisories/GHSA-5824-cm3x-3c38) (CVE-2023-39363) | CRITICAL | Vyper has incorrectly allocated named re-entrancy locks | introduced 0.2.15, fixed 0.3.1 | 0.3.1 | 2023-08-09 |
| [GHSA-f5x6-7qgp-jhf3](https://github.com/advisories/GHSA-f5x6-7qgp-jhf3) (CVE-2023-37902) | MODERATE | ecrecover can return undefined data if signature does not verify | introduced 0, fixed 0.3.10 | 0.3.10 | 2023-07-25 |
| [GHSA-vxmm-cwh2-q762](https://github.com/advisories/GHSA-vxmm-cwh2-q762) (CVE-2023-32675) | MODERATE | Vyper's nonpayable default functions are sometimes payable | introduced 0, fixed 0.3.8 | 0.3.8 | 2023-05-22 |
| [GHSA-3p37-3636-q8wv](https://github.com/advisories/GHSA-3p37-3636-q8wv) (CVE-2023-31146) | HIGH | Vyper vulnerable to OOB DynArray access when array is on both LHS and RHS of an assignment | introduced 0, fixed 0.3.8 | 0.3.8 | 2023-05-12 |
| [GHSA-6r8q-pfpv-7cgj](https://github.com/advisories/GHSA-6r8q-pfpv-7cgj) (CVE-2023-32058) | HIGH | Vyper vulnerable to integer overflow in loop | introduced 0, fixed 0.3.8 | 0.3.8 | 2023-05-12 |
| [GHSA-ph9x-4vc9-m39g](https://github.com/advisories/GHSA-ph9x-4vc9-m39g) (CVE-2023-32059) | HIGH | Vyper vulnerable to incorrect ordering of arguments for kwargs passed to internal calls | introduced 0, fixed 0.3.8 | 0.3.8 | 2023-05-12 |
| [GHSA-mgv8-gggw-mrg6](https://github.com/advisories/GHSA-mgv8-gggw-mrg6) (CVE-2023-30837) | HIGH | vyper vulnerable to storage allocator overflow | introduced 0, fixed 0.3.8 | 0.3.8 | 2023-05-05 |
| [GHSA-w9g2-3w7p-72g9](https://github.com/advisories/GHSA-w9g2-3w7p-72g9) (CVE-2023-30629) | HIGH | Incorrect success value returned in vyper | introduced 0.3.1, fixed 0.3.8 | 0.3.8 | 2023-04-24 |
| [GHSA-4v9q-cgpw-cf38](https://github.com/advisories/GHSA-4v9q-cgpw-cf38) (CVE-2022-29255) | HIGH | Multiple evaluation of contract address in call in vyper | introduced 0, fixed 0.3.4 | 0.3.4 | 2022-06-06 |
| [GHSA-j2x6-9323-fp7h](https://github.com/advisories/GHSA-j2x6-9323-fp7h) (CVE-2022-24845) | HIGH | Integer bounds error in Vyper | introduced 0, fixed 0.3.2 | 0.3.2 | 2022-04-22 |
| [GHSA-4mrx-6fxm-8jpg](https://github.com/advisories/GHSA-4mrx-6fxm-8jpg) (CVE-2022-24788) | HIGH | Buffer Overflow in vyper | introduced 0, fixed 0.3.2 | 0.3.2 | 2022-04-20 |
| [GHSA-7vrm-3jc8-5wwm](https://github.com/advisories/GHSA-7vrm-3jc8-5wwm) | HIGH | Incorrect Comparison in Vyper | introduced 0, fixed 0.3.2 | 0.3.2 | 2022-04-04 |
| [GHSA-xv8x-pr4h-73jv](https://github.com/advisories/GHSA-xv8x-pr4h-73jv) (CVE-2021-41121) | HIGH | Memory corruption when returning a literal struct with a private call inside of it | introduced 0, fixed 0.3.0 | 0.3.0 | 2021-10-12 |
| [GHSA-c7pr-343r-5c46](https://github.com/advisories/GHSA-c7pr-343r-5c46) (CVE-2021-41122) | MODERATE | missing clamps for decimal args in external functions | introduced 0, fixed 0.3.0 | 0.3.0 | 2021-10-06 |
| [GHSA-7f92-rr6w-cq64](https://github.com/advisories/GHSA-7f92-rr6w-cq64) | HIGH | Storage corruption due to variables overwritten by re-entrancy locks | introduced 0.2.13, fixed 0.2.15 | 0.2.15 | 2021-08-05 |
| [GHSA-22wc-c9wj-6q2v](https://github.com/advisories/GHSA-22wc-c9wj-6q2v) | MODERATE | VVE-2021-0001: Memory corruption using function calls within arrays | introduced 0, fixed 0.2.12 | 0.2.12 | 2021-04-19 |
| [GHSA-375m-5fvv-xq23](https://github.com/advisories/GHSA-375m-5fvv-xq23) | LOW | VVE-2021-0002: Incorrect \`returndatasize\` when using simple forwarder proxies deployed prior to EIP-1167 adoption | introduced 0, fixed 0.2.9 | 0.2.9 | 2021-04-19 |
| [GHSA-mr6r-mvw4-736g](https://github.com/advisories/GHSA-mr6r-mvw4-736g) | LOW | Vyper interfaces returning integer types less than 256 bits can be manipulated if uint256 is used | introduced 0, last_affected 0.1.0b16 |  | 2020-03-25 |
