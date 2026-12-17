---
id: "ghsa-w5f4-fx9m-m4q7"
title: "GHSA-w5f4-fx9m-m4q7: MsQuic: Improper Certificate Validation in Microsoft.Native.Quic.MsQuic.OpenSSL"
aliases:
  - "GHSA-w5f4-fx9m-m4q7"
  - "CVE-2026-105794"
order: 79738993
ghsa:
  id: "GHSA-w5f4-fx9m-m4q7"
  severity: "CRITICAL"
  published: "2026-10-06T15:33:08Z"
  modified: "2026-10-06T15:33:08Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Microsoft.Native.Quic.MsQuic.OpenSSL"
  cwes:
    - "CWE-295"
---

# GHSA-w5f4-fx9m-m4q7: MsQuic: Improper Certificate Validation in Microsoft.Native.Quic.MsQuic.OpenSSL

| Field | Value |
| --- | --- |
| Advisory | GHSA-w5f4-fx9m-m4q7 |
| Aliases | CVE-2026-105794 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-10-06T15:33:08Z |
| Modified | 2026-10-06T15:33:08Z |
| Reviewed by GitHub | 2026-10-06T15:33:08Z |
| Published by NVD | 2026-10-06T15:17:16Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Microsoft.Native.Quic.MsQuic.OpenSSL | introduced 0, fixed 2.4.20 |  |
| NuGet | Microsoft.Native.Quic.MsQuic.OpenSSL | introduced 2.5.0, fixed 2.5.11 |  |
| NuGet | Microsoft.Native.Quic.MsQuic.OpenSSL | introduced 2.6.0, fixed 2.6.1 |  |

## Details

### Summary

Improper TLS hostname verification allows a man-in-the-middle (MITM) attack on MsQuic. 

### Details

Only MsQuic with the OpenSSL and QuicTLS TLS backends is affected (the Schannel backend is not affected).

#### Patches

2.6.1, 2.5.11, and 2.4.20

### Impact

An on-path attacker could spoof a server identity by using a certificate that doesn't match the intended target server hostname.

## References

- WEB: <https://github.com/microsoft/msquic/security/advisories/GHSA-w5f4-fx9m-m4q7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105794>
- WEB: <https://github.com/microsoft/msquic/pull/6274>
- WEB: <https://github.com/microsoft/msquic/pull/6275>
- WEB: <https://github.com/microsoft/msquic/pull/6276>
- WEB: <https://github.com/microsoft/msquic/pull/6277>
- WEB: <https://github.com/microsoft/msquic/commit/0591586443cc73a2d2cfb679527d91a144b4a412>
- WEB: <https://github.com/microsoft/msquic/commit/508e811370df93e2ad848f5c78347d4fe4f65a91>
- WEB: <https://github.com/microsoft/msquic/commit/90fd45498bf9b506b8556fb407088688474d6c81>
- WEB: <https://github.com/microsoft/msquic/commit/a01333cf7c2659cce0ff03ef3f21e1ff15bb5b83>
- PACKAGE: <https://github.com/microsoft/msquic>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.4.20>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.5.11>
- WEB: <https://github.com/microsoft/msquic/releases/tag/v2.6.1>
