---
id: "ghsa-p8v3-89rh-jxc7"
title: "GHSA-p8v3-89rh-jxc7: Nginx UI: Backup restore follows crafted symlinks into the live Nginx configuration path before restore flags are applied"
aliases:
  - "GHSA-p8v3-89rh-jxc7"
  - "CVE-2026-107810"
order: 79738990
ghsa:
  id: "GHSA-p8v3-89rh-jxc7"
  severity: "HIGH"
  published: "2026-10-09T17:07:05Z"
  modified: "2026-10-09T17:07:05Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/0xJacky/Nginx-UI"
  cwes:
    - "CWE-59"
    - "CWE-61"
---

# GHSA-p8v3-89rh-jxc7: Nginx UI: Backup restore follows crafted symlinks into the live Nginx configuration path before restore flags are applied

| Field | Value |
| --- | --- |
| Advisory | GHSA-p8v3-89rh-jxc7 |
| Aliases | CVE-2026-107810 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:H` |
| Weaknesses | [CWE-59](https://cwe.mitre.org/data/definitions/59.html), [CWE-61](https://cwe.mitre.org/data/definitions/61.html) |
| Published | 2026-10-09T17:07:05Z |
| Modified | 2026-10-09T17:07:05Z |
| Reviewed by GitHub | 2026-10-09T17:07:05Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/0xJacky/Nginx-UI | introduced 1.9.10-0.20250517140552-daee3ac7ade1, fixed 1.9.10-0.20260728074146-a467ed652591 |  |

## Details

##### Summary
An authenticated user who can create and restore a backup can craft a valid backup archive that causes the restore staging process to write attacker-controlled files into the live Nginx configuration path even when both `restore_nginx` and `restore_nginx_ui` are set to `false`.

##### Details
The restore flow always extracts the outer archive, verifies the manifest, decrypts `nginx-ui.zip` and `nginx.zip`, and extracts both inner archives before it decides whether `RestoreNginx` or `RestoreNginxUI` should be applied. The zip extractor explicitly allows absolute symlinks when the link target is under `nginx.GetConfPath()` or `nginx.GetModulesPath()`. Later regular-file entries are then created with `os.OpenFile()` on the symlinked path, which follows the symlink and writes into the live path.

Relevant code paths:
- [internal/backup/restore.go](/home/kali/Desktop/bounty/nginx-ui/internal/backup/restore.go:39)
- [internal/backup/restore.go](/home/kali/Desktop/bounty/nginx-ui/internal/backup/restore.go:79)
- [internal/backup/restore.go](/home/kali/Desktop/bounty/nginx-ui/internal/backup/restore.go:204)
- [internal/backup/restore.go](/home/kali/Desktop/bounty/nginx-ui/internal/backup/restore.go:286)
- [api/backup/restore.go](/home/kali/Desktop/bounty/nginx-ui/api/backup/restore.go:31)
- [api/backup/backup.go](/home/kali/Desktop/bounty/nginx-ui/api/backup/backup.go:15)

This means the restore trust boundary is broken during extraction. A restore request that explicitly opted out of restoring either Nginx or Nginx UI can still modify the live Nginx configuration tree during staging.

##### PoC
I verified this locally in an isolated environment with a temporary package-level harness that exercised the real `Backup()` and `Restore()` implementations.

What the executed test did:
1. Created a temporary `app.ini`, database file, and a temporary live Nginx config directory.
2. Called the real `Backup()` implementation to obtain a valid backup archive plus AES key/IV.
3. Extracted the outer backup, decrypted `nginx.zip`, replaced it with a crafted zip containing:
   - a symlink entry `link -> <live nginx conf dir>`
   - a later regular file entry `link/poc.conf`
4. Recomputed `manifest.json` size/hash values for the modified encrypted `nginx.zip` and re-signed `manifest.sig` with the expected signing key derived from the AES key.
5. Repacked the outer archive and called the real `Restore()` implementation with:
   - `RestoreNginx: false`
   - `RestoreNginxUI: false`
6. Verified that `<live nginx conf dir>/poc.conf` was created anyway.

Observed result from the actual local verification:
- The crafted restore completed successfully with both restore flags set to `false`.
- The asserted sink was the existence and content of the live-path file written during restore staging.

##### Impact
Any deployment that allows an authenticated user to create and restore backups is affected. A crafted restore archive can modify the live Nginx configuration path before either restore toggle is honored. This can lead to persistent configuration injection, denial of service on a later reload, or other follow-on impact depending on what files the deployment later consumes from the modified path.

## References

- WEB: <https://github.com/0xJacky/nginx-ui/security/advisories/GHSA-p8v3-89rh-jxc7>
- WEB: <https://github.com/0xJacky/nginx-ui/commit/a467ed652591fc0cd1b466a1ec751b493faef9f7>
- PACKAGE: <https://github.com/0xJacky/nginx-ui>
- WEB: <https://github.com/0xJacky/nginx-ui/releases/tag/v2.5.0>
