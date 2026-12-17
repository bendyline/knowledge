---
id: "ghsa-pg97-jvmf-qfvc"
title: "GHSA-pg97-jvmf-qfvc: djust has Cross-Site Request Forgery on the Server-Sent-Events transport: a cross-origin page can drive a victim-authenticated SSE session"
aliases:
  - "GHSA-pg97-jvmf-qfvc"
  - "CVE-2026-61593"
order: 79739083
ghsa:
  id: "GHSA-pg97-jvmf-qfvc"
  severity: "HIGH"
  published: "2026-09-16T15:45:03Z"
  modified: "2026-09-16T15:45:03Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-352"
---

# GHSA-pg97-jvmf-qfvc: djust has Cross-Site Request Forgery on the Server-Sent-Events transport: a cross-origin page can drive a victim-authenticated SSE session

| Field | Value |
| --- | --- |
| Advisory | GHSA-pg97-jvmf-qfvc |
| Aliases | CVE-2026-61593 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-352](https://cwe.mitre.org/data/definitions/352.html) |
| Published | 2026-09-16T15:45:03Z |
| Modified | 2026-09-16T15:45:03Z |
| Reviewed by GitHub | 2026-09-16T15:45:03Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | djust | introduced 0, fixed 1.0.7 |  |

## Details

##### Impact
The SSE client→server POST endpoints are `@csrf_exempt` and the SSE GET stream endpoint had no Origin check, so a cross-origin page could drive a victim-cookie-authenticated SSE session: force the victim's browser to GET the stream URL (which **creates and mounts** a LiveView as the victim) and POST to the message endpoint with `credentials: include` to **fire state-changing event handlers as the victim**. The URL `session_id` is client-chosen (validated only for UUID *format*), so it is not a CSRF token, and a JSON body sent as `text/plain` is a CORS *simple request* with no preflight.

##### Patches
Fixed in **djust 1.0.7**. All three SSE endpoints validate the request `Origin` against `ALLOWED_HOSTS` (mirroring the WebSocket CSWSH defense) and reject cross-origin requests with **403**; the POST endpoints additionally require `Content-Type: application/json` (**415** otherwise), closing the `text/plain` simple-request bypass.

##### Workarounds
Disable the SSE transport, or front it with a proxy that enforces an Origin allowlist.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-pg97-jvmf-qfvc>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
