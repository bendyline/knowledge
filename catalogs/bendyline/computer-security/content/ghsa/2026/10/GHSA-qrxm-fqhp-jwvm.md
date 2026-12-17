---
id: "ghsa-qrxm-fqhp-jwvm"
title: "GHSA-qrxm-fqhp-jwvm: undici vulnerable to Denial of Service via TLS 1.2 certificate-changing renegotiation"
aliases:
  - "GHSA-qrxm-fqhp-jwvm"
  - "CVE-2026-87018"
order: 79738972
ghsa:
  id: "GHSA-qrxm-fqhp-jwvm"
  severity: "HIGH"
  published: "2026-10-27T19:02:21Z"
  modified: "2026-10-27T19:02:21Z"
  ecosystems:
    - "npm"
  packages:
    - "undici"
  cwes:
    - "CWE-248"
    - "CWE-617"
---

# GHSA-qrxm-fqhp-jwvm: undici vulnerable to Denial of Service via TLS 1.2 certificate-changing renegotiation

| Field | Value |
| --- | --- |
| Advisory | GHSA-qrxm-fqhp-jwvm |
| Aliases | CVE-2026-87018 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html), [CWE-617](https://cwe.mitre.org/data/definitions/617.html) |
| Published | 2026-10-27T19:02:21Z |
| Modified | 2026-10-27T19:02:21Z |
| Reviewed by GitHub | 2026-10-27T19:02:21Z |
| Published by NVD | 2026-10-15T19:17:46Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | undici | introduced 4.2.1, fixed 6.29.1 |  |
| npm | undici | introduced 7.0.0, fixed 7.30.1 |  |
| npm | undici | introduced 8.0.0, fixed 8.12.2 |  |

## Details

#### Impact

undici crashes the client process when a TLS 1.2 server renegotiates after the connection is established and presents a different, CA-trusted certificate whose hostname does not match the requested host. Node.js re-runs hostname verification on the renegotiated handshake and destroys the socket with `ERR_TLS_CERT_ALTNAME_INVALID`. undici's established socket error handler asserted that this error code could never occur, so the peer-controlled error became an uncaught `AssertionError` that terminates the Node.js process. Both the HTTP/1.1 and HTTP/2 paths are affected.

A malicious or compromised HTTPS endpoint reached through undici or the global `fetch()` can crash the client with a single server-initiated renegotiation, taking down all in-flight requests and background work in the process. Only TLS 1.2 is affected, because TLS 1.3 does not support renegotiation. Exploitation does not require a CA compromise: the attacker controls the endpoint and can present two ordinary valid certificates, the first matching the requested URL and the second intentionally not matching it.

#### Patches

Upgrade to undici 6.29.1, 7.30.1, or 8.12.2.

#### Workarounds

Restrict outbound connections to TLS 1.3, for example by setting `connect: { minVersion: 'TLSv1.3', maxVersion: 'TLSv1.3' }` on the client or agent, so that renegotiation cannot occur, when the target endpoints support TLS 1.3.

## References

- WEB: <https://github.com/nodejs/undici/security/advisories/GHSA-qrxm-fqhp-jwvm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-87018>
- WEB: <https://github.com/nodejs/undici/commit/12cfd96c3f430897656e3edc1c5e02be8c1cd309>
- WEB: <https://github.com/nodejs/undici/commit/b40fbfc0651703cf9fa9f6ced68b679f28d8bb28>
- WEB: <https://github.com/nodejs/undici/commit/e257e9f8fb42eedd50727b9cf65e548c8925e4a8>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/nodejs/undici>
- WEB: <https://github.com/nodejs/undici/releases/tag/v6.29.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v7.30.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v8.12.2>
