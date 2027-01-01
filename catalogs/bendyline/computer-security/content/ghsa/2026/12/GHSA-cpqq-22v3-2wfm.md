---
id: "ghsa-cpqq-22v3-2wfm"
title: "GHSA-cpqq-22v3-2wfm: SGLang: Unauthenticated model weight exfiltration and tampering through distributed weight-transfer endpoints (CVE-2026-15978)"
aliases:
  - "GHSA-cpqq-22v3-2wfm"
  - "CVE-2026-15978"
order: 79738769
ghsa:
  id: "GHSA-cpqq-22v3-2wfm"
  severity: "CRITICAL"
  published: "2026-12-30T21:44:40Z"
  modified: "2026-12-30T21:44:41Z"
  ecosystems:
    - "PyPI"
  packages:
    - "sglang"
  cwes:
    - "CWE-200"
    - "CWE-306"
    - "CWE-862"
---

# GHSA-cpqq-22v3-2wfm: SGLang: Unauthenticated model weight exfiltration and tampering through distributed weight-transfer endpoints (CVE-2026-15978)

| Field | Value |
| --- | --- |
| Advisory | GHSA-cpqq-22v3-2wfm |
| Aliases | CVE-2026-15978 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-12-30T21:44:40Z |
| Modified | 2026-12-30T21:44:41Z |
| Reviewed by GitHub | 2026-12-30T21:44:40Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | sglang | introduced 0.4.0, fixed 1.0.0 |  |

## Details

##### Summary

SGLang's weight-transfer endpoints let an HTTP caller do two things:

- enroll an address it controls as a member of the distributed process group, and then have the server broadcast every model weight to it;
- push weights into the served model.

Before 1.0.0 these endpoints needed no credential on servers started without API keys (the default), so anyone who could reach the HTTP port could use them.

CVE-2026-15978 covers weight disclosure through the two broadcast endpoints. This advisory also covers related access to read and replace weights through three other endpoints fixed in the same release, which is why it includes an integrity impact.

##### Details

Affected endpoints:

- `/init_weights_send_group_for_remote_instance` and `/send_weights_to_remote_instance` (from 0.5.3rc0; first stable release 0.5.3), which broadcast the weights to the enrolled address;
- `/init_weights_update_group`, `/update_weights_from_distributed` and `/get_weights_by_name` (from 0.4.0), which read or replace weights.

They cross from the HTTP control plane into the `torch.distributed` model-management plane.

##### Impact

- Theft of proprietary model weights.
- Silent replacement of weights to change model behaviour.

Both apply on servers reachable without API keys.

##### Patches

Fixed in **1.0.0** (#49895, #49896). These routes now require `--admin-api-key` and are refused with 403 when no admin key is configured.

##### Workarounds

- Restrict these routes to trusted administrators at the network boundary or a reverse proxy. If you use an admin key on an affected release, also block untrusted access to both `/server_info` and `/get_server_info`, which disclose it before 1.0.0 (CVE-2026-15977), and rotate any keys that may have been exposed. Do not rely on API keys alone.

## References

- WEB: <https://github.com/sgl-project/sglang/security/advisories/GHSA-cpqq-22v3-2wfm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-15978>
- PACKAGE: <https://github.com/sgl-project/sglang>
- WEB: <https://thoughts.apoorvdayal.com/posts/sglang-disclosures>
