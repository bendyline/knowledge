---
id: "ghsa-vc2v-76pw-4v95"
title: "GHSA-vc2v-76pw-4v95: compression vulnerable to Denial of Service via memory leak on premature response close"
aliases:
  - "GHSA-vc2v-76pw-4v95"
  - "CVE-2026-87776"
order: 79738994
ghsa:
  id: "GHSA-vc2v-76pw-4v95"
  severity: "HIGH"
  published: "2026-10-05T23:28:01Z"
  modified: "2026-10-05T23:28:01Z"
  ecosystems:
    - "npm"
  packages:
    - "compression"
  cwes:
    - "CWE-401"
    - "CWE-459"
---

# GHSA-vc2v-76pw-4v95: compression vulnerable to Denial of Service via memory leak on premature response close

| Field | Value |
| --- | --- |
| Advisory | GHSA-vc2v-76pw-4v95 |
| Aliases | CVE-2026-87776 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-401](https://cwe.mitre.org/data/definitions/401.html), [CWE-459](https://cwe.mitre.org/data/definitions/459.html) |
| Published | 2026-10-05T23:28:01Z |
| Modified | 2026-10-05T23:28:01Z |
| Reviewed by GitHub | 2026-10-05T23:28:01Z |
| Published by NVD | 2026-09-11T12:16:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | compression | introduced 0, fixed 1.8.2 |  |

## Details

##### Impact

A vulnerability in compression `< 1.8.2` allows an attacker to trigger a Denial of Service (DoS) by disconnecting while a compressed response is being sent. When the client aborts the connection before the response finishes, the zlib stream created to compress that response is never destroyed, so each aborted compressed response leaks its native zlib memory. Repeated aborted requests can exhaust available memory. All applications using compression are affected.

##### Patches

Users should upgrade to `1.8.2`.

##### Workarounds

None.

## References

- WEB: <https://github.com/expressjs/compression/security/advisories/GHSA-vc2v-76pw-4v95>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-87776>
- WEB: <https://github.com/expressjs/compression/commit/151f63e91e1b64f8fb0b064e19321a4f28db6bff>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/expressjs/compression>
- WEB: <https://github.com/expressjs/compression/releases/tag/v1.8.2>
