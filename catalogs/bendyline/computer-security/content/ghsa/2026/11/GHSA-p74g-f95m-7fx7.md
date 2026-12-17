---
id: "ghsa-p74g-f95m-7fx7"
title: "GHSA-p74g-f95m-7fx7: traQ: XSS in the User Uploaded File Retrieval API"
aliases:
  - "GHSA-p74g-f95m-7fx7"
  - "CVE-2026-63197"
order: 79738890
ghsa:
  id: "GHSA-p74g-f95m-7fx7"
  severity: "HIGH"
  published: "2026-11-09T20:52:49Z"
  modified: "2026-11-09T20:52:49Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/traPtitech/traQ"
  cwes:
    - "CWE-79"
---

# GHSA-p74g-f95m-7fx7: traQ: XSS in the User Uploaded File Retrieval API

| Field | Value |
| --- | --- |
| Advisory | GHSA-p74g-f95m-7fx7 |
| Aliases | CVE-2026-63197 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-11-09T20:52:49Z |
| Modified | 2026-11-09T20:52:49Z |
| Reviewed by GitHub | 2026-11-09T20:52:49Z |
| Published by NVD | 2026-11-03T19:18:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/traPtitech/traQ | introduced 0, fixed 1.0.0-rc.2.0.20260627142846-3db29e777166 |  |

## Details

##### Impact

For instances where `TRAQ_STORAGE_TYPE` is set to `local`, the file retrieval API `/files/{fileId}` could serve user-uploaded SVG or HTML files in a way that allowed them to be rendered directly in the browser.

As a result, an attacker who can upload files to traQ could upload a crafted SVG or HTML file and trick a victim into opening the file URL, allowing the attacker to execute arbitrary JavaScript in the victim's browser.

##### Patches

This issue has been fixed in v3.28.3.

After this fix, the file retrieval API always adds the `Content-Disposition` header to its responses regardless of the value of the `dl` query parameter. This prevents user-uploaded files from being displayed directly in the browser.

##### Workarounds

To mitigate the impact of this issue, apply either of the following workarounds:

* Change `TRAQ_STORAGE_TYPE` to a storage backend other than `local`.
* Ensure that all requests to `/files/{fileId}` include `dl=1`.

Users of this application can reduce the risk of exploitation by avoiding suspicious file URLs.

## References

- WEB: <https://github.com/traPtitech/traQ/security/advisories/GHSA-p74g-f95m-7fx7>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63197>
- WEB: <https://github.com/traPtitech/traQ/commit/3db29e7771661f6418d88d186d8ff7817f5d6b6e>
- PACKAGE: <https://github.com/traPtitech/traQ>
- WEB: <https://github.com/traPtitech/traQ/releases/tag/v3.28.3>
