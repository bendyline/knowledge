---
id: "ghsa-wm65-64rq-rh8r"
title: "GHSA-wm65-64rq-rh8r: WsgiDAV: Intermediate-symlink escape bypasses FilesystemProvider containment"
aliases:
  - "GHSA-wm65-64rq-rh8r"
  - "CVE-2026-55560"
order: 79738776
ghsa:
  id: "GHSA-wm65-64rq-rh8r"
  severity: "HIGH"
  published: "2026-12-23T22:00:01Z"
  modified: "2026-12-23T22:00:01Z"
  ecosystems:
    - "PyPI"
  packages:
    - "wsgidav"
  cwes:
    - "CWE-59"
---

# GHSA-wm65-64rq-rh8r: WsgiDAV: Intermediate-symlink escape bypasses FilesystemProvider containment

| Field | Value |
| --- | --- |
| Advisory | GHSA-wm65-64rq-rh8r |
| Aliases | CVE-2026-55560 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-59](https://cwe.mitre.org/data/definitions/59.html) |
| Published | 2026-12-23T22:00:01Z |
| Modified | 2026-12-23T22:00:01Z |
| Reviewed by GitHub | 2026-12-23T22:00:01Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | wsgidav | introduced 0, fixed 4.3.5 |  |

## Details

WsgiDAV is a generic and extendable WebDAV server based on WSGI. Prior to 4.3.5, FilesystemProvider in wsgidav/fs_dav_provider.py performs a lexical root-containment check with os.path.abspath and, when follow_symlinks is false, checks only whether the leaf path component is a symbolic link. If the shared tree already contains an intermediate directory symlink that points outside the configured root, a WebDAV client can request a non-link descendant so the leaf-only guard and lexical containment check both pass, allowing the client to read, write, or delete files outside the share according to its WebDAV permissions. This issue is fixed in version 4.3.5.

## References

- WEB: <https://github.com/mar10/wsgidav/security/advisories/GHSA-wm65-64rq-rh8r>
- WEB: <https://github.com/mar10/wsgidav/commit/12380f3134491707ffa3431cfe45105c7c89998b>
- PACKAGE: <https://github.com/mar10/wsgidav>
- WEB: <https://github.com/mar10/wsgidav/releases/tag/v4.3.5>
