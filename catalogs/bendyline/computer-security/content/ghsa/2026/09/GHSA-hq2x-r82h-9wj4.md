---
id: "ghsa-hq2x-r82h-9wj4"
title: "GHSA-hq2x-r82h-9wj4: Electron drops inherited HTML sandbox restrictions for popups opened through OpenURLFromTab"
aliases:
  - "GHSA-hq2x-r82h-9wj4"
  - "CVE-2026-102673"
order: 79739070
ghsa:
  id: "GHSA-hq2x-r82h-9wj4"
  severity: "HIGH"
  published: "2026-09-29T18:05:34Z"
  modified: "2026-09-29T18:05:35Z"
  ecosystems:
    - "npm"
  packages:
    - "electron"
  cwes:
    - "CWE-346"
    - "CWE-693"
---

# GHSA-hq2x-r82h-9wj4: Electron drops inherited HTML sandbox restrictions for popups opened through OpenURLFromTab

| Field | Value |
| --- | --- |
| Advisory | GHSA-hq2x-r82h-9wj4 |
| Aliases | CVE-2026-102673 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-346](https://cwe.mitre.org/data/definitions/346.html), [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-09-29T18:05:34Z |
| Modified | 2026-09-29T18:05:35Z |
| Reviewed by GitHub | 2026-09-29T18:05:34Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | electron | introduced 0, fixed 41.10.4 |  |
| npm | electron | introduced 42.0.0-alpha.1, fixed 42.5.2 |  |
| npm | electron | introduced 43.0.0-alpha.1, fixed 43.0.0 |  |

## Details

##### Impact

Popups opened from a sandboxed iframe through a link (for example `target="_blank"` or a middle-click) did not inherit the iframe's HTML `sandbox` restrictions. Content that was meant to run sandboxed could open a popup with the embedding app's full origin, gaining access to that origin's cookies, storage, and same-origin scripting.

Apps are only affected if they embed untrusted content in iframes sandboxed with `allow-scripts allow-popups`. Apps that do not embed untrusted content in sandboxed iframes are not affected.

##### Workarounds

Use `setWindowOpenHandler` on the parent `WebContents` to deny or constrain popups opened from sandboxed frames, or do not apply `allow-popups` to sandboxed iframes that render untrusted content.

##### Fixed Versions

* `43.0.0`
* `42.5.2`
* `41.10.4`

##### For more information

If you have any questions or comments about this advisory, email us at [security@electronjs.org](mailto:security@electronjs.org)

## References

- WEB: <https://github.com/electron/electron/security/advisories/GHSA-hq2x-r82h-9wj4>
- WEB: <https://github.com/electron/electron/pull/52133>
- WEB: <https://github.com/electron/electron/commit/7ea14d5f55ecb11a30447701ddca16b3feee0bba>
- WEB: <https://github.com/electron/electron/commit/e26b2640e7795c42bfb111b76009cbb4327c9a69>
- WEB: <https://github.com/electron/electron/commit/ebe1165ee2b05c203c26dd2244ef1c5b9b1c04da>
- PACKAGE: <https://github.com/electron/electron>
- WEB: <https://github.com/electron/electron/releases/tag/v41.10.4>
- WEB: <https://github.com/electron/electron/releases/tag/v42.5.2>
- WEB: <https://github.com/electron/electron/releases/tag/v43.0.0>
