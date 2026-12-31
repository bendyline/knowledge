---
id: "ghsa-qq8c-fch4-cxq7"
title: "GHSA-qq8c-fch4-cxq7: fastCRW: Admin and metrics routes are not covered by API key authentication, and CORS defaults to permissive"
aliases:
  - "GHSA-qq8c-fch4-cxq7"
  - "CVE-2026-102288"
order: 79738777
ghsa:
  id: "GHSA-qq8c-fch4-cxq7"
  severity: "HIGH"
  published: "2026-12-22T19:44:39Z"
  modified: "2026-12-22T19:44:40Z"
  ecosystems:
    - "crates.io"
  packages:
    - "crw-server"
  cwes:
    - "CWE-306"
    - "CWE-942"
---

# GHSA-qq8c-fch4-cxq7: fastCRW: Admin and metrics routes are not covered by API key authentication, and CORS defaults to permissive

| Field | Value |
| --- | --- |
| Advisory | GHSA-qq8c-fch4-cxq7 |
| Aliases | CVE-2026-102288 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:L` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-942](https://cwe.mitre.org/data/definitions/942.html) |
| Published | 2026-12-22T19:44:39Z |
| Modified | 2026-12-22T19:44:40Z |
| Reviewed by GitHub | 2026-12-22T19:44:39Z |
| Published by NVD | 2026-12-11T23:17:46Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| crates.io | crw-server | introduced 0, fixed 0.26.1 |  |

## Details

##### Impact

In `crw-server` before 0.26.1 the API key authentication layer was applied only to the API router. Three operational routes were mounted on the base router and therefore sat outside that boundary:

- `POST /admin/breakers/reset`
- `GET /metrics`
- `GET /metrics/renderer-breakers`

On a deployment that had API keys configured, these three routes were still reachable with no credential. The whole application was additionally wrapped in a permissive CORS layer, so they answered with `Access-Control-Allow-Origin: *` and could be driven cross-origin from any website an operator happened to visit.

An unauthenticated caller could reset the renderer circuit breakers (availability tampering) and read internal telemetry. Deployments with no API keys configured were already fully open by design, which is documented behaviour, but the permissive CORS default widened that exposure to any web page in the operator's browser.

This is not remote code execution, and the SSRF protections in `url_safety.rs` were unaffected.

##### Patches

Fixed in 0.26.1. The three routes were moved inside the authenticated router, so they now require a key whenever keys are configured. The permissive CORS default was replaced with an explicit allowlist (`server.cors_allowed_origins`) that is empty by default, meaning no CORS headers are emitted at all unless an operator opts in, and `*` is rejected as an allowlist entry. Regression tests cover both the auth boundary and the non-listed origin case.

##### Workarounds

If you cannot upgrade, block `/admin/*` and `/metrics*` at your reverse proxy and do not expose the server directly to untrusted networks.

##### Related

- Fix commit: 1a662473
- Release: v0.26.1

## References

- WEB: <https://github.com/fastcrw/crw/security/advisories/GHSA-qq8c-fch4-cxq7>
- WEB: <https://github.com/us/crw/security/advisories/GHSA-qq8c-fch4-cxq7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102288>
- WEB: <https://github.com/fastcrw/crw/commit/1a662473da9a98173c4f7e6d42280049799d3895>
- WEB: <https://github.com/fastcrw/crw/releases/tag/v0.26.1>
- PACKAGE: <https://github.com/us/crw>
