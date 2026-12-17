---
id: "ghsa-hrh2-vp3x-79xf"
title: "GHSA-hrh2-vp3x-79xf: @xhmikosr/decompress: Path traversal via symlink chain"
aliases:
  - "GHSA-hrh2-vp3x-79xf"
  - "CVE-2026-101894"
order: 79739070
ghsa:
  id: "GHSA-hrh2-vp3x-79xf"
  severity: "CRITICAL"
  published: "2026-09-29T23:49:42Z"
  modified: "2026-09-29T23:49:42Z"
  ecosystems:
    - "npm"
  packages:
    - "@xhmikosr/decompress"
    - "decompress"
  cwes:
    - "CWE-22"
    - "CWE-59"
---

# GHSA-hrh2-vp3x-79xf: @xhmikosr/decompress: Path traversal via symlink chain

| Field | Value |
| --- | --- |
| Advisory | GHSA-hrh2-vp3x-79xf |
| Aliases | CVE-2026-101894 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html), [CWE-59](https://cwe.mitre.org/data/definitions/59.html) |
| Published | 2026-09-29T23:49:42Z |
| Modified | 2026-09-29T23:49:42Z |
| Reviewed by GitHub | 2026-09-29T23:49:42Z |
| Published by NVD | 2026-09-28T17:17:48Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @xhmikosr/decompress | introduced 11.0.0, fixed 11.1.4 | \<= 11.1.3 |
| npm | @xhmikosr/decompress | introduced 0, fixed 10.2.2 | \<= 10.2.1 |
| npm | decompress | introduced 0, last_affected 4.2.1 |  |

## Details

##### Impact

When extracting an untrusted archive with the default `decompress(input, output)` API, a crafted archive containing a chain of symlink entries can make a later entry resolve **outside** the output directory. The lexical containment checks pass, but the kernel follows the planted symlinks to a path outside `output`, letting an attacker write (and read) files outside the intended extraction directory. Overwriting startup scripts or configuration can lead to remote code execution.

This is a bypass of the hardening in GHSA-mp2f-45pm-3cg9. Any application that extracts attacker-controlled archives is affected.

##### Patches

Fixed in **11.1.4** (`latest`) and backported to **10.2.2** (`release-v10` dist-tag). Upgrade to one of these.

The unmaintained upstream `decompress` package shares this flaw and will not be patched. Migrate to `@xhmikosr/decompress@11.1.4` (or `@10.2.2`).

##### Workarounds

None. Do not extract untrusted archives on affected versions. If you cannot upgrade, validate entries out of band and reject any whose resolved path escapes the target directory.

## References

- WEB: <https://github.com/XhmikosR/decompress/security/advisories/GHSA-hrh2-vp3x-79xf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-101894>
- WEB: <https://github.com/XhmikosR/decompress/commit/5f4b2f64abb31bbaf1fef8975b595fd7df2558d8>
- WEB: <https://github.com/XhmikosR/decompress/commit/f6c88c668216d6a12c6cecf4fe0b6c70bf77050a>
- PACKAGE: <https://github.com/XhmikosR/decompress>
- WEB: <https://github.com/XhmikosR/decompress/releases/tag/v10.2.2>
- WEB: <https://github.com/XhmikosR/decompress/releases/tag/v11.1.4>
