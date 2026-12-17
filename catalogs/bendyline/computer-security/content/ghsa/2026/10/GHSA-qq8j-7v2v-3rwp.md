---
id: "ghsa-qq8j-7v2v-3rwp"
title: "GHSA-qq8j-7v2v-3rwp: undici WebSocket client vulnerable to Denial of Service via failed HTTP/2 handshake"
aliases:
  - "GHSA-qq8j-7v2v-3rwp"
  - "CVE-2026-109855"
order: 79738972
ghsa:
  id: "GHSA-qq8j-7v2v-3rwp"
  severity: "HIGH"
  published: "2026-10-27T16:09:45Z"
  modified: "2026-10-27T16:09:45Z"
  ecosystems:
    - "npm"
  packages:
    - "undici"
  cwes:
    - "CWE-248"
    - "CWE-754"
---

# GHSA-qq8j-7v2v-3rwp: undici WebSocket client vulnerable to Denial of Service via failed HTTP/2 handshake

| Field | Value |
| --- | --- |
| Advisory | GHSA-qq8j-7v2v-3rwp |
| Aliases | CVE-2026-109855 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html), [CWE-754](https://cwe.mitre.org/data/definitions/754.html) |
| Published | 2026-10-27T16:09:45Z |
| Modified | 2026-10-27T16:09:45Z |
| Reviewed by GitHub | 2026-10-27T16:09:45Z |
| Published by NVD | 2026-10-15T09:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | undici | introduced 8.11.0, fixed 8.11.2 |  |

## Details

##### Impact

undici's experimental WebSocket client (enabled by default via `allowH2: true`) crashes the Node.js process when it connects to a malicious server over HTTP/2. If the server answers the WebSocket upgrade with a response that fails handshake validation, undici aborts the request, but the abort is a no-op because the request is already marked completed, so the underlying `ClientHttp2Stream` is left open with no error listener. When the server then destroys the connection, the orphaned stream emits an unhandled `error` and the process exits. A remote, unauthenticated server can therefore deny service to any client that opens a WebSocket to it over HTTP/2. undici 8.11.0 and 8.11.1 are affected; the regression was introduced in 8.11.0.

##### Patches

Upgrade to `8.11.2`.

##### Workarounds

Set `allowH2: false` to disable HTTP/2 for WebSocket connections, or avoid opening WebSocket connections to untrusted servers, until upgrading.

## References

- WEB: <https://github.com/nodejs/undici/security/advisories/GHSA-qq8j-7v2v-3rwp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-109855>
- WEB: <https://github.com/nodejs/undici/pull/5873>
- WEB: <https://github.com/nodejs/undici/commit/dd28c5c55f4a25f7c441fd4365b1191f96c3b8bf>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/nodejs/undici>
- WEB: <https://github.com/nodejs/undici/releases/tag/v8.11.2>
