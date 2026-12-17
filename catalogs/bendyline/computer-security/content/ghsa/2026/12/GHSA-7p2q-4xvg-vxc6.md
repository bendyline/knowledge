---
id: "ghsa-7p2q-4xvg-vxc6"
title: "GHSA-7p2q-4xvg-vxc6: Istio: istiod crash (DoS) when a ServiceEntry claims an IP-addressed waypoint's address"
aliases:
  - "GHSA-7p2q-4xvg-vxc6"
  - "CVE-2026-144420"
order: 79738795
ghsa:
  id: "GHSA-7p2q-4xvg-vxc6"
  severity: "HIGH"
  published: "2026-12-04T21:25:58Z"
  modified: "2026-12-04T22:19:21Z"
  ecosystems:
    - "Go"
  packages:
    - "istio.io/istio"
  cwes:
    - "CWE-248"
---

# GHSA-7p2q-4xvg-vxc6: Istio: istiod crash (DoS) when a ServiceEntry claims an IP-addressed waypoint's address

| Field | Value |
| --- | --- |
| Advisory | GHSA-7p2q-4xvg-vxc6 |
| Aliases | CVE-2026-144420 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-12-04T21:25:58Z |
| Modified | 2026-12-04T22:19:21Z |
| Reviewed by GitHub | 2026-12-04T21:25:58Z |
| Published by NVD | 2026-12-04T21:17:55Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | istio.io/istio | introduced 0.0.0-20251015190908-65bd03319f07, fixed 0.0.0-20261019151659-6b4910717df4 |  |

## Details

##### Summary

A ServiceEntry that claims an IP-addressed waypoint's address crashes istiod mesh-wide (ambient mode) and it crash-loops until the ServiceEntry is removed.


##### Details

In ambient mode istiod resolves an IP-addressed waypoint's owning service by (network, IP), with no namespace in the key. The EDS shim uses krt.FetchOne over the ServicesByAddress index in RegisterEdsShim (pilot/pkg/serviceregistry/ambient/sidecar_interop.go); when two services share the address it panics ("FetchOne found for more than 1 item") on a krt goroutine and takes istiod down. A ServiceEntry with spec.addresses set to the waypoint ClusterIP, in any namespace, creates the collision, and it persists so istiod crash-loops until the ServiceEntry is deleted.

##### Patches
Fixes are available in 1.29.9, 1.30.6 and 1.31.2
Workarounds: delete the colliding ServiceEntry; restrict who may create ServiceEntry resources; or avoid IP-addressed waypoints (a waypoint reports a hostname by default, which is used instead).

##### Proof of concept

1. Deploy an IP-addressed waypoint (annotate the Gateway networking.istio.io/address-type: IPAddress so its status shows only the ClusterIP, e.g. 10.223.9.31).
2. Bind a service with istio.io/use-waypoint and istio.io/ingress-use-waypoint: "true".
3. Create a ServiceEntry in any namespace with spec.addresses: ["10.223.9.31"].
4. istiod panics and crash-loops within seconds; deleting the ServiceEntry recovers it.

##### Impact

Denial of service against the istiod control plane. A tenant with ServiceEntry-create in their own namespace can crash istiod for the whole mesh by targeting a waypoint address in another namespace, crossing a namespace boundary. Config distribution and certificate rotation stall mesh-wide until the ServiceEntry is removed. Ambient mode with an IP-addressed waypoint only.

## References

- WEB: <https://github.com/istio/istio/security/advisories/GHSA-7p2q-4xvg-vxc6>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-144420>
- WEB: <https://github.com/istio/istio/pull/62315>
- WEB: <https://github.com/istio/istio/pull/62310>
- WEB: <https://github.com/istio/istio/pull/62292>
- WEB: <https://github.com/istio/istio/pull/62290>
- WEB: <https://github.com/istio/istio/pull/62288>
- WEB: <https://github.com/istio/istio/commit/7c4fb4f7e1057bc5a5d14a29dea7420618f3b78b>
- WEB: <https://github.com/istio/istio/commit/6b4910717df4b01be13cf9cc56c96c7c9224b9db>
- WEB: <https://github.com/istio/istio/commit/609ed70577bb9fd3d75ef99829cd1a8a5fe91270>
- WEB: <https://github.com/istio/istio/commit/23fd872995a9faef6aa63f78a478d16f2800ccdd>
- WEB: <https://github.com/istio/istio/commit/03c28ba9d1e6e232ee9be04a194a8b661a5c4fbb>
- WEB: <https://github.com/istio/istio/releases/tag/1.29.9>
- WEB: <https://github.com/istio/istio/releases/tag/1.30.6>
- WEB: <https://github.com/istio/istio/releases/tag/1.31.2>
- WEB: <https://github.com/istio/istio/releases/tag/1.32.0>
- WEB: <https://istio.io/latest/news/security/istio-security-2026-007>
- PACKAGE: <https://github.com/istio/istio>
