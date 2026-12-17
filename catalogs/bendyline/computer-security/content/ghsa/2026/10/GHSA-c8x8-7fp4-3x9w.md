---
id: "ghsa-c8x8-7fp4-3x9w"
title: "GHSA-c8x8-7fp4-3x9w: ProseMirror has a XSS vulnerability in prosemirror-view's paste handling"
aliases:
  - "GHSA-c8x8-7fp4-3x9w"
  - "CVE-2026-104847"
order: 79738994
ghsa:
  id: "GHSA-c8x8-7fp4-3x9w"
  severity: "HIGH"
  published: "2026-10-05T22:36:06Z"
  modified: "2026-10-05T22:36:06Z"
  ecosystems:
    - "npm"
  packages:
    - "prosemirror-view"
  cwes:
    - "CWE-79"
---

# GHSA-c8x8-7fp4-3x9w: ProseMirror has a XSS vulnerability in prosemirror-view's paste handling

| Field | Value |
| --- | --- |
| Advisory | GHSA-c8x8-7fp4-3x9w |
| Aliases | CVE-2026-104847 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-05T22:36:06Z |
| Modified | 2026-10-05T22:36:06Z |
| Reviewed by GitHub | 2026-10-05T22:36:06Z |
| Published by NVD | 2026-10-02T16:16:47Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | prosemirror-view | introduced 0, fixed 1.42.3 |  |

## Details

##### Impact

When a user pastes attacker-provided HTML into a ProseMirror editor component, this can cause attacker-controlled JavaScript code to run in the browser window containing the editor.

##### Patches

Version 1.42.3 adds validation that prevents this attack.

##### Workarounds

No known workarounds.

## References

- WEB: <https://github.com/ProseMirror/prosemirror-view/security/advisories/GHSA-c8x8-7fp4-3x9w>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104847>
- WEB: <https://github.com/ProseMirror/prosemirror-view/commit/20dc0a911a79f8fc6640dbbea5e7d68d3c4784b7>
- WEB: <https://github.com/ProseMirror/prosemirror-view/commit/2e91a612bbc1248e55b4f6061fc93fe459f977c1>
- PACKAGE: <https://github.com/ProseMirror/prosemirror-view>
