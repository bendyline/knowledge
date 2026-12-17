---
id: "ghsa-xrgv-7vx6-5vx6"
title: "GHSA-xrgv-7vx6-5vx6: Git LFS may execute arbitrary commands via crafted Git configurations"
aliases:
  - "GHSA-xrgv-7vx6-5vx6"
  - "CVE-2026-105802"
order: 79738879
ghsa:
  id: "GHSA-xrgv-7vx6-5vx6"
  severity: "HIGH"
  published: "2026-11-20T14:58:53Z"
  modified: "2026-11-20T14:58:53Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/git-lfs/git-lfs"
    - "github.com/git-lfs/git-lfs/v3"
  cwes:
    - "CWE-144"
---

# GHSA-xrgv-7vx6-5vx6: Git LFS may execute arbitrary commands via crafted Git configurations

| Field | Value |
| --- | --- |
| Advisory | GHSA-xrgv-7vx6-5vx6 |
| Aliases | CVE-2026-105802 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-144](https://cwe.mitre.org/data/definitions/144.html) |
| Published | 2026-11-20T14:58:53Z |
| Modified | 2026-11-20T14:58:53Z |
| Reviewed by GitHub | 2026-11-20T14:58:53Z |
| Published by NVD | 2026-11-19T17:17:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/git-lfs/git-lfs | introduced 0.6.0, last_affected 2.13.3 |  |
| Go | github.com/git-lfs/git-lfs/v3 | introduced 3.0.0, fixed 3.8.1 |  |

## Details

##### Impact

When fetching objects from a malicious repository, Git LFS may execute an arbitrary command or binary after incorrectly parsing the Git configuration options defined for a submodule.

Git LFS reads Git configuration options without checking for embedded line-ending control characters.  By inserting control characters such as line feed (LF) into certain values, an attacker may be able to mimic options that cause Git LFS to execute an arbitrary command when fetching or adding objects.

Git LFS has resolved this issue by always using an unambiguous format to read and parse Git configuration options.

##### Patches

This problem exists in all versions since 0.6.0 and is patched in v3.8.1. All users should upgrade to v3.8.1.

##### Workarounds

To work around the problem, users should prevent Git from initializing any submodules by disabling the `fetch.recurseSubmodules` and `submodule.recurse` configuration options and by never running the `git submodule init` command.  Any submodules which have already been initialized in a repository may be deactivated with the `git submodule deinit` command.

##### For more information

If you have any questions or comments about this advisory:
* For general questions, start a discussion in the Git LFS [discussion forum](https://github.com/git-lfs/git-lfs/discussions).
* For reports of additional vulnerabilities, please follow the Git LFS [security reporting policy](https://github.com/git-lfs/git-lfs/blob/main/SECURITY.md).

## References

- WEB: <https://github.com/git-lfs/git-lfs/security/advisories/GHSA-xrgv-7vx6-5vx6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105802>
- WEB: <https://github.com/git-lfs/git-lfs/commit/1b2672aaa29016e8004369df1406d2a73057f45f>
- WEB: <https://github.com/git-lfs/git-lfs/commit/39b73aa4db821fea6f0da8320128e5e1b919942d>
- PACKAGE: <https://github.com/git-lfs/git-lfs>
- WEB: <https://github.com/git-lfs/git-lfs/releases/tag/v3.8.1>
