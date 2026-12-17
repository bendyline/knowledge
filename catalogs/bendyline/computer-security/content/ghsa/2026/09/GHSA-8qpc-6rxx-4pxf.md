---
id: "ghsa-8qpc-6rxx-4pxf"
title: "GHSA-8qpc-6rxx-4pxf: Duplicate Advisory: vllm p2p never connected zmq_exhaustion"
aliases:
  - "GHSA-8qpc-6rxx-4pxf"
order: 79739077
ghsa:
  id: "GHSA-8qpc-6rxx-4pxf"
  severity: "HIGH"
  published: "2026-09-22T00:30:55Z"
  modified: "2026-10-27T14:45:47Z"
  withdrawn: "2026-10-27T14:45:47Z"
  ecosystems:
    - "PyPI"
  packages:
    - "vllm"
  cwes:
    - "CWE-770"
---

# GHSA-8qpc-6rxx-4pxf: Duplicate Advisory: vllm p2p never connected zmq_exhaustion

> This advisory was withdrawn on 2026-10-27T14:45:47Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-8qpc-6rxx-4pxf |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-09-22T00:30:55Z |
| Modified | 2026-10-27T14:45:47Z |
| Withdrawn | 2026-10-27T14:45:47Z |
| Reviewed by GitHub | 2026-10-27T14:45:47Z |
| Published by NVD | 2026-09-21T22:17:01Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | vllm | introduced 0, fixed 0.30.0 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-frvg-qw88-hww9. This link is maintained to preserve external references.

#### Original Description
vLLM through 0.29.0 contains a denial of service vulnerability in P2P KV offloading when OffloadingConnector is configured with TieringOffloadingSpec and a peer-to-peer secondary tier. Attackers can supply arbitrary remote host and port values in kv_transfer_params to create unreachable peer sessions that retain ZeroMQ sockets until the context quota is exhausted, causing an uncaught ZMQError that crashes EngineCore and stops all inference.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-94624>
- WEB: <https://github.com/vllm-project/vllm/pull/51504>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/vllm/PYSEC-2026-4006.yaml>
- WEB: <https://github.com/vllm-project/vllm>
- WEB: <https://github.com/vllm-project/vllm/blob/v0.29.0/vllm/v1/kv_offload/tiering/p2p/control/zmq.py#L240-L260>
- WEB: <https://github.com/vllm-project/vllm/blob/v0.29.0/vllm/v1/kv_offload/tiering/p2p/manager.py#L667-L677>
- WEB: <https://www.vulncheck.com/advisories/vllm-through-0.29.0-denial-of-service-via-unbounded-p2p-kv-offloading-sessions>

## Additional data

- **aliases**: (none)
