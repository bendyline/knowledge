---
id: "ghsa-6wfj-92cw-88vg"
title: "GHSA-6wfj-92cw-88vg: git-diff: OS command injection vulnerability via crafted strings to the gitDiff API"
aliases:
  - "GHSA-6wfj-92cw-88vg"
  - "CVE-2026-110634"
order: 79738985
ghsa:
  id: "GHSA-6wfj-92cw-88vg"
  severity: "CRITICAL"
  published: "2026-10-14T15:32:27Z"
  modified: "2026-10-27T16:09:34Z"
  ecosystems:
    - "npm"
  packages:
    - "git-diff"
  cwes:
    - "CWE-78"
---

# GHSA-6wfj-92cw-88vg: git-diff: OS command injection vulnerability via crafted strings to the gitDiff API

| Field | Value |
| --- | --- |
| Advisory | GHSA-6wfj-92cw-88vg |
| Aliases | CVE-2026-110634 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-10-14T15:32:27Z |
| Modified | 2026-10-27T16:09:34Z |
| Reviewed by GitHub | 2026-10-27T16:09:34Z |
| Published by NVD | 2026-10-14T15:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | git-diff | introduced 0, fixed 2.0.7 |  |

## Details

git-diff before 2.0.7 contains an OS command injection vulnerability that allows attackers to execute shell commands by supplying crafted strings to the gitDiff API. Attackers who control a diffed document string can embed $(cmd) or backtick substitutions that shelljs.exec evaluates, running commands with Node.js process privileges.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-110634>
- WEB: <https://github.com/danday74/git-diff/pull/16>
- WEB: <https://github.com/danday74/git-diff/commit/bfd727b6cf1daa671c3528d1d681f55b70e8fb19>
- PACKAGE: <https://github.com/danday74/git-diff>
- WEB: <https://github.com/danday74/git-diff/blob/a85a649badc4c6bba991e87e82382b7d3cdd6634/js/gitDiffReal/generateDiff/index.js#L26-L30>
- WEB: <https://www.vulncheck.com/advisories/git-diff-before-2.0.7-os-command-injection-via-gitdiff-input-strings>
