---
id: "ghsa-c84m-p8px-4wpx"
title: "GHSA-c84m-p8px-4wpx: Spiral Framework: Session id path traversal in spiral/session leading to arbitrary file write"
aliases:
  - "GHSA-c84m-p8px-4wpx"
  - "CVE-2026-77402"
order: 79738788
ghsa:
  id: "GHSA-c84m-p8px-4wpx"
  severity: "CRITICAL"
  published: "2026-12-11T00:27:41Z"
  modified: "2026-12-11T00:27:42Z"
  ecosystems:
    - "Packagist"
  packages:
    - "spiral/framework"
    - "spiral/session"
  cwes:
    - "CWE-22"
    - "CWE-697"
    - "CWE-73"
---

# GHSA-c84m-p8px-4wpx: Spiral Framework: Session id path traversal in spiral/session leading to arbitrary file write

| Field | Value |
| --- | --- |
| Advisory | GHSA-c84m-p8px-4wpx |
| Aliases | CVE-2026-77402 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-697](https://cwe.mitre.org/data/definitions/697.html), [CWE-73](https://cwe.mitre.org/data/definitions/73.html) |
| Published | 2026-12-11T00:27:41Z |
| Modified | 2026-12-11T00:27:42Z |
| Reviewed by GitHub | 2026-12-11T00:27:41Z |
| Published by NVD | 2026-12-09T21:41:50Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | spiral/framework | introduced 0, fixed 3.13.1 |  |
| Packagist | spiral/framework | introduced 3.14.0, fixed 3.17.1 |  |
| Packagist | spiral/session | introduced 0, fixed 3.13.1 |  |
| Packagist | spiral/session | introduced 3.14.0, fixed 3.17.1 |  |

## Details

#### Impact

The HTTP session component takes the session id straight from the client-supplied `sid` cookie. The id validator `Session::validID()` was inert because it compared the result of `preg_match()` with `!== false`: `preg_match()` returns `1` on match, `0` on no match and `false` only on an engine error, so the allowlist accepted **every** string, including one containing path separators and `..` segments.

The default file-based session handler (`FileHandler`) then built the on-disk path by concatenating that attacker-controlled id onto the session directory with no containment (`getFilename()` used neither `basename()` nor `realpath()`). An unauthenticated request carrying `Cookie: sid=../../some/path` therefore caused the serialized session to be written — and any missing parent directories to be created — at an arbitrary location outside the configured `runtime/session` directory.

This arbitrary file write is guaranteed by the framework and requires no cooperation from the application. Because the written bytes are the serialized `$_SESSION`, an application that stores an attacker-influenced value in the session (a repopulated form field, a search term, a flash message, a username) lets the attacker control part of the file content; writing a `.php` file into a served directory, or into any file later included as PHP, escalates the write to remote code execution.

The same defect also enables session fixation, since the attacker fully chooses the session id.

#### Affected component

- `Spiral\Session\Session::validID()` — the inert comparison (root cause).
- `Spiral\Session\Handler\FileHandler::getFilename()` — the path built without containment (sink).
- Reachable in the default HTTP stack: the `sid` cookie is returned verbatim by the session middleware and is excluded from cookie encryption by default.

#### Patches

Fixed in https://github.com/spiral/framework/pull/1291:

- `Session::validID()` now compares with `=== 1`, so a non-matching id is rejected as intended. This alone blocks the traversal.
- `FileHandler::getFilename()` now wraps the id in `basename()` as defense in depth, so a crafted id can never leave the configured directory even if some other caller reaches the handler with an unvalidated id.

#### Workarounds

If you cannot upgrade immediately, set `session.use_strict_mode=1` in PHP so the runtime refuses to adopt an externally supplied session id.

## References

- WEB: <https://github.com/spiral/framework/security/advisories/GHSA-c84m-p8px-4wpx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77402>
- WEB: <https://github.com/spiral/framework/pull/1291>
- WEB: <https://github.com/spiral/framework/commit/9dafc402bbe0dc2363c503965d7db4a2b19363ea>
- WEB: <https://github.com/spiral/framework/commit/a38d2c64f26a1204a0320958b08d616b06cb04e6>
- PACKAGE: <https://github.com/spiral/framework>
- WEB: <https://github.com/spiral/framework/releases/tag/3.13.1>
- WEB: <https://github.com/spiral/framework/releases/tag/3.17.1>
