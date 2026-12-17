---
id: "ghsa-j3v4-xfqw-7r96"
title: "GHSA-j3v4-xfqw-7r96: Enclave: The host process can crash on Node.js 24 when scripts are run repeatedly with @enclave-vm/core"
aliases:
  - "GHSA-j3v4-xfqw-7r96"
  - "CVE-2026-129310"
order: 79738790
ghsa:
  id: "GHSA-j3v4-xfqw-7r96"
  severity: "HIGH"
  published: "2026-12-09T22:53:34Z"
  modified: "2026-12-09T22:53:34Z"
  ecosystems:
    - "npm"
  packages:
    - "@enclave-vm/core"
  cwes:
    - "CWE-1395"
---

# GHSA-j3v4-xfqw-7r96: Enclave: The host process can crash on Node.js 24 when scripts are run repeatedly with @enclave-vm/core

| Field | Value |
| --- | --- |
| Advisory | GHSA-j3v4-xfqw-7r96 |
| Aliases | CVE-2026-129310 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1395](https://cwe.mitre.org/data/definitions/1395.html) |
| Published | 2026-12-09T22:53:34Z |
| Modified | 2026-12-09T22:53:34Z |
| Reviewed by GitHub | 2026-12-09T22:53:34Z |
| Published by NVD | 2026-12-08T17:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @enclave-vm/core | introduced 0, fixed 2.19.0 | \<= 2.18.0 |

## Details

##### Summary

On Node.js 24 the host process can crash with a segmentation fault while scripts are executed, without any hostile script. V8 13.x has a defect in the entry into baseline-compiled code that is reused in a new context, and running scripts repeatedly in fresh contexts, which is what the enclave does, is that pattern.

##### Details

All references are to v2.18.0.

V8 returns the same compiled functions for the same source text, and a `vm.Script` run in several contexts instantiates the same compiled functions in each. Once such a function has baseline code, a new closure of it in a later context is entered straight into that code. In V8 13.x, in builds without the V8 sandbox (which is what Node.js ships), a garbage collection that starts during that entry reads a stale register as a pointer and the process dies (`SIGSEGV` in `ClearStaleLeftTrimmedPointerVisitor`, below `Builtins_BaselineOutOfLinePrologue`). Node.js 22 does not have the code in question; V8 14.1 (Node.js 25) fixed it.

Measured on Node.js 24.18.0 (arm64), each process running one script 500 times with frequent garbage collections: 4 of 30 processes crashed with 2.18.0 as released. Without forcing collections, 2 of 24 processes crashed within 1,300 executions on a build that does more work per execution.

Separately, V8 hashes a source longer than 16,383 characters by its length alone and keeps compiled scripts for several collections, so in 2.18.0 scripts of equal length made each later compilation compare the whole bootstrap with every retained one: 6.0 ms per execution rising to more than 10 ms over 1,500 scripts.

The fix: on V8 13.x no compiled sandbox code is shared (every source compiled for a sandbox is made unique), unless the process was started with `--no-sparkplug`, which removes the code the defect is in; the bootstrap of each execution differs near its start and in length, so retained scripts are not compared in full.

##### Proof of concept

No reproduction is given here; the crash needs a collection at one instant and is measured as a rate. Regression tests for the rule that prevents it, in the private repository `agentfront/enclave-security-tests`: ATK-ENGINE-01 to 27 (`specs/core/sandbox-script.spec.ts`), and the Sustained Load tests of the public performance suite.

##### Impact

Denial of service on Node.js 24: an application that runs scripts in process can lose the whole process, and anyone who can submit scripts raises the number of executions and with it the chance. No data is exposed.

Cost of the fix on Node.js 24: a repeated script takes as long as a new one (5.5 ms instead of 3.0 ms for a small script).

##### Patches

Fixed in 2.19.0.

##### Workarounds

Run on Node.js 22, or start Node.js 24 with `--no-sparkplug` (0 crashes in 68 processes under the same load).

## References

- WEB: <https://github.com/agentfront/enclave/security/advisories/GHSA-j3v4-xfqw-7r96>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-129310>
- WEB: <https://github.com/agentfront/enclave/pull/110>
- WEB: <https://github.com/agentfront/enclave/commit/59aa24c56815466584ea8f84a122332201fb3067>
- PACKAGE: <https://github.com/agentfront/enclave>
- WEB: <https://github.com/agentfront/enclave/releases/tag/v2.19.0>
