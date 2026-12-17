---
id: "ghsa-3492-cvg7-9mr2"
title: "GHSA-3492-cvg7-9mr2: djust: Multi-tenant isolation fails open on the WebSocket/SSE path, disclosing other tenants' data"
aliases:
  - "GHSA-3492-cvg7-9mr2"
  - "CVE-2026-61595"
order: 79739083
ghsa:
  id: "GHSA-3492-cvg7-9mr2"
  severity: "HIGH"
  published: "2026-09-16T15:32:10Z"
  modified: "2026-09-16T15:32:10Z"
  ecosystems:
    - "PyPI"
  packages:
    - "djust"
  cwes:
    - "CWE-636"
    - "CWE-862"
---

# GHSA-3492-cvg7-9mr2: djust: Multi-tenant isolation fails open on the WebSocket/SSE path, disclosing other tenants' data

| Field | Value |
| --- | --- |
| Advisory | GHSA-3492-cvg7-9mr2 |
| Aliases | CVE-2026-61595 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-636](https://cwe.mitre.org/data/definitions/636.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-16T15:32:10Z |
| Modified | 2026-09-16T15:32:10Z |
| Reviewed by GitHub | 2026-09-16T15:32:10Z |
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
`djust.tenants` isolation was enforced only on the HTTP path. The current tenant was stored in `threading.local()` and set exclusively by the HTTP-only `TenantMiddleware`, so on the live (WebSocket/SSE) path `get_current_tenant()` was always `None` during mount and every event handler — and the tenant-aware `QuerySet` manager failed **OPEN** (returned the unfiltered queryset, ignoring `STRICT_MODE`), disclosing **every** tenant's rows to whoever held the socket. `threading.local` was additionally shared across connections on the `sync_to_async` executor thread.

##### Patches
Fixed in **djust 1.0.7**. Tenant storage moved to a `contextvars.ContextVar` (per async task); the resolved tenant is bound around WS/SSE mount and every dispatch; both managers scope the base queryset once and fail **CLOSED** (`.none()` under the default `STRICT_MODE`); and system check **S006** warns when `STRICT_MODE=False`.

##### Workarounds
No workaround on the live path short of upgrading.

## References

- WEB: <https://github.com/djust-org/djust/security/advisories/GHSA-3492-cvg7-9mr2>
- PACKAGE: <https://github.com/djust-org/djust>
- WEB: <https://github.com/djust-org/djust/releases/tag/v1.0.7>
