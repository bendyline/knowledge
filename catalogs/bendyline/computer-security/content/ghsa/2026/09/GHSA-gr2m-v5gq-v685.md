---
id: "ghsa-gr2m-v5gq-v685"
title: "GHSA-gr2m-v5gq-v685: Electron: Windows opened from a sandboxed top-level document do not inherit its sandbox restrictions"
aliases:
  - "GHSA-gr2m-v5gq-v685"
  - "CVE-2026-102674"
order: 79739070
ghsa:
  id: "GHSA-gr2m-v5gq-v685"
  severity: "HIGH"
  published: "2026-09-29T18:05:11Z"
  modified: "2026-09-29T18:05:11Z"
  ecosystems:
    - "npm"
  packages:
    - "electron"
  cwes:
    - "CWE-266"
    - "CWE-693"
---

# GHSA-gr2m-v5gq-v685: Electron: Windows opened from a sandboxed top-level document do not inherit its sandbox restrictions

| Field | Value |
| --- | --- |
| Advisory | GHSA-gr2m-v5gq-v685 |
| Aliases | CVE-2026-102674 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-266](https://cwe.mitre.org/data/definitions/266.html), [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-29T18:05:11Z |
| Modified | 2026-09-29T18:05:11Z |
| Reviewed by GitHub | 2026-09-29T18:05:11Z |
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

Windows opened from a sandboxed top-level document did not inherit that document's HTML `sandbox` restrictions, so content that was meant to run sandboxed could open a window with the app's full origin. GHSA-hq2x-r82h-9wj4 covers the same issue for sandboxed iframes.

Apps are only affected if they render untrusted content in a sandboxed top-level document that allows popups. Apps that deny popups from untrusted content with `setWindowOpenHandler` are not affected.

##### Workarounds

Return `{ action: 'deny' }` from `setWindowOpenHandler` for windows opened by untrusted content.

##### Fixed Versions

* `44.0.0-beta.5`
* `43.4.1`
* `42.9.2`
* `41.10.6`

##### For more information

If you have any questions or comments about this advisory, email us at [security@electronjs.org](mailto:security@electronjs.org)

## References

- WEB: <https://github.com/electron/electron/security/advisories/GHSA-gr2m-v5gq-v685>
- WEB: <https://github.com/electron/electron/commit/29fc130569f970e91e355383821a4af0f25724a2>
- WEB: <https://github.com/electron/electron/commit/3ecf3e74f4be6e2360644679b0b4698742be0e1d>
- WEB: <https://github.com/electron/electron/commit/6594d5a5b074cf501da084dc7908d3df0d68a886>
- WEB: <https://github.com/electron/electron/commit/e9c4d3cbe912e18d7c63af78e63e98ae7a48cd3a>
- PACKAGE: <https://github.com/electron/electron>
- WEB: <https://github.com/electron/electron/releases/tag/v41.10.6>
- WEB: <https://github.com/electron/electron/releases/tag/v42.9.2>
- WEB: <https://github.com/electron/electron/releases/tag/v43.4.1>
- WEB: <https://github.com/electron/electron/releases/tag/v44.0.0-beta.5>
