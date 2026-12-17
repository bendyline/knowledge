---
id: "ghsa-r9qp-pqx5-8369"
title: "GHSA-r9qp-pqx5-8369: contao/core-bundle: Non-admin users can self-grant permissions that implicitly make them administrators"
aliases:
  - "GHSA-r9qp-pqx5-8369"
  - "CVE-2026-104883"
order: 79738879
ghsa:
  id: "GHSA-r9qp-pqx5-8369"
  severity: "HIGH"
  published: "2026-11-20T23:45:41Z"
  modified: "2026-11-20T23:45:42Z"
  ecosystems:
    - "Packagist"
  packages:
    - "contao/core-bundle"
  cwes:
    - "CWE-266"
    - "CWE-94"
---

# GHSA-r9qp-pqx5-8369: contao/core-bundle: Non-admin users can self-grant permissions that implicitly make them administrators

| Field | Value |
| --- | --- |
| Advisory | GHSA-r9qp-pqx5-8369 |
| Aliases | CVE-2026-104883 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-266](https://cwe.mitre.org/data/definitions/266.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-20T23:45:41Z |
| Modified | 2026-11-20T23:45:42Z |
| Reviewed by GitHub | 2026-11-20T23:45:41Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | contao/core-bundle | introduced 5.0.0, fixed 5.3.50 |  |
| Packagist | contao/core-bundle | introduced 5.4.0-RC1, fixed 5.7.12 |  |

## Details

Commit `2b83a60f7763` (5.7.3) hardened the template editor: it added `TemplateEditorModuleVoter` + `CheckTemplateEditorSaveListener` so a non-admin cannot self-grant the `tpl_editor` backend module (editable PHP-capable templates permit server-side code execution). That voter supports only the `modules` field and the literal value `tpl_editor`.

The equally RCE-capable `theme_import` capability lives in a different field - the `themes` checkbox field (tl_user_group.php:98-105 options include `theme_import`; identical on tl_user.php:248-253) - which has no save_callback and no voter. `TemplateEditorModuleVoter` is the only DC voter registered for tl_user_group, and it does not cover the `themes` field. So a delegated user manager can add `theme_import` to their own (or a managed) account.

Live repro (Contao 5.7.9):
1. As admin, create a non-admin backend group with the `user` (or `group`) module (a delegated user manager), and a user in it. Confirm the user cannot access `tpl_editor` (blocked by the 5.7.3 voter).
2. As that non-admin, edit a group/account: add `themes` to the modules field and `theme_import` to the themes field (both accepted - only `tpl_editor` is blocked). Re-authenticate.

#### Impact

A delegated user/group manager (a role explicitly not trusted with template/code access) escalates to arbitrary PHP execution on the server, fully compromising the installation. This bypasses the exact protection the 5.7.3 `tpl_editor` fix introduced.

#### Credits

This security vulnerability was found by @HDWSec

## References

- WEB: <https://github.com/contao/contao/security/advisories/GHSA-r9qp-pqx5-8369>
- WEB: <https://github.com/contao/contao/pull/10153>
- WEB: <https://github.com/contao/contao/commit/211498f28d4c86484b96eb0612c1193105b79e51>
- WEB: <https://github.com/contao/contao/commit/a58eb71ef5a7a87da9d90980579dbeb6688448b4>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/contao/contao/CVE-2026-104883.yaml>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/contao/core-bundle/CVE-2026-104883.yaml>
- PACKAGE: <https://github.com/contao/contao>
- WEB: <https://github.com/contao/contao/blob/a11109b60dedcbd99e32a4e8550afdadb500f2c5/CHANGELOG.md>
- WEB: <https://github.com/contao/contao/blob/a6543f49a92187a7368f51b290179c4795386e23/CHANGELOG.md>
- WEB: <https://github.com/contao/contao/tree/5.3.50>
- WEB: <https://github.com/contao/contao/tree/5.7.12>
