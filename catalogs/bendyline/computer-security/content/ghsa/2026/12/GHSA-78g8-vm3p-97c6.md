---
id: "ghsa-78g8-vm3p-97c6"
title: "GHSA-78g8-vm3p-97c6: Theia WebSocket Origin Validation Bypass Enables Terminal Command Execution"
aliases:
  - "GHSA-78g8-vm3p-97c6"
  - "CVE-2026-10054"
order: 79738796
ghsa:
  id: "GHSA-78g8-vm3p-97c6"
  severity: "HIGH"
  published: "2026-12-03T01:03:58Z"
  modified: "2026-12-03T01:03:58Z"
  ecosystems:
    - "npm"
  packages:
    - "@theia/core"
    - "@theia/terminal"
  cwes:
    - "CWE-1385"
    - "CWE-306"
---

# GHSA-78g8-vm3p-97c6: Theia WebSocket Origin Validation Bypass Enables Terminal Command Execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-78g8-vm3p-97c6 |
| Aliases | CVE-2026-10054 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-1385](https://cwe.mitre.org/data/definitions/1385.html), [CWE-306](https://cwe.mitre.org/data/definitions/306.html) |
| Published | 2026-12-03T01:03:58Z |
| Modified | 2026-12-03T01:03:58Z |
| Reviewed by GitHub | 2026-12-03T01:03:58Z |
| Published by NVD | 2026-07-03T11:16:26Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @theia/core | introduced 1.8.1, fixed 1.73.0 |  |
| npm | @theia/terminal | introduced 1.8.1, fixed 1.73.0 |  |

## Details

##### Impact

The Theia browser backend exposes privileged terminal RPC services over WebSocket (`/services/shell-terminal`, `/services/terminals/:id`) without service-level authentication or authorization. WebSocket origin validation in `@theia/core` is fail-open: connections are accepted when the `Origin` header is missing or when no `THEIA_HOSTS` allowlist is configured (the default).

Additionally, the Socket.IO integration replaces the trusted `Origin` header with a client-supplied `fix-origin` header, which an attacker can control or omit entirely.

A foreign-origin webpage can exploit this to:
1. Connect to the `/services` WebSocket namespace from a cross-origin context
2. Open the `shell-terminal` RPC channel and invoke terminal creation
3. Connect to the resulting terminal data channel
4. Execute arbitrary commands and read their output

This affects both local development setups (drive-by attack when a user visits a malicious page) and hosted/tunneled deployments where the backend WebSocket is reachable without strong external authentication.

Any user running Theia's browser application is impacted, regardless of whether `THEIA_HOSTS` is configured.

**Affected code paths:**
- `packages/core/src/node/hosting/ws-origin-validator.ts`: fail-open when `Origin` is absent or `THEIA_HOSTS` is unset
- `packages/core/src/node/messaging/websocket-endpoint.ts`: overwrites `Origin` with attacker-controllable `fix-origin` header
- `packages/terminal/src/node/terminal-backend-module.ts`: registers terminal RPC with no auth gate
- `packages/terminal/src/node/shell-terminal-server.ts`: `create()` accepts remote-controlled options into PTY spawn

##### Workarounds

- **Set `THEIA_HOSTS`**: Configure the `THEIA_HOSTS` environment variable to a strict allowlist of expected `host:port` values (e.g., `THEIA_HOSTS=localhost:3000`). Note: this alone does not fully mitigate the issue due to the `fix-origin` header override, but it reduces the attack surface.
- **Network isolation**: Do not expose the Theia backend to untrusted networks. Use a reverse proxy with proper authentication in front of the WebSocket endpoint.
- **Disable the terminal service**: If terminal functionality is not required, exclude `@theia/terminal` from your Theia application build.

##### Resources

- [Eclipse Foundation Security Handbook: Embargoes](https://eclipse-csi.github.io/security-handbook/vulnerabilities/embargoes.html#developing-a-fix-under-an-embargo)
- [Theia `THEIA_HOSTS` documentation](https://github.com/eclipse-theia/theia/tree/master/packages/core#environment-variables)

##### Credit

- [ANWAR AYOOB] : Anwar Ayoob (`@blackmask` on Eclipse GitLab, https://github.com/AnwarAyoob on GitHub):  finder

## References

- WEB: <https://github.com/eclipse-theia/theia/security/advisories/GHSA-78g8-vm3p-97c6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-10054>
- WEB: <https://github.com/eclipse-theia/theia/commit/1635004f996d7a50fa7fb758563c29a63b900f2d>
- PACKAGE: <https://github.com/eclipse-theia/theia>
- WEB: <https://github.com/eclipse-theia/theia/releases/tag/v1.73.0>
