---
id: "ghsa-vj3q-vp3g-j9c8"
title: "GHSA-vj3q-vp3g-j9c8: code16/sharp has a stored XSS via data-html-content Sanitizer Bypass"
aliases:
  - "GHSA-vj3q-vp3g-j9c8"
  - "CVE-2026-61825"
order: 79739074
ghsa:
  id: "GHSA-vj3q-vp3g-j9c8"
  severity: "HIGH"
  published: "2026-09-25T15:00:44Z"
  modified: "2026-09-25T15:00:44Z"
  ecosystems:
    - "Packagist"
  packages:
    - "code16/sharp"
  cwes:
    - "CWE-79"
---

# GHSA-vj3q-vp3g-j9c8: code16/sharp has a stored XSS via data-html-content Sanitizer Bypass

| Field | Value |
| --- | --- |
| Advisory | GHSA-vj3q-vp3g-j9c8 |
| Aliases | CVE-2026-61825 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-09-25T15:00:44Z |
| Modified | 2026-09-25T15:00:44Z |
| Reviewed by GitHub | 2026-09-25T15:00:44Z |
| Published by NVD | 2026-09-24T19:17:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | code16/sharp | introduced 0, fixed 9.22.5 |  |

## Details

##### Impact
The vulnerability allows an attacker to bypass the HTML sanitizer by using the `data-html-content` attribute in the content of a `SharpEditorFormField`. 

##### Patches
The field must now explicitly configure `SharpFormEditorField::RAW_HTML` in the toolbar to keep this behavior. **When using the  `RAW_HTML` button, the application using `code16/sharp` must sanitize manually the content coming from the field**. 
Vulnerability has been patched in version 9.22.5.

##### Workarounds
Sanitize every contents of editors manually (e.g. using Symfony/HtmlSanitizer)

## References

- WEB: <https://github.com/code16/sharp/security/advisories/GHSA-vj3q-vp3g-j9c8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61825>
- WEB: <https://github.com/code16/sharp/commit/ec509a22c808a5bd9dfad6a0a85c92ce6f411e21>
- PACKAGE: <https://github.com/code16/sharp>
