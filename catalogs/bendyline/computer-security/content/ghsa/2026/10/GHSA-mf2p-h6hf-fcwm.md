---
id: "ghsa-mf2p-h6hf-fcwm"
title: "GHSA-mf2p-h6hf-fcwm: TinyMCE Cross-Site Scripting (XSS) vulnerability using media plugin `data-mce-object` serialization"
aliases:
  - "GHSA-mf2p-h6hf-fcwm"
  - "CVE-2026-116675"
order: 79738972
ghsa:
  id: "GHSA-mf2p-h6hf-fcwm"
  severity: "HIGH"
  published: "2026-10-27T21:07:12Z"
  modified: "2026-10-27T21:07:12Z"
  ecosystems:
    - "npm"
    - "NuGet"
    - "Packagist"
  packages:
    - "tinymce"
    - "TinyMCE"
    - "tinymce/tinymce"
  cwes:
    - "CWE-79"
---

# GHSA-mf2p-h6hf-fcwm: TinyMCE Cross-Site Scripting (XSS) vulnerability using media plugin \`data-mce-object\` serialization

| Field | Value |
| --- | --- |
| Advisory | GHSA-mf2p-h6hf-fcwm |
| Aliases | CVE-2026-116675 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-27T21:07:12Z |
| Modified | 2026-10-27T21:07:12Z |
| Reviewed by GitHub | 2026-10-27T21:07:12Z |
| Published by NVD | 2026-10-27T17:16:59Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | tinymce | introduced 8.5.1, fixed 8.9.3 |  |
| NuGet | TinyMCE | introduced 8.5.1, fixed 8.9.3 |  |
| Packagist | tinymce/tinymce | introduced 8.5.1, fixed 8.9.3 |  |
| npm | tinymce | introduced 7.9.3, fixed 7.9.4; versions 7.9.3 |  |
| NuGet | TinyMCE | introduced 7.9.3, fixed 7.9.4; versions 7.9.3 |  |
| Packagist | tinymce/tinymce | introduced 7.9.3, fixed 7.9.4; versions 7.9.3 |  |

## Details

##### Impact
Stored XSS vulnerability in the media plugin. Attackers can inject malicious scripts via elements crafted through the data-mce-object attribute, which are created and executed before sanitization. Impacts users of TinyMCE with the media plugin enabled.

##### Patches
This vulnerability has been patched in TinyMCE 8.9.3 and TinyMCE 7.9.4 by ensuring that, when using the media plugin, any content created through the data-mce-object attribute is properly sanitized first.

##### Workarounds
No official workaround available.

##### Fix
To avoid this vulnerability:

Upgrade to TinyMCE 8.9.3 or higher.
Upgrade to TinyMCE 7.9.4 or higher.

##### Acknowledgements
Tiny thanks [Fariskhi Vidyan](https://github.com/farisv) and David Vieira Kurz (HiSolutions AG) for their help identifying this vulnerability.

## References

- WEB: <https://github.com/tinymce/tinymce/security/advisories/GHSA-mf2p-h6hf-fcwm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116675>
- WEB: <https://github.com/tinymce/tinymce/commit/bd1ab5ef024c648c3f9c0b409e54a6c227c7d8a2>
- PACKAGE: <https://github.com/tinymce/tinymce>
- WEB: <https://github.com/tinymce/tinymce/releases/tag/8.9.3>
- WEB: <https://www.tiny.cloud/docs/tinymce/7/7.9.4-release-notes/#overview>
- WEB: <https://www.tiny.cloud/docs/tinymce/latest/8.9.3-release-notes/#overview>
