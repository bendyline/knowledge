---
id: "ghsa-5xjx-9qx6-jcrv"
title: "GHSA-5xjx-9qx6-jcrv: Claude Code: TOCTOU Race in Edit Tool Allows File Writes Outside the Workspace"
aliases:
  - "GHSA-5xjx-9qx6-jcrv"
  - "CVE-2026-88968"
order: 79738890
ghsa:
  id: "GHSA-5xjx-9qx6-jcrv"
  severity: "HIGH"
  published: "2026-11-09T22:42:03Z"
  modified: "2026-11-09T22:42:03Z"
  ecosystems:
    - "npm"
  packages:
    - "@anthropic-ai/claude-code"
  cwes:
    - "CWE-367"
    - "CWE-59"
---

# GHSA-5xjx-9qx6-jcrv: Claude Code: TOCTOU Race in Edit Tool Allows File Writes Outside the Workspace

| Field | Value |
| --- | --- |
| Advisory | GHSA-5xjx-9qx6-jcrv |
| Aliases | CVE-2026-88968 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-367](https://cwe.mitre.org/data/definitions/367.html), [CWE-59](https://cwe.mitre.org/data/definitions/59.html) |
| Published | 2026-11-09T22:42:03Z |
| Modified | 2026-11-09T22:42:03Z |
| Reviewed by GitHub | 2026-11-09T22:42:03Z |
| Published by NVD | 2026-11-03T20:18:19Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @anthropic-ai/claude-code | introduced 0, fixed 2.1.251 |  |

## Details

Claude Code validated Edit tool targets using point-in-time pathname and symlink resolution that was not bound to the underlying directory inodes or file descriptors. On macOS, a process running inside Claude Code's Bash sandbox could exploit the resulting time-of-check to time-of-use window by atomically swapping an in-workspace parent directory with a symlink after validation completed, causing the unsandboxed Edit implementation to overwrite an attacker-selected user-writable file outside the workspace. Exploiting this required the ability to run attacker-controlled code inside the sandbox, such as through a malicious repository or dependency script.

Users on standard Claude Code auto-update have received this fix automatically. Users performing manual updates are advised to update to the latest version.

Claude Code thanks hackerone.com/mahoraga007 (Sunder Singh) for reporting this issue.

## References

- WEB: <https://github.com/anthropics/claude-code/security/advisories/GHSA-5xjx-9qx6-jcrv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-88968>
- PACKAGE: <https://github.com/anthropics/claude-code>
- WEB: <https://github.com/anthropics/claude-code/releases/tag/v2.1.251>
