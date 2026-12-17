---
id: "ghsa-22jm-h49p-29qw"
title: "GHSA-22jm-h49p-29qw: MCP TypeScript SDK: Experimental tasks were not tied to the session that created them"
aliases:
  - "GHSA-22jm-h49p-29qw"
  - "CVE-2026-111767"
order: 79738979
ghsa:
  id: "GHSA-22jm-h49p-29qw"
  severity: "HIGH"
  published: "2026-10-20T18:26:54Z"
  modified: "2026-10-20T18:26:54Z"
  ecosystems:
    - "npm"
  packages:
    - "@modelcontextprotocol/sdk"
  cwes:
    - "CWE-639"
    - "CWE-862"
---

# GHSA-22jm-h49p-29qw: MCP TypeScript SDK: Experimental tasks were not tied to the session that created them

| Field | Value |
| --- | --- |
| Advisory | GHSA-22jm-h49p-29qw |
| Aliases | CVE-2026-111767 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:L` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-10-20T18:26:54Z |
| Modified | 2026-10-20T18:26:54Z |
| Reviewed by GitHub | 2026-10-20T18:26:54Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @modelcontextprotocol/sdk | introduced 1.24.0, fixed 1.32.0 |  |

## Details

##### Summary
In affected versions, the experimental tasks feature (`taskStore`) did not check which session created a task. Clients sharing one `InMemoryTaskStore` could list, read and cancel each other's tasks.

Experimental tasks are deprecated. The 2026-07-28 specification replaced them with a redesigned extension. The best course of action is to stop using them.

##### Am I affected?
Only if your HTTP server passes `taskStore` to `McpServer` or `Server`. If `grep -ri taskstore --exclude-dir=node_modules .` finds nothing, you are not affected.

Affected versions: `@modelcontextprotocol/sdk` 1.24.0 through 1.31.0. The 2.x packages are not affected.

##### Fix
Upgrade to `@modelcontextprotocol/sdk` 1.32.0 or later. Each task is now tied to the session that created it, so a client that starts a new session can no longer reach its earlier tasks.

If you cannot upgrade yet, remove `taskStore`, or create one `InMemoryTaskStore` per session.

## References

- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-22jm-h49p-29qw>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/pull/2925>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/commit/727075b5bbeb77fbea22041b36b72a73042160fa>
- PACKAGE: <https://github.com/modelcontextprotocol/typescript-sdk>
