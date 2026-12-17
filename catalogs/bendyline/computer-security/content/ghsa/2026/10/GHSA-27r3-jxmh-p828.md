---
id: "ghsa-27r3-jxmh-p828"
title: "GHSA-27r3-jxmh-p828: body-parser vulnerable to Denial of Service via trailing bytes after a compressed request body"
aliases:
  - "GHSA-27r3-jxmh-p828"
  - "CVE-2026-111181"
order: 79738976
ghsa:
  id: "GHSA-27r3-jxmh-p828"
  severity: "HIGH"
  published: "2026-10-23T20:53:11Z"
  modified: "2026-10-23T20:53:11Z"
  ecosystems:
    - "npm"
  packages:
    - "body-parser"
  cwes:
    - "CWE-248"
---

# GHSA-27r3-jxmh-p828: body-parser vulnerable to Denial of Service via trailing bytes after a compressed request body

| Field | Value |
| --- | --- |
| Advisory | GHSA-27r3-jxmh-p828 |
| Aliases | CVE-2026-111181 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-10-23T20:53:11Z |
| Modified | 2026-10-23T20:53:11Z |
| Reviewed by GitHub | 2026-10-23T20:53:11Z |
| Published by NVD | 2026-10-22T15:17:04Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | body-parser | introduced 2.0.0, fixed 2.4.0 |  |
| npm | body-parser | introduced 0, fixed 1.20.9 |  |

## Details

##### Impact

A single request can crash any application using `body-parser` with default options. When a request carries a `Content-Encoding` (for example `gzip`), `body-parser` pipes it into a decompression stream and, after reading the body, leaves that stream piped with no error listener. A payload of one valid compressed frame followed by trailing bytes decodes and the application responds normally, but the trailing bytes then reach the already-finished decoder, which emits an error that is re-thrown as an uncaught exception and terminates the process. No authentication or matching route is required, since parsing runs before routing.

##### Patches

Fixed in body-parser 2.4.0 and 1.20.9. Upgrade to one of these versions.

##### Workarounds

Pass `inflate: false` to the body-parser middleware if the application does not need to accept compressed request bodies. This rejects encoded requests before any decompression stream is created.

## References

- WEB: <https://github.com/expressjs/body-parser/security/advisories/GHSA-27r3-jxmh-p828>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-111181>
- WEB: <https://github.com/expressjs/body-parser/commit/1260c3845f54502a05a87594f09a334786bb34d7>
- WEB: <https://github.com/expressjs/body-parser/commit/f7075eae3a84c3473ab4bf0a777da28db208e916>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/expressjs/body-parser>
- WEB: <https://github.com/expressjs/body-parser/releases/tag/1.20.9>
- WEB: <https://github.com/expressjs/body-parser/releases/tag/v2.4.0>
