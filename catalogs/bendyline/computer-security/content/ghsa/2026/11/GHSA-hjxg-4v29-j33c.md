---
id: "ghsa-hjxg-4v29-j33c"
title: "GHSA-hjxg-4v29-j33c: NukeViet CMS: Remote Code Execution via unrestricted custom field validation callback in the `users` module"
aliases:
  - "GHSA-hjxg-4v29-j33c"
  - "CVE-2026-94562"
order: 79738869
ghsa:
  id: "GHSA-hjxg-4v29-j33c"
  severity: "HIGH"
  published: "2026-11-30T20:32:58Z"
  modified: "2026-11-30T20:32:58Z"
  ecosystems:
    - "Packagist"
  packages:
    - "nukeviet/nukeviet"
  cwes:
    - "CWE-470"
    - "CWE-749"
    - "CWE-94"
---

# GHSA-hjxg-4v29-j33c: NukeViet CMS: Remote Code Execution via unrestricted custom field validation callback in the \`users\` module

| Field | Value |
| --- | --- |
| Advisory | GHSA-hjxg-4v29-j33c |
| Aliases | CVE-2026-94562 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-470](https://cwe.mitre.org/data/definitions/470.html), [CWE-749](https://cwe.mitre.org/data/definitions/749.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-11-30T20:32:58Z |
| Modified | 2026-11-30T20:32:58Z |
| Reviewed by GitHub | 2026-11-30T20:32:58Z |
| Published by NVD | 2026-11-20T19:18:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | nukeviet/nukeviet | introduced 0, fixed 4.6.01 |  |

## Details

##### Impact

_What kind of vulnerability is it? Who is impacted?_

The `users` module lets an administrator define custom profile fields. When a field uses the `callback` validation type, the supplied function name (`func_callback`) was accepted after only a `function_exists()` check — with **no allow-list and no restriction on which functions may be used**.

As a result, a function such as `system`, `exec`, `shell_exec` or `passthru` could be stored as the field's validator. The value is later passed to `call_user_func($func_callback, $value)` in `modules/users/fields.check.php` when the field is submitted (e.g. via `editinfo`, `register`, or admin edit), causing **arbitrary command execution on the server** under the web-server account (e.g. `www-data`).

**Type:** Unsafe reflection / code injection leading to OS command execution (RCE).

**Who is impacted / preconditions:**

- Creating a malicious callback field requires the **users module field-management privilege, which is gated behind super-administrator access (`NV_IS_SPADMIN`)** — it is *not* reachable by a low-privilege admin or a normal user.
- Once such a field exists, the callback runs whenever the field is validated (including by unprivileged users), but the trust boundary that is crossed is **super-admin → OS command execution as the web user**, not root and not an anonymous-to-admin escalation.

Because exploitation requires an already highly-trusted super-administrator and execution is confined to the unprivileged web account, the real-world severity is **Medium**, not critical.

- **CVSS 3.1:** `AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` = **7.2 (High)**

##### Patches

_Has the problem been patched? What versions should users upgrade to?_

Yes. Validation of `func_callback` is now enforced against an explicit allow-list at write time. A callback function is only stored when it both exists **and** is declared in a new site configuration whitelist:

```php
// config.php
$global_config['user_field_callbacks'] = ['your_validator_1', 'your_validator_2'];
```

If the supplied function is not on the list, the callback is discarded and the field falls back to no validation, so a dangerous function such as `system` can no longer be attached to a field through the admin form. The admin field form also shows an on-screen note explaining that a callback must first be declared in `config.php`.

Users should upgrade to the patched release of NukeViet 4.6 that includes this change (or apply the corresponding commit).

##### Workarounds

_Is there a way for users to fix or remediate the vulnerability without upgrading?_

- **Restrict super-administrator accounts.** Only site super-admins can create/modify custom fields; limiting and monitoring these accounts removes the attack surface.
- **Audit existing data.** Inspect the module field table (e.g. `nv4_users_field` and the `*_field` table of any module using this feature) for rows where `match_type = 'callback'`, and remove or correct any `func_callback` that is not a legitimate boolean-returning validator (e.g. `system`, `exec`, `shell_exec`, `passthru`, `assert`, `call_user_func`, etc.). This matters even after upgrading, because the fix validates at write time; a malicious value already present in the database must be cleaned manually.
- **Harden the runtime.** Disable dangerous PHP functions via `disable_functions` in `php.ini` (e.g. `system,exec,shell_exec,passthru,proc_open,popen`) so that even an attacker-supplied callback cannot spawn OS commands.

##### Related

_Are there any links users can visit to find out more?_

- Sink: `modules/users/fields.check.php` — `call_user_func($row_f['func_callback'], $value)`
- Source / fix location: `modules/users/admin/fields.php` — `func_callback` handling on field save
- Configuration whitelist: `config.php` — `$global_config['user_field_callbacks']`

## References

- WEB: <https://github.com/nukeviet/nukeviet/security/advisories/GHSA-hjxg-4v29-j33c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-94562>
- WEB: <https://github.com/nukeviet/nukeviet/commit/1aa773c7feb41ffe95b53501df5a6956002ca61b>
- PACKAGE: <https://github.com/nukeviet/nukeviet>
- WEB: <https://github.com/nukeviet/nukeviet/releases/tag/4.6.01>
- WEB: <https://nukeviet.vn/vi/news/Tin-tuc/thong-bao-phat-hanh-nukeviet-4-6-01-857.html>
