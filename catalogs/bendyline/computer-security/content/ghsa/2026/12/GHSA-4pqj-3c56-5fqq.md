---
id: "ghsa-4pqj-3c56-5fqq"
title: "GHSA-4pqj-3c56-5fqq: OpenClaw : Workspace dotenv files could override provider credentials"
aliases:
  - "GHSA-4pqj-3c56-5fqq"
  - "CVE-2026-59261"
order: 79738777
ghsa:
  id: "GHSA-4pqj-3c56-5fqq"
  severity: "HIGH"
  published: "2026-12-22T22:46:54Z"
  modified: "2026-12-22T22:46:55Z"
  ecosystems:
    - "npm"
  packages:
    - "openclaw"
  cwes:
    - "CWE-184"
    - "CWE-200"
---

# GHSA-4pqj-3c56-5fqq: OpenClaw : Workspace dotenv files could override provider credentials

| Field | Value |
| --- | --- |
| Advisory | GHSA-4pqj-3c56-5fqq |
| Aliases | CVE-2026-59261 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-184](https://cwe.mitre.org/data/definitions/184.html), [CWE-200](https://cwe.mitre.org/data/definitions/200.html) |
| Published | 2026-12-22T22:46:54Z |
| Modified | 2026-12-22T22:46:55Z |
| Reviewed by GitHub | 2026-12-22T22:46:54Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | openclaw | introduced 0, fixed 2026.5.28 |  |

## Details

##### Summary

Workspace dotenv files could override provider credentials. In affected versions, a lower-trust caller or configured input path could expose data or credentials that should have remained within the trusted boundary.

This advisory is scoped to the named feature and configuration. It does not change OpenClaw's trusted-operator model: authenticated Gateway operators, installed plugins, and intentional local execution surfaces remain trusted unless a separate policy, approval, allowlist, sandbox, or auth boundary is crossed.

##### Impact

When the affected feature is enabled and reachable, this could expose data or credentials that should have remained within the trusted boundary. Practical impact depends on the operator's configuration and whether lower-trust input can reach that path.

##### Patched Versions

The first stable patched version is `2026.5.28`.

##### Mitigations

Upgrade to OpenClaw `2026.5.28` or later. Before upgrading, restrict the affected feature to trusted operators or disable it when it is not needed. As general hardening, keep channel and tool allowlists narrow, avoid sharing one Gateway between mutually untrusted users, and disable the affected feature when it is not needed.

## References

- WEB: <https://github.com/openclaw/openclaw/security/advisories/GHSA-4pqj-3c56-5fqq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-59261>
- WEB: <https://github.com/openclaw/openclaw/pull/83655>
- WEB: <https://github.com/openclaw/openclaw/commit/85277c2db1fa98af84b234df91bbab1f87a37d96>
- PACKAGE: <https://github.com/openclaw/openclaw>
- WEB: <https://github.com/openclaw/openclaw/releases/tag/v2026.5.28>
- WEB: <https://www.vulncheck.com/advisories/openclaw-credential-override-via-workspace-dotenv-files>
