---
id: "ghsa-9q2g-22gh-hmgg"
title: "GHSA-9q2g-22gh-hmgg: Coder VS Code extension allowed workspace settings to trigger command execution"
aliases:
  - "GHSA-9q2g-22gh-hmgg"
  - "CVE-2026-69154"
order: 79738784
ghsa:
  id: "GHSA-9q2g-22gh-hmgg"
  severity: "HIGH"
  published: "2026-12-15T21:12:36Z"
  modified: "2026-12-15T21:12:37Z"
  ecosystems:
    - "npm"
  packages:
    - "coder.coder-remote"
  cwes:
    - "CWE-15"
---

# GHSA-9q2g-22gh-hmgg: Coder VS Code extension allowed workspace settings to trigger command execution

| Field | Value |
| --- | --- |
| Advisory | GHSA-9q2g-22gh-hmgg |
| Aliases | CVE-2026-69154 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-15](https://cwe.mitre.org/data/definitions/15.html) |
| Published | 2026-12-15T21:12:36Z |
| Modified | 2026-12-15T21:12:37Z |
| Reviewed by GitHub | 2026-12-15T21:12:36Z |
| Published by NVD | 2026-11-16T22:18:25Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | coder.coder-remote | introduced 0.1.20, fixed 1.14.6 |  |

## Details

##### Impact

The Coder extension for VS Code allowed workspace and folder settings to override security-sensitive Coder settings. A malicious repository could include a `.vscode/settings.json` file that changed settings such as `coder.headerCommand` or `coder.tlsCertRefreshCommand`, which the extension later executed as shell commands. Other affected settings could redirect the Coder CLI binary or download source, inject CLI or SSH flags, replace TLS material, disable TLS verification, or change identity and credential-storage behavior.

An attacker needs to convince a victim with the Coder extension installed to open a malicious workspace or repository. When the extension activates and reads the affected settings, attacker-controlled commands may execute with the victim user's privileges. The issue also applied to untrusted workspaces because the extension declared untrusted workspace support without preventing these workspace-controlled settings from being consumed.

##### Affected versions

Coder VS Code extension versions greater than or equal to 0.1.20 and earlier than 1.14.6 are affected.

##### Patches

The issue is fixed in version [1.14.6](https://github.com/coder/vscode-coder/releases/tag/v1.14.6). The fix marks security-sensitive settings as `machine` or `application` scoped in the VS Code extension manifest, so VS Code ignores workspace and folder values for those settings before they reach the extension.

##### Workarounds

Upgrade to version 1.14.6 or later. If upgrading immediately is not possible, avoid opening untrusted repositories or workspaces with the Coder extension enabled, and inspect any workspace `.vscode/settings.json` files for `coder.*` settings before opening them. Disabling or uninstalling the extension also prevents exploitation.

##### Related

- Fixed in coder/vscode-coder#965
- Released in [v1.14.6](https://github.com/coder/vscode-coder/releases/tag/v1.14.6)

##### Credits

Coder would like to thank [Anya Sabo](https://github.com/anyasabo) for responsibly disclosing this issue!

## References

- WEB: <https://github.com/coder/vscode-coder/security/advisories/GHSA-9q2g-22gh-hmgg>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-69154>
- WEB: <https://github.com/coder/vscode-coder/pull/965>
- WEB: <https://github.com/coder/vscode-coder/commit/9ee5140aec532b347b72834767ea4f99c01666a0>
- PACKAGE: <https://github.com/coder/vscode-coder>
- WEB: <https://github.com/coder/vscode-coder/releases/tag/v1.14.6>
