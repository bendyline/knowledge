---
id: "ghsa-4jrm-58g5-fxfv"
title: "GHSA-4jrm-58g5-fxfv: MsQuic use-after-free in NEWCONNECTIONID processing allows remote code execution"
aliases:
  - "GHSA-4jrm-58g5-fxfv"
  - "CVE-2026-135352"
order: 79738788
ghsa:
  id: "GHSA-4jrm-58g5-fxfv"
  severity: "CRITICAL"
  published: "2026-12-11T22:35:09Z"
  modified: "2026-12-11T22:35:11Z"
  ecosystems:
    - "NuGet"
  packages:
    - "microsoft.native.quic.msquic.schannel"
    - "microsoft.native.quic.msquic.openssl"
  cwes:
    - "CWE-416"
---

# GHSA-4jrm-58g5-fxfv: MsQuic use-after-free in NEWCONNECTIONID processing allows remote code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-4jrm-58g5-fxfv |
| Aliases | CVE-2026-135352 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-12-11T22:35:09Z |
| Modified | 2026-12-11T22:35:11Z |
| Reviewed by GitHub | 2026-12-11T22:35:09Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | microsoft.native.quic.msquic.schannel | introduced 0, fixed 2.5.14 |  |
| NuGet | microsoft.native.quic.msquic.openssl | introduced 0, fixed 2.5.14 |  |
| NuGet | microsoft.native.quic.msquic.schannel | introduced 2.6.0-rc, fixed 2.6.5 |  |
| NuGet | microsoft.native.quic.msquic.openssl | introduced 2.6.0-rc, fixed 2.6.5 |  |

## Details

Use after free in Microsoft QUIC allows an unauthorized attacker to execute code over a network.

https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135352

## References

- WEB: <https://github.com/dotnet/runtime/security/advisories/GHSA-xgmw-vgg5-rr4v>
- WEB: <https://github.com/microsoft/msquic/security/advisories/GHSA-4jrm-58g5-fxfv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-135352>
- WEB: <https://github.com/dotnet/announcements/issues/535>
- PACKAGE: <https://github.com/microsoft/msquic>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.5.14>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.6.5>
