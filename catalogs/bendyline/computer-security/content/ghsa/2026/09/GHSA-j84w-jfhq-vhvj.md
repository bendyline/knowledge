---
id: "ghsa-j84w-jfhq-vhvj"
title: "GHSA-j84w-jfhq-vhvj: Electron: File and HTTP protocol handlers allow cross-origin reads without corsEnabled"
aliases:
  - "GHSA-j84w-jfhq-vhvj"
  - "CVE-2026-102675"
order: 79739070
ghsa:
  id: "GHSA-j84w-jfhq-vhvj"
  severity: "HIGH"
  published: "2026-09-29T18:04:24Z"
  modified: "2026-09-29T18:04:25Z"
  ecosystems:
    - "npm"
  packages:
    - "electron"
  cwes:
    - "CWE-346"
---

# GHSA-j84w-jfhq-vhvj: Electron: File and HTTP protocol handlers allow cross-origin reads without corsEnabled

| Field | Value |
| --- | --- |
| Advisory | GHSA-j84w-jfhq-vhvj |
| Aliases | CVE-2026-102675 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-346](https://cwe.mitre.org/data/definitions/346.html) |
| Published | 2026-09-29T18:04:24Z |
| Modified | 2026-09-29T18:04:25Z |
| Reviewed by GitHub | 2026-09-29T18:04:24Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | electron | introduced 0, fixed 41.10.6 |  |
| npm | electron | introduced 42.0.0-alpha.1, fixed 42.9.2 |  |
| npm | electron | introduced 43.0.0-alpha.1, fixed 43.4.1 |  |
| npm | electron | introduced 44.0.0-alpha.1, fixed 44.0.0-beta.5 |  |

## Details

##### Impact

Responses served through `protocol.registerFileProtocol` or `protocol.registerHttpProtocol` for a custom scheme registered with `supportFetchAPI: true` but without `corsEnabled: true` could be read cross-origin by web content. This completes the fix for CVE-2026-70604.

Apps are only affected if they register such a scheme, serve it through one of those handlers, and load untrusted content. Apps that set `corsEnabled: true`, or that do not load untrusted content, are not affected.

##### Workarounds

Set `corsEnabled: true` on the scheme, or do not load untrusted content in windows that can reach it.

##### Fixed Versions

* `44.0.0-beta.5`
* `43.4.1`
* `42.9.2`
* `41.10.6`

##### For more information

If you have any questions or comments about this advisory, email us at [security@electronjs.org](mailto:security@electronjs.org)

## References

- WEB: <https://github.com/electron/electron/security/advisories/GHSA-j84w-jfhq-vhvj>
- WEB: <https://github.com/electron/electron/commit/4d2784cc8592471ee2276235b8c2a03efddf937d>
- WEB: <https://github.com/electron/electron/commit/80178e4631cb2f6a5e42f8e793b2ae9624e78a0d>
- WEB: <https://github.com/electron/electron/commit/c595b05976e7a885465b043d17e00a92fc3c3397>
- WEB: <https://github.com/electron/electron/commit/ef75c4b98caaa3ebc615f1eba302027028ee04d2>
- PACKAGE: <https://github.com/electron/electron>
- WEB: <https://github.com/electron/electron/releases/tag/v41.10.6>
- WEB: <https://github.com/electron/electron/releases/tag/v42.9.2>
- WEB: <https://github.com/electron/electron/releases/tag/v43.4.1>
- WEB: <https://github.com/electron/electron/releases/tag/v44.0.0-beta.5>
