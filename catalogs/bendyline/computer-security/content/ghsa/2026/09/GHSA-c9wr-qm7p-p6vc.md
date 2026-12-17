---
id: "ghsa-c9wr-qm7p-p6vc"
title: "GHSA-c9wr-qm7p-p6vc: Duplicate Advisory: vm2: NodeVM custom resolution bypasses external path boundaries"
aliases:
  - "GHSA-c9wr-qm7p-p6vc"
order: 79739072
ghsa:
  id: "GHSA-c9wr-qm7p-p6vc"
  severity: "CRITICAL"
  published: "2026-09-27T03:31:03Z"
  modified: "2026-10-05T23:23:51Z"
  withdrawn: "2026-10-05T23:23:51Z"
  ecosystems:
    - "npm"
  packages:
    - "vm2"
  cwes:
    - "CWE-863"
---

# GHSA-c9wr-qm7p-p6vc: Duplicate Advisory: vm2: NodeVM custom resolution bypasses external path boundaries

> This advisory was withdrawn on 2026-10-05T23:23:51Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-c9wr-qm7p-p6vc |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-09-27T03:31:03Z |
| Modified | 2026-10-05T23:23:51Z |
| Withdrawn | 2026-10-05T23:23:51Z |
| Reviewed by GitHub | 2026-10-05T23:23:51Z |
| Published by NVD | 2026-09-27T02:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | vm2 | introduced 0, fixed 3.12.2 |  |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-5h3f-q97h-ccvc. This link is maintained to preserve external references.

#### Original Description
vm2 before 3.12.2 contains an authorization bypass in the NodeVM external-module resolver. When an embedder configures `require.external` with a custom resolver (and `context: 'host'`), `LegacyResolver.customResolve` in lib/resolver-compat.js records the resolved module directory in `this.externals` as `new RegExp('^' + escapeRegExp(resolvedPath))`, without requiring a path separator or end-of-string boundary. Untrusted guest code can therefore require the allowlisted module (e.g. `foo`) and then require the absolute path of a non-allowlisted sibling whose path merely shares the resolved prefix (e.g. `.../node_modules/foo2/index.js`); the sibling passes `isPathAllowedForModule` and is loaded through `hostRequire`, so its top-level code runs in the host process before the exports are wrapped with `vm.readonly`, resulting in a sandbox escape and arbitrary code execution in the host context.

## References

- WEB: <https://github.com/patriksimek/vm2/security/advisories/GHSA-5h3f-q97h-ccvc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-100721>
- WEB: <https://github.com/patriksimek/vm2/commit/6ac3916da84e060c403e407b6b6318fcc66b0e72>
- WEB: <https://github.com/patriksimek/vm2/commit/91034466bfb7f56b95fd48083ec6ca36d058f164>
- WEB: <https://github.com/patriksimek/vm2/commit/ab4ee7d803e8c80155e9eb3672226bddbca4aa9c>
- WEB: <https://www.vulncheck.com/advisories/vm2-before-3.12.2-authorization-bypass-via-custom-resolver>

## Additional data

- **aliases**: (none)
