---
id: "ghsa-crg9-c62w-j2p5"
title: "GHSA-crg9-c62w-j2p5: OpenClaw : OpenShell filesystem mutations could race path validation"
aliases:
  - "GHSA-crg9-c62w-j2p5"
  - "CVE-2026-100597"
order: 79738777
ghsa:
  id: "GHSA-crg9-c62w-j2p5"
  severity: "HIGH"
  published: "2026-12-22T22:46:23Z"
  modified: "2026-12-22T22:46:24Z"
  ecosystems:
    - "npm"
  packages:
    - "openclaw"
  cwes:
    - "CWE-367"
---

# GHSA-crg9-c62w-j2p5: OpenClaw : OpenShell filesystem mutations could race path validation

| Field | Value |
| --- | --- |
| Advisory | GHSA-crg9-c62w-j2p5 |
| Aliases | CVE-2026-100597 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:H/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-367](https://cwe.mitre.org/data/definitions/367.html) |
| Published | 2026-12-22T22:46:23Z |
| Modified | 2026-12-22T22:46:24Z |
| Reviewed by GitHub | 2026-12-22T22:46:23Z |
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

OpenShell filesystem mutations could race path validation. In affected versions, `remove`, `mkdir`, or `rename` could act on a different filesystem target after OpenClaw completed its sandbox path-safety check.

This advisory is scoped to OpenShell local mirror mutations during a concurrent path change. It does not rely on an operator intentionally granting host filesystem access outside the sandbox.

##### Impact

An attacker able to win the filesystem race could cause a sandboxed operation to mutate a host path outside the intended mirror root. Practical impact could include unauthorized deletion, directory creation, or rename operations with the OpenClaw process user's permissions.

##### Patched Versions

The first stable patched version is `2026.7.1`.

##### Mitigations

upgrade to `openclaw@2026.7.1` or later. Before upgrading, disable OpenShell filesystem mutation operations for lower-trust workloads and avoid concurrent changes to mirror paths.

## References

- WEB: <https://github.com/openclaw/openclaw/security/advisories/GHSA-crg9-c62w-j2p5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100597>
- WEB: <https://github.com/openclaw/openclaw/commit/c6f5725906dcaaaeeb0b5942addc844ffc579caf>
- PACKAGE: <https://github.com/openclaw/openclaw>
- WEB: <https://github.com/openclaw/openclaw/releases/tag/v2026.7.1>
- WEB: <https://www.vulncheck.com/advisories/openclaw-before-2026.7.1-path-traversal-via-filesystem-race>
