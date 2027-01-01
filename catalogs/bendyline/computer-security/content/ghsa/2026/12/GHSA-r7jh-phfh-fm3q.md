---
id: "ghsa-r7jh-phfh-fm3q"
title: "GHSA-r7jh-phfh-fm3q: Nginx UI: Debug request-trace endpoints leak plaintext credentials to read-only (api:read) personal access tokens"
aliases:
  - "GHSA-r7jh-phfh-fm3q"
  - "CVE-2026-161188"
order: 79738770
ghsa:
  id: "GHSA-r7jh-phfh-fm3q"
  severity: "HIGH"
  published: "2026-12-29T18:02:22Z"
  modified: "2026-12-29T18:02:23Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/0xJacky/Nginx-UI"
  cwes:
    - "CWE-200"
    - "CWE-532"
---

# GHSA-r7jh-phfh-fm3q: Nginx UI: Debug request-trace endpoints leak plaintext credentials to read-only (api\:read) personal access tokens

| Field | Value |
| --- | --- |
| Advisory | GHSA-r7jh-phfh-fm3q |
| Aliases | CVE-2026-161188 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-532](https://cwe.mitre.org/data/definitions/532.html) |
| Published | 2026-12-29T18:02:22Z |
| Modified | 2026-12-29T18:02:23Z |
| Reviewed by GitHub | 2026-12-29T18:02:22Z |
| Published by NVD | 2026-12-28T19:18:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/0xJacky/Nginx-UI | introduced 1.9.10-0.20260730024017-2b3007ca4e73, fixed 1.9.10-0.20261105023258-e9c97f2e470c |  |

## Details

##### Summary
Nginx UI mounted the cosy debug router under `/api/debug`, which any authenticated caller could reach, including `api:read` service tokens. It served an in-memory trace store of audited requests and responses, and pprof. The audit sanitizer only redacted login and second-factor bodies. Credentials submitted elsewhere stayed in plain text in that store and in the configured audit log sink: password changes, user creation, settings, DNS and notifier credentials, and certificate keys.

##### Impact
A holder of a read-only `api:read` token could read credentials that administrators submitted while the token was valid, and use them to take over accounts or DNS provider accounts.

##### Patches
Fixed in v3.0.0 (d29d549d04, e9c97f2e47). `/api/debug` is no longer served. Audit logs now redact credential-bearing routes, credential-like headers, query parameters and JSON fields, and private keys, from a per-request snapshot.

##### Workarounds
Until you upgrade, revoke `api:read` tokens held by anyone who shouldn't see credentials. After you upgrade, rotate passwords and provider credentials that were submitted while such tokens existed.

##### Credits
Reported by Sai Sreewathsa Kovalluri, Shon Babu and Kannan K (Innspark Solutions).

## References

- WEB: <https://github.com/0xJacky/nginx-ui/security/advisories/GHSA-r7jh-phfh-fm3q>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-161188>
- WEB: <https://github.com/0xJacky/nginx-ui/commit/d29d549d043e00ea911a70dfc2181e75985fcdd1>
- WEB: <https://github.com/0xJacky/nginx-ui/commit/e9c97f2e470c5a824ddbb74a6699672810971875>
- PACKAGE: <https://github.com/0xJacky/nginx-ui>
- WEB: <https://github.com/0xJacky/nginx-ui/releases/tag/v3.0.0>
