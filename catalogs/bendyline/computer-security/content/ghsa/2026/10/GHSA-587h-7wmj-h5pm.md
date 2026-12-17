---
id: "ghsa-587h-7wmj-h5pm"
title: "GHSA-587h-7wmj-h5pm: launch-editor: `fs.existsSync()` existence check can be bypassed on Windows"
aliases:
  - "GHSA-587h-7wmj-h5pm"
  - "CVE-2026-112942"
order: 79738979
ghsa:
  id: "GHSA-587h-7wmj-h5pm"
  severity: "HIGH"
  published: "2026-10-20T19:48:25Z"
  modified: "2026-10-20T19:48:25Z"
  ecosystems:
    - "npm"
  packages:
    - "launch-editor"
    - "vite"
    - "vite-plus"
  cwes:
    - "CWE-77"
---

# GHSA-587h-7wmj-h5pm: launch-editor: \`fs.existsSync()\` existence check can be bypassed on Windows

| Field | Value |
| --- | --- |
| Advisory | GHSA-587h-7wmj-h5pm |
| Aliases | CVE-2026-112942 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:A/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-77](https://cwe.mitre.org/data/definitions/77.html) |
| Published | 2026-10-20T19:48:25Z |
| Modified | 2026-10-20T19:48:25Z |
| Reviewed by GitHub | 2026-10-20T19:48:25Z |
| Published by NVD | 2026-10-20T15:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | launch-editor | introduced 0, fixed 2.14.2 | \<= 2.14.1 |
| npm | vite | introduced 8.3.0, fixed 8.3.3 | \<= 8.3.2 |
| npm | vite | introduced 8.2.0, fixed 8.2.4 | \<= 8.2.3 |
| npm | vite | introduced 8.0.0, fixed 8.1.6 | \<= 8.1.5 |
| npm | vite | introduced 7.0.0, fixed 7.3.7 | \<= 7.3.6 |
| npm | vite | introduced 0, fixed 6.4.4 | \<= 6.4.3 |
| npm | vite-plus | introduced 0, fixed 1.1.0 | \<= 1.0.0 |

## Details

##### Summary

`launch-editor` checked `fs.existsSync(fileName)` before passing a supplied path to an editor command. On Windows, an attacker can bypass this check with a crafted path ending in `\\..:line:column`. This removes the requirement that the attacker be able to place a file with a malicious filename.

Combined with the `%` escaping issue described in [GHSA-698v-4r3x-3vcv](https://github.com/vitejs/launch-editor/security/advisories/GHSA-698v-4r3x-3vcv), this bypass can lead to OS command injection when an attacker controls the file argument.

##### Impact

Only apps that runs on Windows is affected.

##### Details

The earlier advisory assumed that `fs.existsSync()` required an attacker-controlled filename to exist. This advisory covers a bypass of that requirement.

A crafted value ending in `\\..:1:1` is interpreted differently by `launch-editor-middleware`, `launch-editor`, and Windows:

1. `launch-editor-middleware` calls `path.resolve()` while the final path component is `..:1:1`, so it is not treated as a parent-directory component.
2. `launch-editor` treats `:1:1` as a line-and-column suffix and removes it, leaving a path ending in `\\..`.
3. On Windows, `fs.existsSync()` accepts the resulting path as the existing parent directory even though the attacker-controlled preceding component does not exist.
4. Because the existence check passes, the crafted filename reaches the Windows shell command.

## References

- WEB: <https://github.com/vitejs/launch-editor/security/advisories/GHSA-587h-7wmj-h5pm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-112942>
- WEB: <https://github.com/vitejs/launch-editor/commit/f13cd835d4b8e860b1d4d080ad8a490cc2463679>
- PACKAGE: <https://github.com/vitejs/launch-editor>
- WEB: <https://github.com/vitejs/launch-editor/releases/tag/v2.14.2>
