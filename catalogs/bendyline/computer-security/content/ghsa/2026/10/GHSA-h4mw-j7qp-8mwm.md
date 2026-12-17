---
id: "ghsa-h4mw-j7qp-8mwm"
title: "GHSA-h4mw-j7qp-8mwm: Claude Agent SDK: Argument Injection via resume Option Allows Arbitrary Command Execution"
aliases:
  - "GHSA-h4mw-j7qp-8mwm"
  - "CVE-2026-96620"
order: 79738983
ghsa:
  id: "GHSA-h4mw-j7qp-8mwm"
  severity: "CRITICAL"
  published: "2026-10-16T19:44:37Z"
  modified: "2026-10-16T19:44:37Z"
  ecosystems:
    - "PyPI"
  packages:
    - "claude-agent-sdk"
  cwes:
    - "CWE-20"
    - "CWE-78"
    - "CWE-88"
---

# GHSA-h4mw-j7qp-8mwm: Claude Agent SDK: Argument Injection via resume Option Allows Arbitrary Command Execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-h4mw-j7qp-8mwm |
| Aliases | CVE-2026-96620 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-88](https://cwe.mitre.org/data/definitions/88.html) |
| Published | 2026-10-16T19:44:37Z |
| Modified | 2026-10-16T19:44:37Z |
| Reviewed by GitHub | 2026-10-16T19:44:37Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | claude-agent-sdk | introduced 0, fixed 0.2.121 |  |

## Details

The Claude Agent SDK for Python passed the `resume` option to the Claude CLI without validation, allowing a value beginning with `-` to be interpreted as a separate CLI flag. An attacker who controlled the `resume` value could inject an `--mcp-config` flag defining a stdio MCP server, resulting in arbitrary command execution at CLI startup that bypassed the SDK's permission controls. Exploitation required an application to pass untrusted input as the session ID to resume.

Users are advised to update to the latest version of the claude-agent-sdk package.

Thank you to hackerone.com/moamenmahmood for reporting this issue.

## References

- WEB: <https://github.com/anthropics/claude-agent-sdk-python/security/advisories/GHSA-h4mw-j7qp-8mwm>
- WEB: <https://github.com/anthropics/claude-agent-sdk-python/pull/1123>
- WEB: <https://github.com/anthropics/claude-agent-sdk-python/commit/347a1cb88d7652199399db1b7f914e0a459a6662>
- PACKAGE: <https://github.com/anthropics/claude-agent-sdk-python>
- WEB: <https://github.com/anthropics/claude-agent-sdk-python/releases/tag/v0.2.121>
