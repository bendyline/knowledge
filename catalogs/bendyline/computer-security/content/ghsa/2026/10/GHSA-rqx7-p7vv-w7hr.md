---
id: "ghsa-rqx7-p7vv-w7hr"
title: "GHSA-rqx7-p7vv-w7hr: Hydra instantiate target blacklist bypasses permit code execution"
aliases:
  - "GHSA-rqx7-p7vv-w7hr"
  - "CVE-2026-106442"
order: 79738992
ghsa:
  id: "GHSA-rqx7-p7vv-w7hr"
  severity: "HIGH"
  published: "2026-10-07T18:03:49Z"
  modified: "2026-10-07T18:03:49Z"
  ecosystems:
    - "PyPI"
  packages:
    - "hydra-core"
  cwes:
    - "CWE-184"
---

# GHSA-rqx7-p7vv-w7hr: Hydra instantiate target blacklist bypasses permit code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-rqx7-p7vv-w7hr |
| Aliases | CVE-2026-106442 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-184](https://cwe.mitre.org/data/definitions/184.html) |
| Published | 2026-10-07T18:03:49Z |
| Modified | 2026-10-07T18:03:49Z |
| Reviewed by GitHub | 2026-10-07T18:03:49Z |
| Published by NVD | 2026-10-06T19:18:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | hydra-core | introduced 1.3.4, fixed 1.3.6 |  |
| PyPI | hydra-core | introduced 1.4.0.dev0, fixed 1.4.0.dev9 |  |

## Details

#### Summary

Hydra's `instantiate()` API resolves and invokes Python callables named by the `_target_` field in configuration. The target blacklist introduced for CVE-2026-68508 was incomplete.

Representative bypasses included execution wrappers such as `timeit.timeit`, executable deserialization through `pickle.loads`, and generic dispatch or wrapper targets that obscured the effective callable. Target aliases, callable-returning helpers, and deferred dispatch could similarly bypass name-based checks.

An attacker who can cause an application to instantiate an untrusted Hydra configuration can use these gaps to execute code with the application's privileges.

#### Fix

Hydra 1.3.6 expands and hardens the blacklist used by the 1.3 compatibility line. It blocks the reported execution and deserialization surfaces, checks canonical callable identities and aliases, mediates callable results, and blocks generic dispatch and wrapper targets that bypass immediate target checks.

The Hydra 1.3 blacklist is a best-effort, defense-in-depth measure. It is not a complete security boundary and does not make untrusted configuration safe to instantiate.

Hydra 1.4.0.dev9 applies the same hardening and introduces the execution whitelist as the recommended primary security boundary. When a whitelist is supplied, targets are rejected unless trusted Python code authorizes them. If no whitelist is supplied, Hydra preserves legacy behavior with a deprecation warning and the blacklist as a best-effort compatibility fallback. Targets that permit configuration to select or supply executable behavior remain non-whitelistable.

#### Remediation

Upgrade to Hydra 1.3.6, or to Hydra 1.4.0.dev9 or later when testing the 1.4 prerelease line.

On Hydra 1.3, do not instantiate configuration from untrusted sources. On Hydra 1.4 and later, constrain untrusted configuration with a narrow execution whitelist supplied by trusted Python code.

For Hydra 1.4 execution-whitelist configuration, see: https://hydra.cc/docs/advanced/execution_whitelist/

## References

- WEB: <https://github.com/hydra-ecosystem/hydra/security/advisories/GHSA-rqx7-p7vv-w7hr>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106442>
- WEB: <https://github.com/hydra-ecosystem/hydra/pull/3412>
- WEB: <https://github.com/hydra-ecosystem/hydra/pull/3413>
- WEB: <https://github.com/hydra-ecosystem/hydra/commit/2c82bbb3f39603b336cb852461739fdf7a38798a>
- WEB: <https://github.com/hydra-ecosystem/hydra/commit/f462811117b5ecfd2ed652ed52d6b4e3771bd943>
- PACKAGE: <https://github.com/hydra-ecosystem/hydra>
- WEB: <https://github.com/hydra-ecosystem/hydra/releases/tag/v1.3.6>
