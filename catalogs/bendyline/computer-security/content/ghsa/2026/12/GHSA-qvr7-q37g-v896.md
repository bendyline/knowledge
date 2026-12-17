---
id: "ghsa-qvr7-q37g-v896"
title: "GHSA-qvr7-q37g-v896: d9: Directus Has a Missing Cross-Origin Opener Policy"
aliases:
  - "GHSA-qvr7-q37g-v896"
order: 79738791
ghsa:
  id: "GHSA-qvr7-q37g-v896"
  severity: "HIGH"
  published: "2026-12-08T16:04:06Z"
  modified: "2026-12-08T16:04:07Z"
  ecosystems:
    - "npm"
  packages:
    - "@wbce-d9/api"
  cwes:
    - "CWE-346"
    - "CWE-693"
---

# GHSA-qvr7-q37g-v896: d9: Directus Has a Missing Cross-Origin Opener Policy

| Field | Value |
| --- | --- |
| Advisory | GHSA-qvr7-q37g-v896 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-346](https://cwe.mitre.org/data/definitions/346.html), [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-12-08T16:04:06Z |
| Modified | 2026-12-08T16:04:07Z |
| Reviewed by GitHub | 2026-12-08T16:04:06Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @wbce-d9/api | introduced 0, fixed 12.5.11 | \<= 12.5.10 |

## Details

> Port of upstream [GHSA-8m32-p958-jg99](https://github.com/advisories/GHSA-8m32-p958-jg99) (CVE-2026-35408). d9 inherits the vulnerable code from Directus 9. Fixed in d9 by #413, released in `@wbce-d9/api` 12.5.11.

#### Summary

Directus's Single Sign-On (SSO) login pages lacked a `Cross-Origin-Opener-Policy` (COOP) HTTP response header. Without this header, a malicious cross-origin window that opens the Directus login page retains the ability to access and manipulate the `window` object of that page. An attacker can exploit this to intercept and redirect the OAuth authorization flow to an attacker-controlled OAuth client, causing the victim to unknowingly grant access to their authentication provider account (e.g. Google, Discord).

#### Impact

A successful attack allows the attacker to obtain an OAuth access token for the victim's third-party identity provider account. Depending on the scopes authorized, this can lead to:
- Unauthorized access to the victim's linked identity provider account
- Account takeover of the Directus instance if the attacker can authenticate using the stolen credentials or provider session

#### Patches

This issue has been addressed by adding the `Cross-Origin-Opener-Policy: same-origin` HTTP response header to SSO-related endpoints. This header instructs the browser to place the page in its own browsing context group, severing any reference the opener window may hold.

#### Workarounds

Users who are unable to upgrade immediately can mitigate this vulnerability by configuring their reverse proxy or web server to add the following HTTP response header to all Directus responses: `Cross-Origin-Opener-Policy: same-origin`

## References

- WEB: <https://github.com/LaWebcapsule/d9/security/advisories/GHSA-qvr7-q37g-v896>
- WEB: <https://github.com/LaWebcapsule/d9/pull/413>
- WEB: <https://github.com/LaWebcapsule/d9/commit/5b79c1f3135c5e1bd18ef1d3a7fcbe4e17e9bb6e>
- PACKAGE: <https://github.com/LaWebcapsule/d9>

## Additional data

- **aliases**: (none)
