---
id: "ghsa-26vp-8gxg-v4pg"
title: "GHSA-26vp-8gxg-v4pg: org.xwiki.rendering:xwiki-rendering-xml has an Eval Injection issue"
aliases:
  - "GHSA-26vp-8gxg-v4pg"
  - "CVE-2025-53837"
order: 79739081
ghsa:
  id: "GHSA-26vp-8gxg-v4pg"
  severity: "CRITICAL"
  published: "2026-09-18T15:05:13Z"
  modified: "2026-09-18T15:05:13Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.xwiki.rendering:xwiki-rendering-xml"
  cwes:
    - "CWE-95"
---

# GHSA-26vp-8gxg-v4pg: org.xwiki.rendering\:xwiki-rendering-xml has an Eval Injection issue

| Field | Value |
| --- | --- |
| Advisory | GHSA-26vp-8gxg-v4pg |
| Aliases | CVE-2025-53837 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-95](https://cwe.mitre.org/data/definitions/95.html) |
| Published | 2026-09-18T15:05:13Z |
| Modified | 2026-09-18T15:05:13Z |
| Reviewed by GitHub | 2026-09-18T15:05:13Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.xwiki.rendering:xwiki-rendering-xml` | introduced 0, fixed 14.10.2 |  |

## Details

##### Impact
Any user who can edit their own user profile or any other document can execute arbitrary script macros including Groovy and Python macros that allow remote code execution including unrestricted read and write access to all wiki contents. The reason is that rendering output is included as content of HTML macros without further escaping and it is thus possible to close the HTML macro and inject script macros that are executed with programming rights.

This can be demonstrated by adding an object of type `XWiki.UIExtensionClass` to a document with content `{{html wiki="true"}}~{~{~/~h~t~m~l~}~}~ ~{~{~c~a~c~h~e~}~}~{~{~g~r~o~o~v~y~}~}~p~r~i~n~t~l~n~(~1~)~{~{~/~g~r~o~o~v~y~}~}~{~{~/~c~a~c~h~e~}~}{{/html}}`, extension point id `org.xwiki.platform.html.head`, extension id `org.xwiki.myuser.test` and extension scope "current user". When opening `<xwiki-server>/xwiki/bin/view/Main/?sheet=CKEditor.ContentSheet&xpage=plain` where `<xwiki-server>` is the URL of the XWiki installation, the output should start with `{{/html}} {{cache}}{{groovy}}println(1){{/groovy}}{{/cache}}` and not with ` 1</p>`.

This escaping was always missing at least in XWiki syntax version 2, it is definitely exploitable in XWiki 3.3 Milestone 1 via the user profile (not through extension points), though this has also been fixed by a separate patch, see the [advisory](https://github.com/xwiki/xwiki-platform/security/advisories/GHSA-x764-ff8r-9hpx). Exploitable extension points include [`org.xwiki.platform.search.ui.docdoesnotexist`](https://www.xwiki.org/xwiki/bin/view/Documentation/DevGuide/ExtensionPoint/Suggestions%20for%20Document%20Does%20Not%20Exist/) which has been added in XWiki 8.3 Milestone 1.

##### Patches
This has been patched in XWiki 14.10.2 and 15.0 RC1 by making sure that rendering output cannot close the surrounding HTML macro.

##### Workarounds
It is in principle possible to add escaping to all places where rendering output is used in wiki documents but at the moment there is no list of them.

##### For more information

If you have any questions or comments about this advisory:
* Open an issue in [Jira XWiki.org](https://jira.xwiki.org/)
* Email us at [Security Mailing List](mailto:security@xwiki.org)

## References

- WEB: <https://github.com/xwiki/xwiki-rendering/security/advisories/GHSA-26vp-8gxg-v4pg>
- WEB: <https://github.com/xwiki/xwiki-rendering/commit/92bc8095ed3acce15ab200c8525e1623b4898be5>
- PACKAGE: <https://github.com/xwiki/xwiki-rendering>
- WEB: <https://github.com/xwiki/xwiki-rendering/releases/tag/xwiki-rendering-14.10.2>
- WEB: <https://github.com/xwiki/xwiki-rendering/releases/tag/xwiki-rendering-15.0-rc-1>
- WEB: <https://jira.xwiki.org/browse/XRENDERING-693>
- WEB: <https://jira.xwiki.org/browse/XWIKI-20313>
- WEB: <https://jira.xwiki.org/browse/XWIKI-20327>
