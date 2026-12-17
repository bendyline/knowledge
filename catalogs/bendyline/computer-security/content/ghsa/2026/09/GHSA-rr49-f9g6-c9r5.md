---
id: "ghsa-rr49-f9g6-c9r5"
title: "GHSA-rr49-f9g6-c9r5: plone.app.portlets Vulnerable to Remote Code Execution via TALES Injection"
aliases:
  - "GHSA-rr49-f9g6-c9r5"
  - "CVE-2026-57149"
order: 79739076
ghsa:
  id: "GHSA-rr49-f9g6-c9r5"
  severity: "CRITICAL"
  published: "2026-09-23T13:55:47Z"
  modified: "2026-09-23T13:55:47Z"
  ecosystems:
    - "PyPI"
  packages:
    - "plone.app.portlets"
  cwes:
    - "CWE-95"
---

# GHSA-rr49-f9g6-c9r5: plone.app.portlets Vulnerable to Remote Code Execution via TALES Injection

| Field | Value |
| --- | --- |
| Advisory | GHSA-rr49-f9g6-c9r5 |
| Aliases | CVE-2026-57149 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-95](https://cwe.mitre.org/data/definitions/95.html) |
| Published | 2026-09-23T13:55:47Z |
| Modified | 2026-09-23T13:55:47Z |
| Reviewed by GitHub | 2026-09-23T13:55:47Z |
| Published by NVD | 2026-09-22T19:16:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | plone.app.portlets | introduced 7.0.0, fixed 7.0.2 | \<= 7.0.1 |
| PyPI | plone.app.portlets | introduced 6.0.0, fixed 6.0.4 | \<= 6.0.3 |
| PyPI | plone.app.portlets | introduced 5.0.0, fixed 5.0.8 | \<= 5.0.7 |

## Details

##### Impact
The Classic portlet (plone.app.portlets.portlets.classic) used its user-supplied template/macro fields to build a TALES path expression that was then evaluated by the TAL path() helper. Because the value was interpreted as a full TALES expression, a user able to add or edit a Classic portlet could supply a crafted value that escapes simple path traversal and is evaluated as arbitrary code.

This is exploitable by any authenticated user who can configure a Classic portlet - which, with the default role map, includes regular users on their personal dashboard. The result is code execution in the context of the Plone process, i.e. a privilege escalation across the trust boundary between an authenticated web user and the server-side process.

##### Patches
The problem has been patched in `plone.app.portlets`

* For Plone 6.2, upgrade to `plone.app.portlets` 7.0.2.
* For Plone 6.1, upgrade to `plone.app.portlets` 6.0.4.
* For Plone 6.0, upgrade to `plone.app.portlets` 5.0.8.

##### Workarounds
If upgrading is not immediately possible:

- Restrict who can manage portlets: remove the `plone.app.portlets.ManageOwnPortlets` permission from untrusted roles, and limit Manage portlets to trusted administrators (usually this is already restricted to the Manager and Site Administrator roles).
- Where the Classic portlet is not needed, unregister it so it cannot be added. This would need to be done by editing a `portlets.xml` in your own code, so it is not a quick fix.
- You could also effectively disable showing the classic portlet by customising its template. In the Zope Management Interface go to the `portal_view_customizations` tool, locate the `classic.pt` template and click it. Click the Customize button.  Remove all text and replace it with `<div>The classic portlet was disabled.</div>`. (This is not a recommended way of customising a template, but in this case it is quite effective.)

##### Credits

Discovered by Giuseppe Caruso, and reported to the [Plone/Zope Security Team](mailto:security@plone.org). Thanks!

## References

- WEB: <https://github.com/plone/plone.app.portlets/security/advisories/GHSA-rr49-f9g6-c9r5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-57149>
- WEB: <https://github.com/plone/plone.app.portlets/commit/1d9cacacfad9ed08b890dadc6e75741e295dc151>
- WEB: <https://github.com/plone/plone.app.portlets/commit/8a0641dc4054a2b13834bba00c67cd9a2fd189e1>
- WEB: <https://github.com/plone/plone.app.portlets/commit/fb979f01b57dd2fc06c90ee6577eb5eb285da8f1>
- PACKAGE: <https://github.com/plone/plone.app.portlets>
- WEB: <https://github.com/plone/plone.app.portlets/releases/tag/5.0.8>
- WEB: <https://github.com/plone/plone.app.portlets/releases/tag/6.0.4>
- WEB: <https://github.com/plone/plone.app.portlets/releases/tag/7.0.2>
