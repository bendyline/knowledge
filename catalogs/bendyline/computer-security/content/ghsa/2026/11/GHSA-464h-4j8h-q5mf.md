---
id: "ghsa-464h-4j8h-q5mf"
title: "GHSA-464h-4j8h-q5mf: HtmlSanitizer: CSS Removal DoS"
aliases:
  - "GHSA-464h-4j8h-q5mf"
  - "CVE-2026-102529"
order: 79738880
ghsa:
  id: "GHSA-464h-4j8h-q5mf"
  severity: "HIGH"
  published: "2026-11-19T20:49:01Z"
  modified: "2026-11-19T20:49:01Z"
  ecosystems:
    - "NuGet"
  packages:
    - "HtmlSanitizer"
  cwes:
    - "CWE-407"
---

# GHSA-464h-4j8h-q5mf: HtmlSanitizer: CSS Removal DoS

| Field | Value |
| --- | --- |
| Advisory | GHSA-464h-4j8h-q5mf |
| Aliases | CVE-2026-102529 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-11-19T20:49:01Z |
| Modified | 2026-11-19T20:49:01Z |
| Reviewed by GitHub | 2026-11-19T20:49:01Z |
| Published by NVD | 2026-11-17T21:17:36Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | HtmlSanitizer | introduced 0, fixed 9.0.967 |  |
| NuGet | HtmlSanitizer | introduced 9.1.878-beta, fixed 9.1.968-beta |  |

## Details

##### Impact

An unauthenticated request can occupy one synchronous application worker for seconds. Concurrent requests add CPU cost and can keep all workers busy, sustaining denial of service without user interaction.

##### Patches

The issue has been patched in versions  9.0.967 and 9.1.968-beta.

##### Workarounds

Disallow the style attribute.

## References

- WEB: <https://github.com/mganss/HtmlSanitizer/security/advisories/GHSA-464h-4j8h-q5mf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102529>
- WEB: <https://github.com/mganss/HtmlSanitizer/commit/6198e0494f96707171bf606689949d5360f7e4c5>
- PACKAGE: <https://github.com/mganss/HtmlSanitizer>
- WEB: <https://github.com/mganss/HtmlSanitizer/releases/tag/v9.1.973>
