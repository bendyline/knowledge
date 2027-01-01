---
id: "ghsa-pcmw-cx88-24f9"
title: "GHSA-pcmw-cx88-24f9: AngularJS: XSS via '<area>' link URL sanitization bypass"
aliases:
  - "GHSA-pcmw-cx88-24f9"
  - "CVE-2026-155758"
order: 79738778
ghsa:
  id: "GHSA-pcmw-cx88-24f9"
  severity: "HIGH"
  published: "2026-12-21T21:33:52Z"
  modified: "2026-12-31T00:24:36Z"
  ecosystems:
    - "npm"
  packages:
    - "angular"
  cwes:
    - "CWE-184"
---

# GHSA-pcmw-cx88-24f9: AngularJS: XSS via '\<area\>' link URL sanitization bypass

| Field | Value |
| --- | --- |
| Advisory | GHSA-pcmw-cx88-24f9 |
| Aliases | CVE-2026-155758 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:L/A:L` |
| Weaknesses | [CWE-184](https://cwe.mitre.org/data/definitions/184.html) |
| Published | 2026-12-21T21:33:52Z |
| Modified | 2026-12-31T00:24:36Z |
| Reviewed by GitHub | 2026-12-31T00:24:36Z |
| Published by NVD | 2026-12-21T19:18:57Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | angular | introduced 1.1.3, last_affected 1.1.8 |  |
| npm | angular | introduced 1.0.5, last_affected 1.0.8 |  |

## Details

A Cross-Site Scripting (XSS) vulnerability has been identified in AngularJS, which allows attackers to run arbitrary JavaScript in an application's origin, when a user clicks an '<area>' element (the clickable region of an image map) whose link URL the attacker controls.

AngularJS sanitizes link URLs that aren't trusted, such as the 'href' of '<a>' and '<area>' elements, so that 'javascript:' URLs can't run. However, due to a bug, the 'href' of '<area>' elements is not sanitized when bound with attribute interpolation, 'ngHref' or 'ngAttrHref', so an attacker who controls such a URL can run arbitrary JavaScript in the application's origin when a user clicks the area.



This issue affects AngularJS versions 1.0.5 to 1.0.8 and 1.1.3 and greater.



Note:



The AngularJS project was already End-of-Life when this CVE was published and will not receive any updates to address this issue. For more information see the End-of-Life announcement (https://docs.angularjs.org/misc/version-support-status).

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-155758>
- WEB: <https://codepen.io/herodevs/pen/bNWPWog/7e9ec0784b94b5854f9bf217688db877>
- PACKAGE: <https://github.com/angular/angular.js>
- WEB: <https://www.herodevs.com/vulnerability-directory/cve-2026-155758>
