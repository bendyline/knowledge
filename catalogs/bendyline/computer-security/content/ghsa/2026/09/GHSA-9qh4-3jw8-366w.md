---
id: "ghsa-9qh4-3jw8-366w"
title: "GHSA-9qh4-3jw8-366w: Electron: <webview> can enable Node.js integration in Web Workers despite embedder restrictions"
aliases:
  - "GHSA-9qh4-3jw8-366w"
  - "CVE-2026-102676"
order: 79739070
ghsa:
  id: "GHSA-9qh4-3jw8-366w"
  severity: "HIGH"
  published: "2026-09-29T18:02:18Z"
  modified: "2026-09-29T18:02:19Z"
  ecosystems:
    - "npm"
  packages:
    - "electron"
  cwes:
    - "CWE-1188"
    - "CWE-269"
---

# GHSA-9qh4-3jw8-366w: Electron: \<webview\> can enable Node.js integration in Web Workers despite embedder restrictions

| Field | Value |
| --- | --- |
| Advisory | GHSA-9qh4-3jw8-366w |
| Aliases | CVE-2026-102676 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-1188](https://cwe.mitre.org/data/definitions/1188.html), [CWE-269](https://cwe.mitre.org/data/definitions/269.html) |
| Published | 2026-09-29T18:02:18Z |
| Modified | 2026-09-29T18:02:19Z |
| Reviewed by GitHub | 2026-09-29T18:02:18Z |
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

A `<webview>` could enable Node.js integration in its Web Workers even when its embedder had Node.js integration disabled, giving guest content more privilege than the embedder allowed.

Apps are only affected if they enable the `<webview>` tag and the embedder is unsandboxed. Apps that do not use `<webview>`, or that keep the embedder sandboxed, are not affected.

##### Workarounds

Remove `nodeIntegrationInWorker` from the guest preferences in a `will-attach-webview` handler, or do not enable the `<webview>` tag when loading untrusted content.

##### Fixed Versions

* `44.0.0-beta.5`
* `43.4.1`
* `42.9.2`
* `41.10.6`

##### For more information

If you have any questions or comments about this advisory, email us at [security@electronjs.org](mailto:security@electronjs.org)

## References

- WEB: <https://github.com/electron/electron/security/advisories/GHSA-9qh4-3jw8-366w>
- WEB: <https://github.com/electron/electron/commit/6462a2e1dc4e6adffd3b7d9b9be1474c45dcbbe2>
- WEB: <https://github.com/electron/electron/commit/9a675aef8822bae4088567822969f900b3a37671>
- WEB: <https://github.com/electron/electron/commit/b3ae0aab5cf81c2ed03d04df1ae8e69ecfab7886>
- WEB: <https://github.com/electron/electron/commit/cd34f335c8664613db5b6e61ae51e2e1846233ae>
- PACKAGE: <https://github.com/electron/electron>
- WEB: <https://github.com/electron/electron/releases/tag/v41.10.6>
- WEB: <https://github.com/electron/electron/releases/tag/v42.9.2>
- WEB: <https://github.com/electron/electron/releases/tag/v43.4.1>
- WEB: <https://github.com/electron/electron/releases/tag/v44.0.0-beta.5>
