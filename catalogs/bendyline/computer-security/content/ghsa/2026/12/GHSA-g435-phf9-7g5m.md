---
id: "ghsa-g435-phf9-7g5m"
title: "GHSA-g435-phf9-7g5m: Istio: istiod crash (DoS) via an endpointless DNS ServiceEntry attached to a waypoint"
aliases:
  - "GHSA-g435-phf9-7g5m"
  - "CVE-2026-145371"
order: 79738795
ghsa:
  id: "GHSA-g435-phf9-7g5m"
  severity: "HIGH"
  published: "2026-12-04T22:59:18Z"
  modified: "2026-12-04T22:59:18Z"
  ecosystems:
    - "Go"
  packages:
    - "istio.io/istio"
  cwes:
    - "CWE-476"
---

# GHSA-g435-phf9-7g5m: Istio: istiod crash (DoS) via an endpointless DNS ServiceEntry attached to a waypoint

| Field | Value |
| --- | --- |
| Advisory | GHSA-g435-phf9-7g5m |
| Aliases | CVE-2026-145371 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:N/I:N/A:H` |
| Weaknesses | [CWE-476](https://cwe.mitre.org/data/definitions/476.html) |
| Published | 2026-12-04T22:59:18Z |
| Modified | 2026-12-04T22:59:18Z |
| Reviewed by GitHub | 2026-12-04T22:59:18Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | istio.io/istio | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261203004151-e22a6713da06 |  |

## Details

##### Summary

In ambient mode, a DNS or DNS_ROUND_ROBIN ServiceEntry that is enrolled in a waypoint but resolves to no endpoints makes istiod panic with a nil pointer dereference while generating the waypoint's inbound clusters. Any user who can create a ServiceEntry in a namespace that uses a waypoint can trigger it with namespace-scoped permissions alone, and istiod crash-loops until the ServiceEntry is removed

##### Details

For STRICT_DNS and LOGICAL_DNS clusters with no locality endpoints, buildCluster deliberately returns nil and records the DNSNoEndpointClusters metric (pilot/pkg/networking/core/cluster_builder.go). A DNS ServiceEntry maps to STRICT_DNS and DNS_ROUND_ROBIN to LOGICAL_DNS, so either builds to nil when it has no endpoints — for example when its workloadSelector matches no workloads. STATIC ServiceEntries are not affected (they map to EDS clusters).

The waypoint inbound path did not handle that nil: buildWaypointInboundVIPCluster (pilot/pkg/networking/core/cluster_waypoint.go) assigns the buildCluster result and immediately passes it to getOrCreateIstioMetadata(localCluster.cluster), dereferencing it. All append sites in buildWaypointInboundVIP, including the ambient east-west gateway path, go through this function. The equivalent outbound path already guards against the nil.

No recover() protects CDS generation, so the panic takes istiod down, and it crash-loops while the offending ServiceEntry exists.

The fix returns early when the built cluster is nil and filters nil clusters out of the inbound-VIP result. Skipping the cluster is safe for the waypoint listeners: waypoint RDS is generated with ValidateClusters: false, so the omitted cluster causes no NACK, and traffic to the (endpointless) service gets a 503 (HTTP) or a closed connection (TCP), matching outbound sidecar behavior.

Fixes are available in 1.32.1, 1.31.5 and 1.30.9.

##### Workaround

Restrict who may create or edit `ServiceEntry` resources in namespaces enrolled in a waypoint (RBAC or admission policy).
Avoid DNS / DNS_ROUND_ROBIN ServiceEntries that can resolve to zero endpoints (for example a workloadSelector that matches no workloads) in waypoint-enrolled namespaces.

##### Proof of concept

Run Istio in ambient mode and deploy a waypoint for a namespace.
Enroll the namespace (or a service) in the waypoint with the istio.io/use-waypoint label.
Create a DNS (or DNS_ROUND_ROBIN) ServiceEntry in that namespace whose workloadSelector matches no workloads, so it has no endpoints.
istiod panics with a nil pointer dereference while generating the waypoint's inbound clusters and crash-loops until the ServiceEntry is deleted.
Expected: the endpointless cluster is skipped and istiod keeps serving.
Observed: istiod crashes.

##### Impact

Denial of service against the istiod control plane. A tenant with only namespace-scoped ServiceEntry create permission can crash istiod for the whole mesh, crossing the namespace-to-control-plane trust boundary. Configuration distribution and certificate rotation stall mesh-wide until the ServiceEntry is removed; the data plane keeps serving its last-known configuration. Requires ambient mode with a waypoint-enrolled namespace. No confidentiality or integrity impact.

## References

- WEB: <https://github.com/istio/istio/security/advisories/GHSA-g435-phf9-7g5m>
- WEB: <https://github.com/istio/istio/commit/6b287ae54b044448ccbb4d2c045f959021b56e17>
- WEB: <https://github.com/istio/istio/commit/b9ef120222c5c97a117382bc999900323727f25b>
- WEB: <https://github.com/istio/istio/commit/bc80e3c2eb672352541197081f7609aa9b854b12>
- PACKAGE: <https://github.com/istio/istio>
- WEB: <https://github.com/istio/istio/releases/tag/1.30.9>
- WEB: <https://github.com/istio/istio/releases/tag/1.31.5>
- WEB: <https://github.com/istio/istio/releases/tag/1.32.1>
