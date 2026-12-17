---
id: "ghsa-rh54-vffm-5fvp"
title: "GHSA-rh54-vffm-5fvp: CKEditor: Cross-site scripting (XSS) in the engine package"
aliases:
  - "GHSA-rh54-vffm-5fvp"
  - "CVE-2026-116688"
order: 79738972
ghsa:
  id: "GHSA-rh54-vffm-5fvp"
  severity: "HIGH"
  published: "2026-10-27T21:05:06Z"
  modified: "2026-10-27T21:05:06Z"
  ecosystems:
    - "npm"
  packages:
    - "ckeditor5"
    - "@ckeditor/ckeditor5-engine"
  cwes:
    - "CWE-79"
---

# GHSA-rh54-vffm-5fvp: CKEditor: Cross-site scripting (XSS) in the engine package

| Field | Value |
| --- | --- |
| Advisory | GHSA-rh54-vffm-5fvp |
| Aliases | CVE-2026-116688 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-27T21:05:06Z |
| Modified | 2026-10-27T21:05:06Z |
| Reviewed by GitHub | 2026-10-27T21:05:06Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | ckeditor5 | introduced 45.0.0, fixed 47.7.4 |  |
| npm | @ckeditor/ckeditor5-engine | introduced 45.0.0, fixed 47.7.4 |  |
| npm | ckeditor5 | introduced 48.0.0, fixed 48.5.1 |  |
| npm | @ckeditor/ckeditor5-engine | introduced 48.0.0, fixed 48.5.1 |  |

## Details

##### Impact
A Cross-Site Scripting (XSS) vulnerability has been discovered in the CKEditor 5 engine. This vulnerability is caused by a prototype pollution issue in the `es-toolkit` library used in the CKEditor 5 codebase. This vulnerability could lead to unauthorized JavaScript code execution when the editor processes incoming `style` attribute values.

The underlying issue has been patched by the library maintainers, and the fix has been incorporated into CKEditor 5.

##### Patches
The problem has been recognized and patched. The fix will be available in version `48.5.1` (and above) and `47.7.4` (LTS).

##### For more information
Email us at [security@cksource.com](mailto:security@cksource.com) if you have any questions or comments about this advisory.

## References

- WEB: <https://github.com/ckeditor/ckeditor5/security/advisories/GHSA-rh54-vffm-5fvp>
- WEB: <https://github.com/ckeditor/ckeditor5/commit/4d9c5bb34f63cd956d15ccafbe584e14280c86a0>
- WEB: <https://github.com/ckeditor/ckeditor5/commit/a750e38635db6a18c5b11599c09f4fd702850423>
- PACKAGE: <https://github.com/ckeditor/ckeditor5>
- WEB: <https://github.com/ckeditor/ckeditor5/releases/tag/v47.7.4>
- WEB: <https://github.com/ckeditor/ckeditor5/releases/tag/v48.5.1>
