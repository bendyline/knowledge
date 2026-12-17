---
id: "ghsa-qxg3-46rw-79j8"
title: "GHSA-qxg3-46rw-79j8: code16 Sharp vulnerable to stored XSS via iframe srcdoc Attribute"
aliases:
  - "GHSA-qxg3-46rw-79j8"
  - "CVE-2026-61823"
order: 79739074
ghsa:
  id: "GHSA-qxg3-46rw-79j8"
  severity: "HIGH"
  published: "2026-09-25T15:02:11Z"
  modified: "2026-09-25T15:02:11Z"
  ecosystems:
    - "Packagist"
  packages:
    - "code16/sharp"
  cwes:
    - "CWE-79"
---

# GHSA-qxg3-46rw-79j8: code16 Sharp vulnerable to stored XSS via iframe srcdoc Attribute

| Field | Value |
| --- | --- |
| Advisory | GHSA-qxg3-46rw-79j8 |
| Aliases | CVE-2026-61823 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-09-25T15:02:11Z |
| Modified | 2026-09-25T15:02:11Z |
| Reviewed by GitHub | 2026-09-25T15:02:11Z |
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
A Stored Cross-Site Scripting (XSS) vulnerability exists in the rich text editor due to improper sanitization of the srcdoc attribute on <iframe> elements.

While the underlying Symfony HtmlSanitizer correctly HTML-encodes special characters inside the attribute value (e.g., converting <script> to &lt;script&gt;), the HTML specification mandates that browsers automatically decode HTML entities inside attribute values before processing them. As a result, any encoded JavaScript inside a srcdoc attribute is evaluated and executed as live HTML/JS in the context of the iframe when the page is rendered.

An attacker with permissions to edit an Editor field can inject malicious scripts to target other users viewing the content. Potential impacts include:

- Session Hijacking (stealing admin session cookies via document.cookie)
- Account Takeover & Privilege Escalation (e.g., a low-privileged editor triggering actions as an Administrator)
- Admin panel data theft

##### Patches
The vulnerability has been patched in version v9.22.5.

The fix explicitly removes srcdoc from the list of allowed iframe attributes in `src/Utils/Sanitization/FormatsSanitizedValue.php`.

##### Workarounds
Users who cannot upgrade immediately can manually sanitize all content of editor fields to strip `srcdoc` attributes.

## References

- WEB: <https://github.com/code16/sharp/security/advisories/GHSA-qxg3-46rw-79j8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61823>
- WEB: <https://github.com/code16/sharp/commit/ec509a22c808a5bd9dfad6a0a85c92ce6f411e21>
- PACKAGE: <https://github.com/code16/sharp>
