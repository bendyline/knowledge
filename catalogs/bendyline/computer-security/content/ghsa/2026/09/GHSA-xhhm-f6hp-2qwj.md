---
id: "ghsa-xhhm-f6hp-2qwj"
title: "GHSA-xhhm-f6hp-2qwj: djust has an authorization bypass on the WebSocket/SSE mount path"
aliases:
  - "GHSA-xhhm-f6hp-2qwj"
  - "CVE-2026-61594"
order: 79739083
ghsa:
  id: "GHSA-xhhm-f6hp-2qwj"
  severity: "CRITICAL"
  published: "2026-09-16T21:58:05Z"
  modified: "2026-09-16T21:58:05Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-306"
    - "CWE-862"
---

# GHSA-xhhm-f6hp-2qwj: djust has an authorization bypass on the WebSocket/SSE mount path

| Field | Value |
| --- | --- |
| Advisory | GHSA-xhhm-f6hp-2qwj |
| Aliases | CVE-2026-61594 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-16T21:58:05Z |
| Modified | 2026-09-16T21:58:05Z |
| Reviewed by GitHub | 2026-09-16T21:58:05Z |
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
The live (WebSocket) transport authorizes a mount via `check_view_auth`, not Django's `View.dispatch()` chain. As a result, standard Django authorization — `LoginRequiredMixin`, `PermissionRequiredMixin`, `UserPassesTestMixin`, `@method_decorator(login_required, name="dispatch")`, and custom `dispatch()` guards — **and** the djust admin extension's staff gate (applied only in the HTTP `as_view` wrapper) were enforced on the initial HTTP GET but **silently bypassed over WebSocket**, where all events and state flow. An anonymous or under-privileged client could open a WebSocket and mount such a view — including admin list/create/change/delete — and dispatch its handlers.

##### Patches
Fixed in **djust 1.0.7**. `check_view_auth` now honors the Django `AccessMixin` family on every transport; a new system check **S004** fails loud at startup on auth patterns the runtime cannot safely replay (decorator/overridden-`dispatch` forms); and the admin base mixin declares `login_required = True` + an active-staff `check_permissions` gate.

##### Workarounds
Gate views using djust's `login_required` / `permission_required` / `check_permissions` attributes (honored on all transports) rather than HTTP-only mixins/decorators.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-xhhm-f6hp-2qwj>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
