---
id: "ghsa-pq7j-f95f-qfcv"
title: "GHSA-pq7j-f95f-qfcv: Claude Code: Plugin Hash Pin Bypass Allows Bypass of Hash Pinning"
aliases:
  - "GHSA-pq7j-f95f-qfcv"
  - "CVE-2026-86063"
order: 79738984
ghsa:
  id: "GHSA-pq7j-f95f-qfcv"
  severity: "HIGH"
  published: "2026-10-15T20:22:07Z"
  modified: "2026-10-15T20:22:07Z"
  ecosystems:
    - "npm"
  packages:
    - "@anthropic-ai/claude-code"
  cwes:
    - "CWE-494"
    - "CWE-829"
---

# GHSA-pq7j-f95f-qfcv: Claude Code: Plugin Hash Pin Bypass Allows Bypass of Hash Pinning

| Field | Value |
| --- | --- |
| Advisory | GHSA-pq7j-f95f-qfcv |
| Aliases | CVE-2026-86063 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:A/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-494](https://cwe.mitre.org/data/definitions/494.html), [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Published | 2026-10-15T20:22:07Z |
| Modified | 2026-10-15T20:22:07Z |
| Reviewed by GitHub | 2026-10-15T20:22:07Z |
| Published by NVD | 2026-10-13T19:21:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @anthropic-ai/claude-code | introduced 0, fixed 2.1.179 |  |

## Details

The plugin install flow in Claude Code and Claude Desktop checked out a marketplace's pinned commit SHA using `git checkout` without verifying that the resulting HEAD matched the pinned SHA. An attacker controlling a plugin's upstream repository could create a branch named identically to the pinned 40-character SHA, causing the checkout to silently resolve to the attacker's branch tip instead of the reviewed commit, resulting in attacker-controlled code being installed bypassing the pinned hash. Exploitation required a user to install a malicious plugin, pin to a safe hash, and for the plugin source to be hosted on a git host that permitted SHA-shaped branch names.

Users on standard Claude Code auto-update have received this fix already. Users performing manual updates are advised to update to the latest version.

Thank you to Or Nevo Michrowski of Air Security for reporting this issue.

## References

- WEB: <https://github.com/anthropics/claude-code/security/advisories/GHSA-pq7j-f95f-qfcv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-86063>
- PACKAGE: <https://github.com/anthropics/claude-code>
- WEB: <https://github.com/anthropics/claude-code/releases/tag/v2.1.179>
