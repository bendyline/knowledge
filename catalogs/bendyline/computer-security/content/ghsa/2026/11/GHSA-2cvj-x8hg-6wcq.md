---
id: "ghsa-2cvj-x8hg-6wcq"
title: "GHSA-2cvj-x8hg-6wcq: NukeViet CMS: Remote Code Execution via image-upload bypass chain (PHP short-tag detection bypass + double-extension filename)"
aliases:
  - "GHSA-2cvj-x8hg-6wcq"
  - "CVE-2026-94597"
order: 79738869
ghsa:
  id: "GHSA-2cvj-x8hg-6wcq"
  severity: "HIGH"
  published: "2026-11-30T21:05:01Z"
  modified: "2026-11-30T21:05:01Z"
  ecosystems:
    - "Packagist"
  packages:
    - "nukeviet/nukeviet"
  cwes:
    - "CWE-184"
    - "CWE-434"
---

# GHSA-2cvj-x8hg-6wcq: NukeViet CMS: Remote Code Execution via image-upload bypass chain (PHP short-tag detection bypass + double-extension filename)

| Field | Value |
| --- | --- |
| Advisory | GHSA-2cvj-x8hg-6wcq |
| Aliases | CVE-2026-94597 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-184](https://cwe.mitre.org/data/definitions/184.html), [CWE-434](https://cwe.mitre.org/data/definitions/434.html) |
| Published | 2026-11-30T21:05:01Z |
| Modified | 2026-11-30T21:05:01Z |
| Reviewed by GitHub | 2026-11-30T21:05:01Z |
| Published by NVD | 2026-11-20T19:18:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | nukeviet/nukeviet | introduced 0, fixed 4.5.12 |  |
| Packagist | nukeviet/nukeviet | introduced 4.6.00 |  |

## Details

##### Impact

This is a Remote Code Execution (RCE) vulnerability (`CWE-434`) reachable through NukeViet's file-upload pipeline (`NukeViet\Files\Upload::save_file()`).
The pipeline is used by the admin uploader and by user-facing endpoints: avatar, banner, and comment attachments (when enabled).

An attacker uploads a valid image (for example a GIF) with PHP code appended after the image data - a polyglot - and passes every upload check by chaining four weaknesses:

1. `verify_image()` scanned only for the `<?php` and `<?=` tags and missed the `<?` short-open tag (`CWE-184`).
2. The filename sanitizer preserved dots, so `shell.php.jpg` kept its embedded `.php`.
3. Extension validation inspected only the last extension.
4. The generated `.htaccess` rule blocked `.php` only at the end of the URI, so `shell.php.jpg` was not blocked (`CWE-184`).

On servers configured with `short_open_tag = On` and Apache `mod_php` using `AddHandler application/x-httpd-php .php`, the uploaded file is executed as PHP.
This yields arbitrary OS command execution as the web-server user (for example `www-data`): full site compromise, disclosure of database credentials, arbitrary file read/write, and pivoting into the internal network or the cloud metadata service.

Who is impacted:

- Any NukeViet 4.6.x site running that Apache/mod_php configuration is exposed to full RCE.
- Sites on PHP-FPM, `SetHandler` / `FilesMatch \.php$`, nginx, or OpenLiteSpeed are not exposed to the execution step, but the upload-validation defects still apply as defense-in-depth issues.

##### Patches

Yes. The issue is fixed in the next release (commit `570307107`).
The fix hardens the upload pipeline at the application layer, so protection no longer depends on the web-server configuration:

- `verify_image()` now also detects the `<?` short-open tag. It normalizes the matched snippet to `<?php ` before tokenizing, so detection is independent of the scanning server's `short_open_tag` setting and the polyglot is rejected at upload time.
- The upload filename sanitizer and the rename endpoint no longer keep dots in the name part, so a stored file can never carry an embedded `.php`.
- The `.htaccess` rewrite rule now blocks the dangerous extensions anywhere in the path (double-extension included) and also covers `php[0-9]?`, `phtml`, and `phar`.

Users should upgrade to the patched release.

##### Workarounds

These are mitigations only - the robust fix is to upgrade, because the underlying weakness is in the upload-validation and filename logic, not in the web-server configuration.

- On Apache with `mod_php`, set `php_flag engine off` (or remove the handler with `RemoveHandler`) for the `uploads/` directory.
- Or migrate to PHP-FPM / `SetHandler` with a `<FilesMatch "\.php$">` rule, so that only files ending in `.php` are ever handed to the interpreter.
- Disabling `short_open_tag` also prevents the specific short-tag payload.

## References

- WEB: <https://github.com/nukeviet/nukeviet/security/advisories/GHSA-2cvj-x8hg-6wcq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-94597>
- WEB: <https://github.com/nukeviet/nukeviet/commit/5703071071ddb7400a0704da4c9bb4da6c6ddb23>
- PACKAGE: <https://github.com/nukeviet/nukeviet>
- WEB: <https://github.com/nukeviet/nukeviet/releases/tag/4.6.02>
- WEB: <https://nukeviet.vn/vi/news/Tin-tuc/thong-bao-phat-hanh-nukeviet-4-6-02-858.html>
