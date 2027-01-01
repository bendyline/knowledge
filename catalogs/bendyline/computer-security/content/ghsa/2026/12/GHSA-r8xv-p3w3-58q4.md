---
id: "ghsa-r8xv-p3w3-58q4"
title: "GHSA-r8xv-p3w3-58q4: SGLang: `/server_info` discloses the configured API keys (CVE-2026-15977)"
aliases:
  - "GHSA-r8xv-p3w3-58q4"
  - "CVE-2026-15977"
order: 79738769
ghsa:
  id: "GHSA-r8xv-p3w3-58q4"
  severity: "HIGH"
  published: "2026-12-30T21:36:24Z"
  modified: "2026-12-30T21:36:24Z"
  ecosystems:
    - "PyPI"
  packages:
    - "sglang"
  cwes:
    - "CWE-200"
    - "CWE-522"
---

# GHSA-r8xv-p3w3-58q4: SGLang: \`/server_info\` discloses the configured API keys (CVE-2026-15977)

| Field | Value |
| --- | --- |
| Advisory | GHSA-r8xv-p3w3-58q4 |
| Aliases | CVE-2026-15977 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-522](https://cwe.mitre.org/data/definitions/522.html) |
| Published | 2026-12-30T21:36:24Z |
| Modified | 2026-12-30T21:36:24Z |
| Reviewed by GitHub | 2026-12-30T21:36:24Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | sglang | introduced 0.5.8, fixed 1.0.0 |  |

## Details

##### Summary

SGLang's `/server_info` and deprecated `/get_server_info` endpoints returned sensitive configuration values, including API keys and, when configured, the SSL key-file password.

From 0.5.20, the response also included the original launch command, which could contain these credentials.

Depending on the server configuration, clients could obtain credentials that granted them additional privileges.

This is CVE-2026-15977. CVE-2026-105245 also covers this issue.

##### Impact

Disclosure of an admin key could give a client control over weight updates, LoRA loading, profiling and logging.

##### Patches

**1.0.0** is the first release to redact these credentials from server-info responses (#48518). It replaces secret values with `<redacted>`, including where they appear in the launch command.

##### Workarounds

- Block `/server_info` and `/get_server_info` at a reverse proxy.
- If native gRPC is enabled, restrict its port (`--grpc-port` or `SGLANG_GRPC_PORT`) to trusted clients. Blocking the HTTP routes alone does not cover `GetServerInfo`.
- Rotate keys and passwords that may have been exposed.

##### Credits

Reported by udolemi together with the other researchers credited on this advisory.

## References

- WEB: <https://github.com/sgl-project/sglang/security/advisories/GHSA-r8xv-p3w3-58q4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-15977>
- PACKAGE: <https://github.com/sgl-project/sglang>
- WEB: <https://thoughts.apoorvdayal.com/posts/sglang-disclosures>
