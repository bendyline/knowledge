---
id: "ghsa-j3hg-9rp3-5hw9"
title: "GHSA-j3hg-9rp3-5hw9: Nginx UI: Unauthenticated signed-request body staging can exhaust temporary storage"
aliases:
  - "GHSA-j3hg-9rp3-5hw9"
  - "CVE-2026-107805"
order: 79738990
ghsa:
  id: "GHSA-j3hg-9rp3-5hw9"
  severity: "HIGH"
  published: "2026-10-09T20:57:08Z"
  modified: "2026-10-09T20:57:08Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/0xJacky/Nginx-UI"
  cwes:
    - "CWE-400"
---

# GHSA-j3hg-9rp3-5hw9: Nginx UI: Unauthenticated signed-request body staging can exhaust temporary storage

| Field | Value |
| --- | --- |
| Advisory | GHSA-j3hg-9rp3-5hw9 |
| Aliases | CVE-2026-107805 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-10-09T20:57:08Z |
| Modified | 2026-10-09T20:57:08Z |
| Reviewed by GitHub | 2026-10-09T20:57:08Z |
| Published by NVD | 2026-10-09T15:17:09Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/0xJacky/Nginx-UI | introduced 1.9.10-0.20260729084040-acb59fdd81db, fixed 1.9.10-0.20260901043436-8c9b9a1aff21 |  |

## Details

#### Summary

In Nginx UI versions 2.5.0 through 2.5.x, the node-signature authentication path staged an attacker-controlled request body in a temporary file and synchronized it to disk before validating the body digest and cryptographic signature. An unauthenticated remote client that can reach the API can provide syntactically valid signature metadata and cause storage and I/O consumption before the request is rejected.

#### Impact

Concurrent malicious requests can consume temporary filesystem capacity, disk I/O, and request-processing resources, potentially disrupting Nginx UI and other services that share the filesystem. The issue affects availability only; it does not bypass authentication and does not provide confidentiality or integrity impact. Deployment-specific reverse-proxy body limits, filesystem quotas, and concurrency limits may reduce practical impact.

#### Remediation

Upgrade to Nginx UI 2.6.0 or later. The fix authenticates signed request metadata before staging the body and enforces an application-level streaming size limit with cleanup for rejected requests.

Fix commit: https://github.com/0xJacky/nginx-ui/commit/8c9b9a1aff218ee6c980d047b750e49da3c46796

## References

- WEB: <https://github.com/0xJacky/nginx-ui/security/advisories/GHSA-j3hg-9rp3-5hw9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-107805>
- WEB: <https://github.com/0xJacky/nginx-ui/commit/8c9b9a1aff218ee6c980d047b750e49da3c46796>
- PACKAGE: <https://github.com/0xJacky/nginx-ui>
- WEB: <https://github.com/0xJacky/nginx-ui/releases/tag/v2.6.0>
