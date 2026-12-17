---
id: "ghsa-2m57-xxmh-v696"
title: "GHSA-2m57-xxmh-v696: Eclipse Theia: SSRF and internal response disclosure via request-service RPC"
aliases:
  - "GHSA-2m57-xxmh-v696"
  - "CVE-2026-10055"
order: 79738796
ghsa:
  id: "GHSA-2m57-xxmh-v696"
  severity: "HIGH"
  published: "2026-12-03T01:14:23Z"
  modified: "2026-12-03T01:14:24Z"
  ecosystems:
    - "npm"
  packages:
    - "@theia/core"
    - "@theia/request"
  cwes:
    - "CWE-200"
    - "CWE-918"
---

# GHSA-2m57-xxmh-v696: Eclipse Theia: SSRF and internal response disclosure via request-service RPC

| Field | Value |
| --- | --- |
| Advisory | GHSA-2m57-xxmh-v696 |
| Aliases | CVE-2026-10055 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-12-03T01:14:23Z |
| Modified | 2026-12-03T01:14:24Z |
| Reviewed by GitHub | 2026-12-03T01:14:23Z |
| Published by NVD | 2026-07-03T11:16:27Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @theia/core | introduced 1.26.0, fixed 1.73.0 |  |
| npm | @theia/request | introduced 1.26.0, fixed 1.73.0 |  |

## Details

##### Impact
A client that can reach the standard browser-facing `/services` messaging endpoint can invoke the `/services/request-service` RPC with an attacker-controlled URL. The Theia backend performs the HTTP request server-side via `BackendRequestFacade` (`packages/core/src/node/request/backend-request-facade.ts`) and returns the full response body, base64-encoded via `RequestContext.compress`, back to the caller.

Because the destination URL is neither validated nor allowlisted, this is a classic Server-Side Request Forgery (SSRF). In deployments where the Theia service connection is reachable by untrusted users, a remote attacker can:

- Send HTTP requests to `localhost` or other backend-reachable hosts that are intentionally not exposed to the browser network boundary.
- Read responses from internal HTTP endpoints (administrative interfaces, cloud instance metadata services, internal APIs, etc.).
- Probe internal network topology by observing response status codes and timing.

The vulnerability is reachable through the standard Theia frontend/backend connection; no special configuration is required for the affected RPC to be exposed.

**Who is impacted:** Any Theia-based product or deployment where the backend's `/services` connection is reachable by users who should not be able to send arbitrary HTTP requests from the backend host (for example, multi-tenant or publicly-reachable Theia deployments, or single-user deployments where the backend port is exposed).

##### Workarounds

Until a patched release is available, deployers can mitigate exposure by some combination of:

- **Restrict network access to the Theia backend.** Do not expose the backend port to untrusted networks; place it behind authentication or a trusted reverse proxy.
- **Block the RPC at the proxy layer.** If a reverse proxy is in front of Theia, reject or filter messages targeting the `/services/request-service` path on the websocket/JSON-RPC channel.
- **Treat all users with access to the Theia connection as trusted.** This vulnerability is most impactful in multi-tenant or anonymous-access deployments; single-user local development is lower risk.
- **Run the Theia backend with restricted egress.** Use host- or network-level firewall rules to deny the backend process outbound access to localhost and internal subnets.

##### Resources

- Affected code:
  - `packages/core/src/node/backend-application-module.ts` (registers the `/services/request-service` connection handler)
  - `packages/core/src/node/request/backend-request-facade.ts` (`BackendRequestFacade.request` forwards the caller-supplied URL without validation)
  - `dev-packages/request/src/common-request-service.ts` (defines `REQUEST_SERVICE_PATH` and the `RequestService` interface)
  - `packages/core/src/browser/frontend-application-module.ts` and `packages/core/src/browser/request/browser-request-service.ts` (frontend side that exercises the same RPC)
- CWE-918: <https://cwe.mitre.org/data/definitions/918.html>

##### Credits

Joint disclosure. Credit all five reporters:

* ziyue0530@gmail.com (Ziyue), [https://zyy0530.github.io/](https://zyy0530.github.io/), GH user [Zyy0530](https://github.com/Zyy0530)
* 2459406270@qq.com (Chenchen), [https://7thparkk.github.io/](https://7thparkk.github.io/), GH user [7thParkk](https://github.com/7thParkk)
* cshe0476@uni.sydney.edu.au (Strick), [https://str1ckl4nd.github.io/](https://str1ckl4nd.github.io/), GH user [Str1ckl4nd](https://github.com/Str1ckl4nd)
* liyi.zhou@sydney.edu.au (Liyi), [https://lzhou1110.github.io/](https://lzhou1110.github.io/), GH user [lzhou1110](https://github.com/lzhou1110)
* chng0012@uni.sydney.edu.au (Maurice), [http://maurice.busystar.org/](http://maurice.busystar.org/), GH user [mauriceng98](https://github.com/mauriceng98)

## References

- WEB: <https://github.com/eclipse-theia/theia/security/advisories/GHSA-2m57-xxmh-v696>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-10055>
- WEB: <https://github.com/eclipse-theia/theia/commit/1635004f996d7a50fa7fb758563c29a63b900f2d>
- PACKAGE: <https://github.com/eclipse-theia/theia>
- WEB: <https://github.com/eclipse-theia/theia/releases/tag/v1.73.0>
