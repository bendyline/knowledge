---
id: "ghsa-cq3q-3qc2-2cpx"
title: "GHSA-cq3q-3qc2-2cpx: msquic: Remote pre-auth QUIC path-compaction UAF leading to SYSTEM DoS"
aliases:
  - "GHSA-cq3q-3qc2-2cpx"
  - "CVE-2026-139922"
order: 79738787
ghsa:
  id: "GHSA-cq3q-3qc2-2cpx"
  severity: "HIGH"
  published: "2026-12-12T00:11:37Z"
  modified: "2026-12-12T00:11:38Z"
  ecosystems:
    - "NuGet"
  packages:
    - "microsoft.native.quic.msquic.schannel"
    - "microsoft.native.quic.msquic.openssl"
  cwes:
    - "CWE-416"
---

# GHSA-cq3q-3qc2-2cpx: msquic: Remote pre-auth QUIC path-compaction UAF leading to SYSTEM DoS

| Field | Value |
| --- | --- |
| Advisory | GHSA-cq3q-3qc2-2cpx |
| Aliases | CVE-2026-139922 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-12T00:11:37Z |
| Modified | 2026-12-12T00:11:38Z |
| Reviewed by GitHub | 2026-12-12T00:11:37Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | microsoft.native.quic.msquic.schannel | introduced 2.6.0-rc, fixed 2.6.5 |  |
| NuGet | microsoft.native.quic.msquic.openssl | introduced 2.6.0-rc, fixed 2.6.5 |  |
| NuGet | microsoft.native.quic.msquic.openssl | introduced 0, fixed 2.5.14 |  |
| NuGet | microsoft.native.quic.msquic.schannel | introduced 0, fixed 2.5.14 |  |

## Details

Use after free in Microsoft QUIC allows an unauthorized attacker to execute code over a network.

https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139922

## References

- WEB: <https://github.com/microsoft/msquic/security/advisories/GHSA-cq3q-3qc2-2cpx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-139922>
- WEB: <https://github.com/dotnet/announcements/issues/536>
- PACKAGE: <https://github.com/microsoft/msquic>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.5.14>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.6.5>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139922>
