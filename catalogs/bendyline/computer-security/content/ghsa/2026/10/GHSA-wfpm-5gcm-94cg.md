---
id: "ghsa-wfpm-5gcm-94cg"
title: "GHSA-wfpm-5gcm-94cg: Socket.IO: Prototype Pollution via Unsafe Client Session Lookup"
aliases:
  - "GHSA-wfpm-5gcm-94cg"
  - "CVE-2026-102600"
order: 79738994
ghsa:
  id: "GHSA-wfpm-5gcm-94cg"
  severity: "HIGH"
  published: "2026-10-05T23:44:21Z"
  modified: "2026-10-05T23:44:21Z"
  ecosystems:
    - "npm"
  packages:
    - "@socket.io/cluster-engine"
  cwes:
    - "CWE-20"
---

# GHSA-wfpm-5gcm-94cg: Socket.IO: Prototype Pollution via Unsafe Client Session Lookup

| Field | Value |
| --- | --- |
| Advisory | GHSA-wfpm-5gcm-94cg |
| Aliases | CVE-2026-102600 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html) |
| Published | 2026-10-05T23:44:21Z |
| Modified | 2026-10-05T23:44:21Z |
| Reviewed by GitHub | 2026-10-05T23:44:21Z |
| Published by NVD | 2026-09-29T16:17:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @socket.io/cluster-engine | introduced 0, fixed 0.1.1 |  |

## Details

##### Impact

This is a **prototype pollution / improper client lookup** vulnerability in `@socket.io/cluster-engine`.

Servers using `@socket.io/cluster-engine` may be impacted when attacker-controlled session IDs are processed in clustered deployments. A malicious client could use special property names such as `__proto__`, `constructor`, or other inherited object keys as a session identifier, causing the server to read properties from the object prototype chain instead of only real connected clients.

The impact is **denial of service** through process crash.

Applications not using `@socket.io/cluster-engine` are not affected by this specific issue.

Affected versions:

*  `@socket.io/cluster-engine@0.1.0`

##### Patches

The issue was fixed in:

*  `@socket.io/cluster-engine@0.1.1`

##### Workarounds

If upgrading immediately is not possible, users can reduce exposure by:

- Rejecting or sanitizing suspicious session IDs before they reach the cluster engine.
- Running the cluster engine behind trusted infrastructure that prevents arbitrary clients from crafting raw Engine.IO session-related requests.

These workarounds are defense-in-depth only. Upgrading to a patched version is recommended.

## References

- WEB: <https://github.com/socketio/socket.io/security/advisories/GHSA-wfpm-5gcm-94cg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102600>
- WEB: <https://github.com/socketio/socket.io/commit/830e3642ebb8dc3784eb749b0a004fe2b932b429>
- PACKAGE: <https://github.com/socketio/socket.io>
- WEB: <https://github.com/socketio/socket.io/releases/tag/@socket.io/cluster-engine@0.1.1>
