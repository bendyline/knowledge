---
id: "ghsa-r567-vfff-9c27"
title: "GHSA-r567-vfff-9c27: Istio: istiod crash (DoS) on an xDS NACK for an unsubscribed resource type"
aliases:
  - "GHSA-r567-vfff-9c27"
  - "CVE-2026-145368"
order: 79738795
ghsa:
  id: "GHSA-r567-vfff-9c27"
  severity: "HIGH"
  published: "2026-12-04T22:57:53Z"
  modified: "2026-12-04T22:57:53Z"
  ecosystems:
    - "Go"
  packages:
    - "istio.io/istio"
  cwes:
    - "CWE-476"
---

# GHSA-r567-vfff-9c27: Istio: istiod crash (DoS) on an xDS NACK for an unsubscribed resource type

| Field | Value |
| --- | --- |
| Advisory | GHSA-r567-vfff-9c27 |
| Aliases | CVE-2026-145368 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:N/I:N/A:H` |
| Weaknesses | [CWE-476](https://cwe.mitre.org/data/definitions/476.html) |
| Published | 2026-12-04T22:57:53Z |
| Modified | 2026-12-04T22:57:53Z |
| Reviewed by GitHub | 2026-12-04T22:57:53Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | istio.io/istio | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261203004201-f36614deb086 |  |

## Details

##### Summary

A discovery request with error_detail set (an xDS NACK) for a resource type the stream never subscribed to makes istiod dereference a nil pointer and exit. Both the state-of-the-world and delta ADS paths are affected. The plaintext xDS port 15010 requires no authentication, so any workload that can reach istiod can crash the control plane, and repeating the request keeps it down.

##### Details

When a discovery request carries error_detail, istiod records the error against the stream's WatchedResource for that type URL, inside the UpdateWatchedResource closure of ShouldRespond (pkg/xds/server.go) for state-of-the-world ADS, and shouldRespondDelta (pilot/pkg/xds/delta.go) for delta ADS. Neither closure handles a type the stream never subscribed to: Proxy.UpdateWatchedResource (pilot/pkg/model/context.go) passes a nil WatchedResource into the closure, which dereferences it.

Nothing on the xDS stream path recovers the panic — istiod registers gRPC interceptors for unary calls only — so the whole process exits. The request does not need to be the first on the stream; any NACK naming an unwatched type triggers it.

Port 15010 serves xDS over plaintext without authenticating the client (XDS_AUTH_PLAINTEXT defaults to false). Port 15012 requires mTLS but accepts any valid workload identity in the mesh.

The fix returns early from the closure when there is no WatchedResource to update. The NACK is still logged and counted in the pilot_total_xds_rejects metric.

Fixes are available in 1.32.1, 1.31.5 and 1.30.9.

##### Workaround

* Restrict network access to istiod port 15010 with a Kubernetes NetworkPolicy (or an equivalent firewall rule) so only trusted sources can reach it. Sidecars and gateways connect over the mTLS port 15012 by default and do not need 15010.
* No configuration-only mitigation exists for port 15012: any workload with a valid mesh identity can trigger the crash there, so upgrading is the only complete fix.

##### Proof of concept

1. Install any affected Istio version with default settings.
2. From a client that can reach istiod's xDS port (for example via `kubectl -n istio-system port-forward`), open an ADS stream and send a single discovery request that has `error_detail` set and a `type_url` the stream has not subscribed to (for example the `Cluster` type).
3. istiod panics with a nil pointer dereference and the pod's `RESTARTS` count increases.
4. Repeating the request keeps istiod in `CrashLoopBackOff`.

**Expected:** istiod logs the NACK and keeps serving.
**Observed:** the istiod process crashes. The delta ADS path fails the same way.

##### Impact

Denial of service against the istiod control plane, with no credentials required on port `15010` (or any workload identity on `15012`). While istiod is down, configuration changes — including security-policy updates — stop propagating, certificate issuance stalls, and the sidecar injection and validation webhooks fail mesh-wide. In multi-cluster or multi-primary deployments a single request can take down the shared control plane for every served cluster. No confidentiality or integrity impact.

## References

- WEB: <https://github.com/istio/istio/security/advisories/GHSA-r567-vfff-9c27>
- WEB: <https://github.com/istio/istio/commit/6db50ef5c57f93e0d4bbae9012fe0be2b94308c3>
- WEB: <https://github.com/istio/istio/commit/8356c6fd86d082b23564d906a394041cb08eb847>
- WEB: <https://github.com/istio/istio/commit/c57599b1da59a608da1c602d24a96140e02363b3>
- PACKAGE: <https://github.com/istio/istio>
- WEB: <https://github.com/istio/istio/releases/tag/1.30.9>
- WEB: <https://github.com/istio/istio/releases/tag/1.31.5>
- WEB: <https://github.com/istio/istio/releases/tag/1.32.1>
