---
id: "ghsa-p279-5wcv-45vq"
title: "GHSA-p279-5wcv-45vq: Kunstmaan CMS: MediaBundle extension blacklist bypass allows authenticated administrators to upload executable PHP files leading to remote code execution"
aliases:
  - "GHSA-p279-5wcv-45vq"
  - "CVE-2026-104890"
order: 79738992
ghsa:
  id: "GHSA-p279-5wcv-45vq"
  severity: "HIGH"
  published: "2026-10-07T18:05:38Z"
  modified: "2026-10-07T18:05:38Z"
  ecosystems:
    - "Packagist"
  packages:
    - "kunstmaan/media-bundle"
    - "kunstmaan/bundles-cms"
  cwes:
    - "CWE-434"
---

# GHSA-p279-5wcv-45vq: Kunstmaan CMS: MediaBundle extension blacklist bypass allows authenticated administrators to upload executable PHP files leading to remote code execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-p279-5wcv-45vq |
| Aliases | CVE-2026-104890 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-434](https://cwe.mitre.org/data/definitions/434.html) |
| Published | 2026-10-07T18:05:38Z |
| Modified | 2026-10-07T18:05:38Z |
| Reviewed by GitHub | 2026-10-07T18:05:38Z |
| Published by NVD | 2026-10-05T16:17:06Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | kunstmaan/media-bundle | introduced 0, fixed 7.3.2 |  |
| Packagist | kunstmaan/bundles-cms | introduced 0, fixed 7.3.2 |  |

## Details

##### Summary

The MediaBundle blocks dangerous upload extensions with a blacklist that was matched
case-sensitively, while the stored filename was lowercased afterwards. A file uploaded
as `webshell.pHp` therefore bypassed the blacklist and was written to the web-accessible
upload directory as `webshell.php`, where the web server executed it. Any authenticated
backend user with access to the media section could obtain remote code execution.

##### Details

`FileHandler::getFilePath()` rewrote blacklisted extensions to `.txt` using a
case-sensitive regex, and only then lowercased the extension when building the stored
name — so the check ran against the attacker-controlled casing and the normalisation
happened after it.

Two further weaknesses contributed:

* The default blacklist contained only `php` and `htaccess`, leaving other
  server-executable extensions (`phtml`, `php5`, `phar`, `shtml`, `cgi`, …) unblocked
  regardless of casing.
* Configured blacklist values were interpolated into the regex unescaped.

##### Impact

An authenticated user with access to the admin media section can upload a file that the
web server executes as PHP. The uploaded file is reachable over HTTP without
authentication, giving arbitrary code execution as the web server user.

##### Patches

Fixed in kunstmaan/media-bundle 7.3.2. The extension is now normalised before it is
checked and compared with `in_array()`; the default blacklist is expanded to the full
set of server-executable extensions; and a new opt-in `allowed_extensions` option allows
projects to enforce a strict allow-list.

Note that the patch does not rename files already stored on disk. Sites should audit
their media upload directory for existing files with an executable extension.

##### Workarounds

If you cannot upgrade, configure the web server to refuse to execute scripts in the
media upload directory (for example a `location` block in nginx or `php_flag engine off`
in Apache).

## References

- WEB: <https://github.com/Kunstmaan/KunstmaanBundlesCMS/security/advisories/GHSA-p279-5wcv-45vq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104890>
- WEB: <https://github.com/Kunstmaan/KunstmaanBundlesCMS/commit/1bbdfdeac8e7e91506b1a9271360b9b68d7690d3>
- PACKAGE: <https://github.com/Kunstmaan/KunstmaanBundlesCMS>
- WEB: <https://github.com/Kunstmaan/KunstmaanBundlesCMS/releases/tag/7.3.2>
