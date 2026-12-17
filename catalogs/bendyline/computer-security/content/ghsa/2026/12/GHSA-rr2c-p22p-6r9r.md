---
id: "ghsa-rr2c-p22p-6r9r"
title: "GHSA-rr2c-p22p-6r9r: Istio: Ambient mode mTLS bypass via PeerAuthentication bug"
aliases:
  - "GHSA-rr2c-p22p-6r9r"
  - "CVE-2026-145364"
order: 79738795
ghsa:
  id: "GHSA-rr2c-p22p-6r9r"
  severity: "HIGH"
  published: "2026-12-04T22:07:09Z"
  modified: "2026-12-04T22:07:09Z"
  ecosystems:
    - "Go"
  packages:
    - "istio.io/istio"
  cwes:
    - "CWE-693"
    - "CWE-783"
---

# GHSA-rr2c-p22p-6r9r: Istio: Ambient mode mTLS bypass via PeerAuthentication bug

| Field | Value |
| --- | --- |
| Advisory | GHSA-rr2c-p22p-6r9r |
| Aliases | CVE-2026-145364 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html), [CWE-783](https://cwe.mitre.org/data/definitions/783.html) |
| Published | 2026-12-04T22:07:09Z |
| Modified | 2026-12-04T22:07:09Z |
| Reviewed by GitHub | 2026-12-04T22:07:09Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | istio.io/istio | introduced 0.0.0-20260112152740-3af7534ca9a9, fixed 0.0.0-20261106211527-30de921835cb |  |

## Details

##### Summary

A boolean operator-precedence bug in `convertPeerAuthentication()` (`pilot/pkg/serviceregistry/ambient/authorization.go`) makes Istio ambient mode silently drop per-port STRICT mTLS enforcement. The mesh-level check is missing the "workload-level policy is unset" guard, so the port is wrongly treated as already covered by the mesh-wide STRICT policy.


##### Details

A boolean operator-precedence error in `convertPeerAuthentication()`  ( `pilot/pkg/serviceregistry/ambient/authorization.go` ) causes Istio ambient mode to silently skip enforcement of a portLevelMtls  STRICT setting.

When a workload-level `PeerAuthentication` has mode `PERMISSIVE` or `DISABLE`, it can also set `portLevelMtls` to `STRICT` on a specific port. If the namespace has no `STRICT` `PeerAuthentication` and the mesh-wide (root namespace) `PeerAuthentication` is `STRICT`, the port is wrongly treated as already enforced by the parent policy. The "workload-level policy is unset" guard applies only to the namespace-level check. The mesh-level check is evaluated without it.

As a result, the per-port `DENY` policy is not generated and not sent to ztunnel. The workload still references it by name, which leaves a dangling reference. ztunnel then accepts plaintext connections on a port the operator configured to require mTLS. Sidecar mode enforces `STRICT` correctly in the same configuration, so this is an ambient-only divergence. There is no error or warning.

Fixes are available in 1.31.4 and 1.30.8.

##### Workarounds

Until you can upgrade, use one of these:

- Set the workload-level `PeerAuthentication` `mtls.mode` to `STRICT`, and use `portLevelMtls` with `PERMISSIVE` only for the ports that need plaintext.
- Add a namespace-level `STRICT` `PeerAuthentication` in the affected namespace.

##### Proof of concept

* Ambient mode. 
* The mesh-wide `PeerAuthentication` in `istio-system` is `STRICT`, and the namespace has no `PeerAuthentication`.

```yaml
apiVersion: security.istio.io/v1
kind: PeerAuthentication
metadata:
  name: workload-port-strict
spec:
  selector:
    matchLabels:
      app: workload
  mtls:
    mode: PERMISSIVE
  portLevelMtls:
    8443:
      mode: STRICT
```

Send plaintext from a non-mesh client to port 8443:

```bash
curl -sv --max-time 5 http://workload:8443/
```

| Parent of STRICT | Result |
| --- | --- |
| Mesh-wide STRICT (bug) | HTTP 200, plaintext accepted |
| Namespace-wide STRICT (control) | Connection reset, rejected |

In the bug case, ztunnel has no `converted_peer_authentication_workload-port-strict` policy, but the workload still references it by name.

**Cause:** in `convertPeerAuthentication()`, `A || (B && C) || D` should be `A || (B && (C || D))`. The mesh-level check (D) skips the port without the "workload-level unset" guard (B).

## References

- WEB: <https://github.com/istio/istio/security/advisories/GHSA-rr2c-p22p-6r9r>
- WEB: <https://github.com/istio/istio/commit/03a427bc69a4621d2e6006c0f18bc873a6d23d3a>
- WEB: <https://github.com/istio/istio/commit/30de921835cb2e1ca5ae4538cccc7b4f2beeaa29>
- WEB: <https://github.com/istio/istio/commit/33369baf78eb3219f712fe48e8074f90d51f0202>
- WEB: <https://github.com/istio/istio/commit/7bc0eb20bc839d467968b426d73e42dd7addaba3>
- PACKAGE: <https://github.com/istio/istio>
- WEB: <https://github.com/istio/istio/releases/tag/1.30.8>
- WEB: <https://github.com/istio/istio/releases/tag/1.31.4>
- WEB: <https://github.com/istio/istio/releases/tag/1.32.0>
