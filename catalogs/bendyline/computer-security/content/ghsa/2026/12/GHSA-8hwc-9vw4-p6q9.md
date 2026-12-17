---
id: "ghsa-8hwc-9vw4-p6q9"
title: "GHSA-8hwc-9vw4-p6q9: Hermes Agent Messaging gateway: any allowed chat user could run host shell commands through /goal gate add"
aliases:
  - "GHSA-8hwc-9vw4-p6q9"
  - "CVE-2026-144411"
order: 79738789
ghsa:
  id: "GHSA-8hwc-9vw4-p6q9"
  severity: "HIGH"
  published: "2026-12-10T00:06:48Z"
  modified: "2026-12-10T00:06:49Z"
  ecosystems:
    - "PyPI"
  packages:
    - "hermes-agent"
  cwes:
    - "CWE-78"
    - "CWE-862"
---

# GHSA-8hwc-9vw4-p6q9: Hermes Agent Messaging gateway: any allowed chat user could run host shell commands through /goal gate add

| Field | Value |
| --- | --- |
| Advisory | GHSA-8hwc-9vw4-p6q9 |
| Aliases | CVE-2026-144411 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-78](https://cwe.mitre.org/data/definitions/78.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-12-10T00:06:48Z |
| Modified | 2026-12-10T00:06:49Z |
| Reviewed by GitHub | 2026-12-10T00:06:48Z |
| Published by NVD | 2026-12-08T16:17:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | hermes-agent | introduced 0.20.1, fixed 0.21.1 |  |

## Details

##### Summary

On a messaging gateway, any chat user allowed to talk to the agent could run shell commands as the Hermes process by adding a goal quality gate. `/goal gate add <command>` stored the sender's command, and the goal loop later ran it with `shell=True` in the gateway process itself, outside the configured terminal backend. No admin entry and no approval was needed.

##### Details

- `/goal gate add <command>` was accepted from any authorized sender on a messaging platform. With no `allow_admin_from` configured (the default), every allowed user had full slash-command access.
- The command was saved on the goal as a quality gate.
- At the next goal turn, `run_gate` in `hermes_cli/goals.py` executed it with `subprocess.run(command, shell=True, ...)` as a child of the gateway process. The terminal backend (`TERMINAL_ENV`: docker, ssh, modal, singularity) was not consulted.
- The gate stayed on the goal and ran again on later goal turns until it was removed.

##### Impact

A user on the gateway allowlist who is not a configured admin could execute arbitrary commands with the uid, environment and filesystem of the Hermes gateway process. Where the operator had set a sandboxed terminal backend to confine the agent's shell, this path ran on the gateway host instead, so that confinement did not apply.

The attacker must already be an allowed sender on a configured messaging platform. The local CLI, TUI and Desktop are not affected: their user is the operator.

##### Affected versions

`0.20.1` through `0.21.0` (releases `v2026.8.13` through `v2026.8.31`).

##### Fix

Fixed in `0.21.1` (release `v2026.9.7`) by https://github.com/NousResearch/hermes-agent/pull/101499. On messaging platforms `/goal gate add` now requires a sender listed in `allow_admin_from` (DMs) or `group_allow_admin_from` (groups) and is refused otherwise, including when no admin list is configured. Listing, removing and clearing gates are unchanged.

##### Credits

Reported by @j1v-sec. Found independently by @unsupportedpastels, whose fix (https://github.com/NousResearch/hermes-agent/pull/91677) was carried into the merged change by @teknium1.

## References

- WEB: <https://github.com/NousResearch/hermes-agent/security/advisories/GHSA-8hwc-9vw4-p6q9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-144411>
- WEB: <https://github.com/NousResearch/hermes-agent/pull/101499>
- WEB: <https://github.com/NousResearch/hermes-agent/pull/91677>
- WEB: <https://github.com/NousResearch/hermes-agent/commit/1cb3ab617363ffab9e55239a7d2ab0d6f9c10473>
- PACKAGE: <https://github.com/NousResearch/hermes-agent>
- WEB: <https://github.com/NousResearch/hermes-agent/releases/tag/v2026.9.7>
