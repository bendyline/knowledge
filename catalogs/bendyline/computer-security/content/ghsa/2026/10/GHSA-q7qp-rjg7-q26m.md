---
id: "ghsa-q7qp-rjg7-q26m"
title: "GHSA-q7qp-rjg7-q26m: multer vulnerable to Denial of Service via a pending asynchronous fileFilter after request teardown"
aliases:
  - "GHSA-q7qp-rjg7-q26m"
  - "CVE-2026-113872"
order: 79738976
ghsa:
  id: "GHSA-q7qp-rjg7-q26m"
  severity: "HIGH"
  published: "2026-10-23T22:08:22Z"
  modified: "2026-10-23T22:08:22Z"
  ecosystems:
    - "npm"
  packages:
    - "multer"
  cwes:
    - "CWE-248"
    - "CWE-404"
---

# GHSA-q7qp-rjg7-q26m: multer vulnerable to Denial of Service via a pending asynchronous fileFilter after request teardown

| Field | Value |
| --- | --- |
| Advisory | GHSA-q7qp-rjg7-q26m |
| Aliases | CVE-2026-113872 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html), [CWE-404](https://cwe.mitre.org/data/definitions/404.html) |
| Published | 2026-10-23T22:08:22Z |
| Modified | 2026-10-23T22:08:22Z |
| Reviewed by GitHub | 2026-10-23T22:08:22Z |
| Published by NVD | 2026-10-22T15:17:05Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | multer | introduced 2.0.0, fixed 2.5.0 |  |

## Details

##### Impact

When `multer` is configured with an asynchronous `fileFilter`, a single request can crash the Node.js process. If a request is aborted (for example when one file is rejected) while another file's async `fileFilter` is still pending, the pending callback later resumes a parsing stream that multer has already torn down. busboy then emits an error on a stream that no longer has an error listener, which Node raises as an unhandled `'error'` event, and the process exits. A single unauthenticated request is enough, so any application using `multer` with an asynchronous `fileFilter` is affected, regardless of storage engine. Uploads using a synchronous `fileFilter` are not affected.

##### Patches

Users should upgrade to `multer` `2.5.0` or later.

##### Workarounds

Use a synchronous `fileFilter`.

## References

- WEB: <https://github.com/expressjs/multer/security/advisories/GHSA-q7qp-rjg7-q26m>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-113872>
- WEB: <https://github.com/expressjs/multer/commit/80a2d9df1dfd63b5fab631b8b9966164ed647adf>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/expressjs/multer>
- WEB: <https://github.com/expressjs/multer/releases/tag/v2.5.0>
