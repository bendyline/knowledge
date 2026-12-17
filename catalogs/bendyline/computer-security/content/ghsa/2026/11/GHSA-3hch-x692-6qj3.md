---
id: "ghsa-3hch-x692-6qj3"
title: "GHSA-3hch-x692-6qj3: GPUStack: Missing authorization on several cluster and resource endpoints allows cross-user access and cluster takeover"
aliases:
  - "GHSA-3hch-x692-6qj3"
  - "CVE-2026-103002"
order: 79738889
ghsa:
  id: "GHSA-3hch-x692-6qj3"
  severity: "HIGH"
  published: "2026-11-10T15:57:20Z"
  modified: "2026-11-10T15:57:20Z"
  ecosystems:
    - "PyPI"
  packages:
    - "gpustack"
  cwes:
    - "CWE-639"
    - "CWE-862"
---

# GHSA-3hch-x692-6qj3: GPUStack: Missing authorization on several cluster and resource endpoints allows cross-user access and cluster takeover

| Field | Value |
| --- | --- |
| Advisory | GHSA-3hch-x692-6qj3 |
| Aliases | CVE-2026-103002 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-11-10T15:57:20Z |
| Modified | 2026-11-10T15:57:20Z |
| Reviewed by GitHub | 2026-11-10T15:57:20Z |
| Published by NVD | 2026-11-04T22:17:44Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | gpustack | introduced 2.2.0, fixed 2.2.2 |  |

## Details

##### Impact

An authenticated non-administrative user could access a Kubernetes cluster they are not authorized to access through GPUStack's Kubernetes API proxy.

The `cluster_apiserver_proxy` handler did not perform a resource-level authorization check before forwarding requests to the selected cluster. Requests were forwarded through a worker using its Kubernetes ServiceAccount credentials.

Depending on the permissions granted to that ServiceAccount, an attacker could read sensitive Kubernetes resources, create or modify workloads, or delete resources and disrupt services. Creating attacker-controlled workloads could result in code execution in the target cluster.

Exploitation requires a Kubernetes-provider cluster with a reachable worker. The operations available to the attacker are limited by the worker's ServiceAccount permissions.

##### Patches

Fixed in `gpustack` `v2.2.2`.

##### Workarounds

Restrict access to the GPUStack instance to trusted administrator accounts until upgrading.

## References

- WEB: <https://github.com/gpustack/gpustack/security/advisories/GHSA-3hch-x692-6qj3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-103002>
- WEB: <https://github.com/gpustack/gpustack/pull/5911>
- WEB: <https://github.com/gpustack/gpustack/pull/5936>
- WEB: <https://github.com/gpustack/gpustack/commit/363191fa1da7e1426c6041f78b3cf00aff2622fe>
- WEB: <https://github.com/gpustack/gpustack/commit/cdd67467e0f314609dc82216e142940d321abfed>
- PACKAGE: <https://github.com/gpustack/gpustack>
- WEB: <https://github.com/gpustack/gpustack/releases/tag/v2.2.2>
