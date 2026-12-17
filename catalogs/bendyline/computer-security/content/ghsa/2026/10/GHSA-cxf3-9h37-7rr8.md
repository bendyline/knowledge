---
id: "ghsa-cxf3-9h37-7rr8"
title: "GHSA-cxf3-9h37-7rr8: Echo: Rejected WebSocket upgrades can bypass Echo route-level access controls"
aliases:
  - "GHSA-cxf3-9h37-7rr8"
  - "CVE-2026-118264"
order: 79738976
ghsa:
  id: "GHSA-cxf3-9h37-7rr8"
  severity: "CRITICAL"
  published: "2026-10-23T20:49:37Z"
  modified: "2026-10-28T19:21:31Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/labstack/echo/v4"
    - "github.com/labstack/echo/v5"
  cwes:
    - "CWE-444"
    - "CWE-863"
---

# GHSA-cxf3-9h37-7rr8: Echo: Rejected WebSocket upgrades can bypass Echo route-level access controls

| Field | Value |
| --- | --- |
| Advisory | GHSA-cxf3-9h37-7rr8 |
| Aliases | CVE-2026-118264 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-444](https://cwe.mitre.org/data/definitions/444.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-23T20:49:37Z |
| Modified | 2026-10-28T19:21:31Z |
| Reviewed by GitHub | 2026-10-23T20:49:37Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/labstack/echo/v4 | introduced 4.0.0, fixed 4.16.1 |  |
| Go | github.com/labstack/echo/v5 | introduced 5.0.0, fixed 5.4.1 |  |

## Details

#### Impact

Echo's Proxy middleware selected a raw tunnel when the client requested a WebSocket upgrade, before validating whether the configured upstream accepted it. If the upstream returned an ordinary HTTP response and kept the connection alive, subsequent HTTP requests on that connection were forwarded directly to the same upstream without passing through Echo's router or route-specific middleware.

This can bypass authentication or authorization enforced only at Echo's routes. Exploitation requires an accessible proxy route, an upstream that rejects the upgrade without closing the connection, and a target resource on that upstream without independent authorization. The issue does not provide arbitrary-host proxying or bypass the upstream's own authentication.

#### Affected versions and patch

The raw proxy implementation is present throughout the v4 and v5 release lines up to v4.16.0 and v5.4.0. Runtime reproductions confirmed v4.15.0, v4.16.0, v5.0.0 and v5.4.0; source history also shows the missing upgrade-response validation in v4.0.0.

Upgrade to [v4.16.1](https://github.com/labstack/echo/releases/tag/v4.16.1) or [v5.4.1](https://github.com/labstack/echo/releases/tag/v5.4.1). The patch routes WebSocket upgrades through Go's HTTP reverse proxy and enters a tunnel only after a valid upstream upgrade response. Rejected upgrades remain ordinary HTTP requests.

Fix commits: [v4](https://github.com/labstack/echo/commit/3fb0ba7e17645bb65611e2a08875d0a2f65c421f), [v5](https://github.com/labstack/echo/commit/1855061e572ae9dab727c811d8382f266bfbaaec).

#### Workarounds

Reject WebSocket upgrade requests before they reach affected Echo proxy routes, or enforce authorization independently at every upstream resource. Merely returning a non-101 response from the upstream does not prevent the vulnerable raw tunnel.

#### Credits

Reported by @Duodum.

## References

- WEB: <https://github.com/labstack/echo/security/advisories/GHSA-cxf3-9h37-7rr8>
- WEB: <https://github.com/labstack/echo/commit/1855061e572ae9dab727c811d8382f266bfbaaec>
- WEB: <https://github.com/labstack/echo/commit/3fb0ba7e17645bb65611e2a08875d0a2f65c421f>
- PACKAGE: <https://github.com/labstack/echo>
- WEB: <https://github.com/labstack/echo/releases/tag/v4.16.1>
- WEB: <https://github.com/labstack/echo/releases/tag/v5.4.1>
