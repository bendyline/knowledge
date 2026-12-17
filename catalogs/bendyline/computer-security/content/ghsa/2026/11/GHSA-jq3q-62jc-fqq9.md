---
id: "ghsa-jq3q-62jc-fqq9"
title: "GHSA-jq3q-62jc-fqq9: code-review-mcp-server: Command injection via unsanitized folderPath/baseBranch parameters"
aliases:
  - "GHSA-jq3q-62jc-fqq9"
  - "CVE-2026-68934"
order: 79738883
ghsa:
  id: "GHSA-jq3q-62jc-fqq9"
  severity: "HIGH"
  published: "2026-11-16T22:09:06Z"
  modified: "2026-11-16T22:09:06Z"
  ecosystems:
    - "npm"
  packages:
    - "code-review-mcp-server"
  cwes:
    - "CWE-78"
---

# GHSA-jq3q-62jc-fqq9: code-review-mcp-server: Command injection via unsanitized folderPath/baseBranch parameters

| Field | Value |
| --- | --- |
| Advisory | GHSA-jq3q-62jc-fqq9 |
| Aliases | CVE-2026-68934 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html) |
| Published | 2026-11-16T22:09:06Z |
| Modified | 2026-11-16T22:09:06Z |
| Reviewed by GitHub | 2026-11-16T22:09:06Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | code-review-mcp-server | introduced 0, fixed 1.5.3 |  |

## Details

##### Impact

`code-review-mcp-server` exposes MCP tools (`getLocalGitDiff`, `codeReview`, `createPR`, `getPRTemplate`) that accept `folderPath` and `baseBranch` string parameters. These caller-controlled values were interpolated directly into shell command strings executed via `child_process.execSync()`, which runs commands through `/bin/sh`.

A crafted value such as `baseBranch = "main; <arbitrary command> #"` (or a `$(...)` command substitution, or a `folderPath` that breaks out of the surrounding quotes) results in **arbitrary command execution** on the host running the MCP server.

##### Patches

Fixed in **1.5.3**. Every `execSync()` call was replaced with `execFileSync()` using argument arrays, so inputs are passed directly to `git` / `gh` without going through a shell, eliminating the injection at its root.

##### Workarounds

None. Upgrade to `code-review-mcp-server@1.5.3` or later.

## References

- WEB: <https://github.com/Orcus2021/code-review-mcp-server/security/advisories/GHSA-jq3q-62jc-fqq9>
- WEB: <https://github.com/Orcus2021/code-review-mcp-server/issues/56>
- WEB: <https://github.com/Orcus2021/code-review-mcp-server/pull/57>
- WEB: <https://github.com/Orcus2021/code-review-mcp-server/commit/d11642322b607556affaaa3fd631d4f8942c05d8>
- PACKAGE: <https://github.com/Orcus2021/code-review-mcp-server>
- WEB: <https://github.com/Orcus2021/code-review-mcp-server/releases/tag/v1.5.3>
