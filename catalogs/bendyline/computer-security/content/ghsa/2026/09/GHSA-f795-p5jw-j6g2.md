---
id: "ghsa-f795-p5jw-j6g2"
title: "GHSA-f795-p5jw-j6g2: djust: SSE sessions are not bound to the authenticated user; the client-chosen session_id is the sole authorization capability (session hijack)"
aliases:
  - "GHSA-f795-p5jw-j6g2"
  - "CVE-2026-61592"
order: 79739083
ghsa:
  id: "GHSA-f795-p5jw-j6g2"
  severity: "HIGH"
  published: "2026-09-16T21:53:43Z"
  modified: "2026-09-16T21:53:43Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-384"
    - "CWE-639"
    - "CWE-862"
---

# GHSA-f795-p5jw-j6g2: djust: SSE sessions are not bound to the authenticated user; the client-chosen session_id is the sole authorization capability (session hijack)

| Field | Value |
| --- | --- |
| Advisory | GHSA-f795-p5jw-j6g2 |
| Aliases | CVE-2026-61592 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-384](https://cwe.mitre.org/data/definitions/384.html), [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-16T21:53:43Z |
| Modified | 2026-09-16T21:53:43Z |
| Reviewed by GitHub | 2026-09-16T21:53:43Z |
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
SSE sessions were keyed solely by a **client-chosen** `session_id` with no binding to the authenticated user — a control the WebSocket transport has but that was dropped on SSE. An attacker who learns (or a victim who leaks) a `session_id` could connect to the message endpoint and dispatch event handlers that execute with the **victim's identity and state**.

##### Patches
Fixed in **djust 1.0.7**. Each SSE session is bound to its owning principal at creation and cross-principal access is rejected; SSE session creation is additionally capped per principal.

##### Workarounds
Disable the SSE transport short of upgrading.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-f795-p5jw-j6g2>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
