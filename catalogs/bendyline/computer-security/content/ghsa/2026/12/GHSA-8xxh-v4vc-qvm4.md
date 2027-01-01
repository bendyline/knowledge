---
id: "ghsa-8xxh-v4vc-qvm4"
title: "GHSA-8xxh-v4vc-qvm4: OpenClaw : Cron tool could accept mixed-case command payloads"
aliases:
  - "GHSA-8xxh-v4vc-qvm4"
  - "CVE-2026-100580"
order: 79738777
ghsa:
  id: "GHSA-8xxh-v4vc-qvm4"
  severity: "HIGH"
  published: "2026-12-22T22:45:16Z"
  modified: "2026-12-22T22:45:17Z"
  ecosystems:
    - "npm"
  packages:
    - "openclaw"
  cwes:
    - "CWE-178"
    - "CWE-863"
---

# GHSA-8xxh-v4vc-qvm4: OpenClaw : Cron tool could accept mixed-case command payloads

| Field | Value |
| --- | --- |
| Advisory | GHSA-8xxh-v4vc-qvm4 |
| Aliases | CVE-2026-100580 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-178](https://cwe.mitre.org/data/definitions/178.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-22T22:45:16Z |
| Modified | 2026-12-22T22:45:17Z |
| Reviewed by GitHub | 2026-12-22T22:45:16Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | openclaw | introduced 0, fixed 2026.7.1 |  |

## Details

##### Summary

Cron tool could accept mixed-case command payloads. In affected versions, a mixed-case payload kind could pass the agent-facing shell-execution guard and later normalize into a command job.

This advisory is scoped to cron jobs created or edited through the model-facing `cron` tool. Direct CLI and authorized Gateway scheduling surfaces remain trusted operator controls.

##### Impact

An actor able to steer a tool-enabled agent could create a persistent cron job that executed attacker-selected commands with the OpenClaw process user's privileges. Practical impact includes access to host files, credentials, and scheduled service availability.

##### Patched Versions

The first stable patched version is `2026.7.1`.

##### Mitigations

upgrade to `openclaw@2026.7.1` or later. Before upgrading, remove the `cron` tool from agents exposed to lower-trust content and inspect scheduled jobs for command payloads.

## References

- WEB: <https://github.com/openclaw/openclaw/security/advisories/GHSA-8xxh-v4vc-qvm4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100580>
- WEB: <https://github.com/openclaw/openclaw/pull/101350>
- WEB: <https://github.com/openclaw/openclaw/commit/9133d552ac19ebea40403f58a04415ea75053c25>
- PACKAGE: <https://github.com/openclaw/openclaw>
- WEB: <https://github.com/openclaw/openclaw/releases/tag/v2026.7.1>
- WEB: <https://www.vulncheck.com/advisories/openclaw-before-2026.7.1-remote-code-execution-via-cron-tool>
