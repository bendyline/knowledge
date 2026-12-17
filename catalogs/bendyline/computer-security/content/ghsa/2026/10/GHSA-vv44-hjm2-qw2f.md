---
id: "ghsa-vv44-hjm2-qw2f"
title: "GHSA-vv44-hjm2-qw2f: Duplicate Advisory: Remote code execution via unsafe deserialization in multiprocess mode transport"
aliases:
  - "GHSA-vv44-hjm2-qw2f"
order: 79738992
ghsa:
  id: "GHSA-vv44-hjm2-qw2f"
  severity: "CRITICAL"
  published: "2026-10-07T12:31:58Z"
  modified: "2026-10-16T20:08:50Z"
  withdrawn: "2026-10-16T20:08:50Z"
  ecosystems:
    - "PyPI"
  packages:
    - "lmcache"
  cwes:
    - "CWE-306"
---

# GHSA-vv44-hjm2-qw2f: Duplicate Advisory: Remote code execution via unsafe deserialization in multiprocess mode transport

> This advisory was withdrawn on 2026-10-16T20:08:50Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-vv44-hjm2-qw2f |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html) |
| Published | 2026-10-07T12:31:58Z |
| Modified | 2026-10-16T20:08:50Z |
| Withdrawn | 2026-10-16T20:08:50Z |
| Reviewed by GitHub | 2026-10-16T20:08:50Z |
| Published by NVD | 2026-10-07T10:17:32Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | lmcache | introduced 0.3.9 | \< 0.5.6 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-w5f2-9q9c-ff4h. This link is maintained to preserve external references.

#### Original Description
LMCache multiprocess mode, also called distributed mode, opens an unauthenticated ZeroMQ ROUTER so worker processes can register and share KV cache blocks. Messages on that socket are msgpack. Extension code 1 is passed to DeviceIPCWrapper.Deserialize, which calls pickle.loads, while the server is still decoding request arguments and before the handler runs. A single unauthenticated ZMQ DEALER message to the transport port (default 5555) therefore executes code as the user the LMCache process runs as. Official container images run that process as root. The transport binds to localhost unless the operator sets a routable address with --host, which is how multi-node deployments let peers connect.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105192>
- WEB: <https://github.com/LMCache/LMCache>
- WEB: <https://github.com/LMCache/LMCache/blob/v0.3.9/lmcache/v1/multiprocess/custom_types.py>
- WEB: <https://github.com/LMCache/LMCache/blob/v0.5.5/lmcache/v1/platform/base/ipc_wrapper.py>
- WEB: <https://pypi.org/project/lmcache>

## Additional data

- **aliases**: (none)
