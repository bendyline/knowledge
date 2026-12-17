---
id: "ghsa-x72p-hmqp-46hw"
title: "GHSA-x72p-hmqp-46hw: Git LFS may execute arbitrary commands via crafted Git LFS configurations"
aliases:
  - "GHSA-x72p-hmqp-46hw"
  - "CVE-2026-105803"
order: 79738879
ghsa:
  id: "GHSA-x72p-hmqp-46hw"
  severity: "HIGH"
  published: "2026-11-20T14:59:40Z"
  modified: "2026-11-20T14:59:41Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/git-lfs/git-lfs"
    - "github.com/git-lfs/git-lfs/v3"
  cwes:
    - "CWE-1286"
    - "CWE-777"
---

# GHSA-x72p-hmqp-46hw: Git LFS may execute arbitrary commands via crafted Git LFS configurations

| Field | Value |
| --- | --- |
| Advisory | GHSA-x72p-hmqp-46hw |
| Aliases | CVE-2026-105803 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1286](https://cwe.mitre.org/data/definitions/1286.html), [CWE-777](https://cwe.mitre.org/data/definitions/777.html) |
| Published | 2026-11-20T14:59:40Z |
| Modified | 2026-11-20T14:59:41Z |
| Reviewed by GitHub | 2026-11-20T14:59:40Z |
| Published by NVD | 2026-11-19T17:17:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/git-lfs/git-lfs | introduced 1.3.0, last_affected 2.13.3 |  |
| Go | github.com/git-lfs/git-lfs/v3 | introduced 3.0.0, fixed 3.8.1 |  |

## Details

##### Impact

When fetching objects from a malicious repository, Git LFS may execute an arbitrary command or binary after failing to sufficiently restrict the set of configuration options defined in an `.lfsconfig` file in the repository.

Git LFS permits a limited set of configuration options to be defined in an `.lfsconfig` file at the root of a Git repository, but does not filter these options correctly if their keys contain certain additional components, which allows an attacker to mimic options that configure Git LFS to use a custom command to transfer objects.  An attacker can then provide an arbitrary command which Git LFS will invoke when fetching objects.

Git LFS has resolved this issue by correctly restricting the configuration of custom object transfer commands to local Git configuration files.

##### Patches

This problem exists in all versions since 1.3.0 and is patched in v3.8.1. All users should upgrade to v3.8.1.

##### Workarounds

No single workaround exists other than to disable Git LFS entirely. As far as possible, users and administrators should avoid cloning repositories from untrusted sources.

##### For more information

If you have any questions or comments about this advisory:
* For general questions, start a discussion in the Git LFS [discussion forum](https://github.com/git-lfs/git-lfs/discussions).
* For reports of additional vulnerabilities, please follow the Git LFS [security reporting policy](https://github.com/git-lfs/git-lfs/blob/main/SECURITY.md).

## References

- WEB: <https://github.com/git-lfs/git-lfs/security/advisories/GHSA-x72p-hmqp-46hw>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105803>
- WEB: <https://github.com/git-lfs/git-lfs/commit/1ecddd431e63c551ae11c153df0e07f37d2b44ef>
- WEB: <https://github.com/git-lfs/git-lfs/commit/45c0c51c8a2d41a7d361b79f3d37f4fec46acc68>
- WEB: <https://github.com/git-lfs/git-lfs/commit/5182fdeccb834ed887746a557d0c736013704f39>
- WEB: <https://github.com/git-lfs/git-lfs/commit/62a727e7af1b0de0237c4d288ec0e977613df064>
- WEB: <https://github.com/git-lfs/git-lfs/commit/c5b3bff4e863022057557ad4be2ce5b5922b1a84>
- WEB: <https://github.com/git-lfs/git-lfs/commit/dcfb09ff56eec5825f3e95dbefbfdd520ec76d44>
- PACKAGE: <https://github.com/git-lfs/git-lfs>
- WEB: <https://github.com/git-lfs/git-lfs/releases/tag/v3.8.1>
