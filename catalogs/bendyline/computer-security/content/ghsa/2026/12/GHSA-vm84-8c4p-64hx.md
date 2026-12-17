---
id: "ghsa-vm84-8c4p-64hx"
title: "GHSA-vm84-8c4p-64hx: Algernon: Authorization bypass on case-insensitive filesystems"
aliases:
  - "GHSA-vm84-8c4p-64hx"
  - "CVE-2026-68548"
order: 79738795
ghsa:
  id: "GHSA-vm84-8c4p-64hx"
  severity: "CRITICAL"
  published: "2026-12-04T21:14:58Z"
  modified: "2026-12-04T21:14:58Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/xyproto/algernon"
  cwes:
    - "CWE-178"
    - "CWE-863"
---

# GHSA-vm84-8c4p-64hx: Algernon: Authorization bypass on case-insensitive filesystems

| Field | Value |
| --- | --- |
| Advisory | GHSA-vm84-8c4p-64hx |
| Aliases | CVE-2026-68548 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:L` |
| Weaknesses | [CWE-178](https://cwe.mitre.org/data/definitions/178.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-12-04T21:14:58Z |
| Modified | 2026-12-04T21:14:58Z |
| Reviewed by GitHub | 2026-12-04T21:14:58Z |
| Published by NVD | 2026-11-12T20:18:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/xyproto/algernon | introduced 0, fixed 1.17.10 |  |

## Details

#### Summary
Algernon's URL-prefix authorization gate matches its protected prefixes (`/admin`, `/repo`, `/data`) with **case-sensitive** `strings.HasPrefix`, while the exact same raw `req.URL.Path` is later resolved against the filesystem. On case-insensitive filesystems (Windows NTFS — always; macOS APFS/HFS+ — default), a request for `/Admin/secret.lua` evades every protected-prefix check, falls through to the public-prefix accept branch, and then resolves on disk to `admin/secret.lua`. The result is an **unauthenticated bypass** of the `/admin`, `/repo`, and `/data` authorization boundary, enabling read (and, for Lua files, execution) of protected content. The permission system is active in the **default** configuration.

#### Root Cause
The permission gate `Rejected()` (default BoltDB backend: `vendor/github.com/xyproto/permissionbolt/v2/permissionbolt.go:118-149`; identical logic in `vendor/github.com/xyproto/permissions/permissions.go:136-171`) iterates protected prefixes with byte-exact `strings.HasPrefix(req.URL.Path, prefix)`:
- `HasPrefix("/Admin/secret.lua", "/admin")` == `false` (byte `A` != `a`) → admin check skipped.
- No `/repo` / `/data` match either.
- The public loop then evaluates `HasPrefix("/Admin/secret.lua", "/")` == `true` (root is a default public prefix) → `return false` (accept).

The identical mixed-case `req.URL.Path` is passed to `utils.URL2filename` (`engine/handlers.go:591`) and then to `os.Stat` / `os.Open` via `datablock.Exists`. On a case-insensitive filesystem the OS resolves `Admin/secret.lua` to the real `admin/secret.lua`. No case normalization occurs anywhere between the authorization gate and the filesystem read (the `ToLower` at `handlers.go:143` is applied only to compute the MIME extension, after the gate).

#### Impact
Unauthenticated bypass of the `/admin`, `/repo`, `/data` authorization boundary on Windows and macOS deployments:
- Protected Lua under a protected prefix can be executed by requesting a case-variant path.
- Protected static content under those prefixes can be read.
This is distinct from the NTFS alternate-data-stream / trailing-character source-disclosure issue (which lives in `FilePage`/`filepath.Ext` dispatch): this bypass is in the `Rejected()` permission-prefix matcher and requires a separate fix (case normalization of the path before prefix comparison).

#### Attack Chain
1. Entry: unauthenticated GET `/Admin/secret.lua` (or `/Repo/...`, `/Data/...`) on a Windows/macOS host.
2. Gate: `Rejected()` iterates protected prefixes with case-sensitive `HasPrefix` → no protected match; public `/` prefix matches → accept.
3. Resolve: `URL2filename` + `os.Open` resolve `Admin/secret.lua` to `admin/secret.lua` on the case-insensitive FS.
4. Sink: protected file is read/executed and returned to the unauthenticated client.

#### Bypass Evidence
`Rejected()` uses byte-exact `strings.HasPrefix`; no `ToLower` is applied to the path before prefix comparison. The existing NTFS-filename advisory's fix (rejecting `:`, trailing dot, trailing space in `FilePage`) does not normalize case and does not block this vector. Verified at HEAD.

#### Suggested Fix
Lower-case (or otherwise canonicalize) `req.URL.Path` before comparing against protected prefixes in `Rejected()`, or refuse to serve files whose on-disk resolved path differs in case from the requested path.

#### Affected Versions
Algernon through v1.17.9 (latest release / HEAD).

Reported by **zx (Jace)**

## References

- WEB: <https://github.com/xyproto/algernon/security/advisories/GHSA-vm84-8c4p-64hx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-68548>
- WEB: <https://github.com/xyproto/algernon/commit/a94f4e37831073fe9872e6f4510d5ac16f4aa7da>
- PACKAGE: <https://github.com/xyproto/algernon>
- WEB: <https://github.com/xyproto/algernon/releases/tag/v1.17.10>
