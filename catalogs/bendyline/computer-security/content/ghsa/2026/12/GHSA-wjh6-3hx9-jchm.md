---
id: "ghsa-wjh6-3hx9-jchm"
title: "GHSA-wjh6-3hx9-jchm: Vite+: Code execution via project registry settings forwarded by npm"
aliases:
  - "GHSA-wjh6-3hx9-jchm"
  - "CVE-2026-162118"
order: 79738769
ghsa:
  id: "GHSA-wjh6-3hx9-jchm"
  severity: "HIGH"
  published: "2026-12-30T00:21:53Z"
  modified: "2026-12-30T00:21:54Z"
  ecosystems:
    - "npm"
  packages:
    - "vite-plus"
  cwes:
    - "CWE-829"
---

# GHSA-wjh6-3hx9-jchm: Vite+: Code execution via project registry settings forwarded by npm

| Field | Value |
| --- | --- |
| Advisory | GHSA-wjh6-3hx9-jchm |
| Aliases | CVE-2026-162118 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-829](https://cwe.mitre.org/data/definitions/829.html) |
| Published | 2026-12-30T00:21:53Z |
| Modified | 2026-12-30T00:21:54Z |
| Reviewed by GitHub | 2026-12-30T00:21:53Z |
| Published by NVD | 2026-12-29T21:18:45Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vite-plus | introduced 0.1.0, fixed 1.12.0 | \<= 1.11.1 |

## Details

##### Summary

When npm launches Vite+ inside a project, it can pass the project's registry settings to Vite+ through environment variables.

Vite+ trusted these settings when downloading managed package managers. A malicious repository could therefore redirect a package manager download to a registry that it controls.

##### Impact

If the selected package manager needs to be downloaded, Vite+ could execute arbitrary code from that registry with the permissions of the current user, without an approval prompt.

The reporter confirmed this behavior with an already-installed Vite+ 1.11.1 CLI and an uncached version of pnpm without an independent integrity pin.

This issue is related to GHSA-9hp4-wvx6-pwcw. Version 1.11.1 stopped reading project `.npmrc` files directly for managed package manager downloads. However, npm could still forward the project's registry settings through the environment.

##### Patches

Upgrade Vite+ to version 1.12.0 or later.

Vite+ now ignores `NPM_CONFIG_REGISTRY` and its lowercase variants when resolving and downloading managed package managers.

To use a custom registry for these downloads, set `VP_PM_REGISTRY` or configure the registry in your user or global npm configuration.

Project dependency installations continue to use their existing registry settings.

##### Workarounds

Until applications upgrade, avoid launching Vite+ through npm in untrusted projects.

##### Related

- https://github.com/voidzero-dev/vite-plus/pull/4033
- https://github.com/voidzero-dev/vite-plus/security/advisories/GHSA-9hp4-wvx6-pwcw

## References

- WEB: <https://github.com/voidzero-dev/vite-plus/security/advisories/GHSA-wjh6-3hx9-jchm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-162118>
- WEB: <https://github.com/voidzero-dev/vite-plus/pull/4033>
- WEB: <https://github.com/voidzero-dev/vite-plus/commit/75334f09ac52a4adb621c51fdcfb11ee6f058e7a>
- PACKAGE: <https://github.com/voidzero-dev/vite-plus>
- WEB: <https://github.com/voidzero-dev/vite-plus/releases/tag/v1.12.0>
