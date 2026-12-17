---
id: "ghsa-m9gg-hp2v-232j"
title: "GHSA-m9gg-hp2v-232j: @grpc/grpc-js: In certain configurations, getAuthContext can return unauthorized certificates as though they were authorized"
aliases:
  - "GHSA-m9gg-hp2v-232j"
  - "CVE-2026-101916"
order: 79739069
ghsa:
  id: "GHSA-m9gg-hp2v-232j"
  severity: "HIGH"
  published: "2026-09-30T15:35:53Z"
  modified: "2026-09-30T15:35:53Z"
  ecosystems:
    - "npm"
  packages:
    - "@grpc/grpc-js"
  cwes:
    - "CWE-295"
---

# GHSA-m9gg-hp2v-232j: @grpc/grpc-js: In certain configurations, getAuthContext can return unauthorized certificates as though they were authorized

| Field | Value |
| --- | --- |
| Advisory | GHSA-m9gg-hp2v-232j |
| Aliases | CVE-2026-101916 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-09-30T15:35:53Z |
| Modified | 2026-09-30T15:35:53Z |
| Reviewed by GitHub | 2026-09-30T15:35:53Z |
| Published by NVD | 2026-09-28T21:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @grpc/grpc-js | introduced 0, fixed 1.13.6 |  |
| npm | @grpc/grpc-js | introduced 1.14.0, fixed 1.14.5 |  |

## Details

##### Impact
When server credentials are created with the `requireClientCertificate` option set to `false`, `getAuthContext` does not distinguish between authorized and unauthorized certificates in its return value. This can create improper authentication vulnerabilities for `@grpc/grpc-js` users who use the result of `getAuthContext` for authentication.

In particular, `@grpc/grpc-js-xds` can both set the `requireClientCertificate` option to `false` and use the return value of `getAuthContext` for RBAC authentication in some configurations.

##### Patches

This vulenrability is fixed in 1.13.6 and 1.14.5.

##### Workarounds
`@grpc/grpc-js` users using `getAuthContext` this way can avoid this problem by setting `requireClientCertificate` to `true`. `@grpc/grpc-js-xds` users using RBAC can avoid this by setting the `require_client_certificate` field to `true` in the DownstreamTlsContext in the xDS configuration.

## References

- WEB: <https://github.com/grpc/grpc-node/security/advisories/GHSA-m9gg-hp2v-232j>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-101916>
- WEB: <https://github.com/grpc/grpc-node/commit/2a84ec8b01b9db68ed9d2b117a53a81449edb8ee>
- WEB: <https://github.com/grpc/grpc-node/commit/b4e0079c6d22a2adedfcac748e0bc083f783bc7c>
- PACKAGE: <https://github.com/grpc/grpc-node>
- WEB: <https://github.com/grpc/grpc-node/releases/tag/@grpc/grpc-js%401.14.5>
