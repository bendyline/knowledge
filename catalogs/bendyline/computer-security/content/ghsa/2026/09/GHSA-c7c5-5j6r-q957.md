---
id: "ghsa-c7c5-5j6r-q957"
title: "GHSA-c7c5-5j6r-q957: djust has broken object-level access control (IDOR)"
aliases:
  - "GHSA-c7c5-5j6r-q957"
  - "CVE-2026-61596"
order: 79739083
ghsa:
  id: "GHSA-c7c5-5j6r-q957"
  severity: "HIGH"
  published: "2026-09-16T22:06:02Z"
  modified: "2026-09-16T22:06:02Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-639"
    - "CWE-862"
---

# GHSA-c7c5-5j6r-q957: djust has broken object-level access control (IDOR)

| Field | Value |
| --- | --- |
| Advisory | GHSA-c7c5-5j6r-q957 |
| Aliases | CVE-2026-61596 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-16T22:06:02Z |
| Modified | 2026-09-16T22:06:02Z |
| Reviewed by GitHub | 2026-09-16T22:06:02Z |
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
djust's per-object authorization (`get_object` + `has_object_permission`, ADR-017) was enforced on the WebSocket **mount** and **event** paths but **not** on three other render entry points: (a) the initial **HTTP GET** render, (b) **SPA `url_change`** navigation, and (c) `{% live_render %}` **embedded child** views. An authenticated user could therefore view (and on some paths act on) an object they are not authorized for by loading the page directly, navigating to it via SPA url-change, or composing it as an embedded child — a classic IDOR / broken object-level access control on object-scoped views.

##### Patches
Fixed in **djust 1.0.7**. All render entry points now route through a shared `enforce_object_permission` chokepoint: HTTP GET returns **403**, `url_change` emits a `permission_denied` frame and skips the render, and `{% live_render %}` (eager + lazy) refuses the embed. Views without a custom `get_object` are unaffected (no-op).

##### Workarounds
No reliable workaround short of upgrading. Do not expose object-scoped views through the HTTP-GET / url_change / live_render paths until patched.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-c7c5-5j6r-q957>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
