---
id: "ghsa-wq5f-xc86-pv6w"
title: "GHSA-wq5f-xc86-pv6w: sharp : Vulnerability in librsvg dependency CVE-2026-96889"
aliases:
  - "GHSA-wq5f-xc86-pv6w"
order: 79738993
ghsa:
  id: "GHSA-wq5f-xc86-pv6w"
  severity: "HIGH"
  published: "2026-10-06T13:43:57Z"
  modified: "2026-10-06T13:43:57Z"
  ecosystems:
    - "npm"
  packages:
    - "sharp"
  cwes:
    - "CWE-1395"
    - "CWE-416"
---

# GHSA-wq5f-xc86-pv6w: sharp : Vulnerability in librsvg dependency CVE-2026-96889

| Field | Value |
| --- | --- |
| Advisory | GHSA-wq5f-xc86-pv6w |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H` |
| Weaknesses | [CWE-1395](https://cwe.mitre.org/data/definitions/1395.html), [CWE-416](https://cwe.mitre.org/data/definitions/416.html) |
| Published | 2026-10-06T13:43:57Z |
| Modified | 2026-10-06T13:43:57Z |
| Reviewed by GitHub | 2026-10-06T13:43:57Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | sharp | introduced 0, fixed 0.35.5 |  |

## Details

##### Impact

A memory-related vulnerability has been discovered and fixed in the upstream librsvg dependency. When certain runtime-specific conditions apply, this vulnerability can lead to possible remote code execution (RCE) on glibc-based Linux.

##### Patches

###### Using prebuilt binaries provided by sharp?

Most people rely on the prebuilt binaries provided by sharp.

Please upgrade sharp to the latest version, currently 0.35.5, which provides librsvg 2.63.2.

###### Using a globally-installed librsvg?

Please ensure you are using the latest librsvg 2.63.2.

##### Workarounds

Add the following to your code to prevent sharp from decoding SVG images.
```js
sharp.block({ operation: ["VipsForeignLoadSvg"] });
```

To avoid RCE, ensure you are using a `node` executable binary compiled as a Position Independent Executable (PIE). Most Linux package managers already use this security-hardening feature however be warned that the "official" Node.js binaries do not.
1

## References

- WEB: <https://github.com/lovell/sharp/security/advisories/GHSA-wq5f-xc86-pv6w>
- WEB: <https://github.com/lovell/sharp/commit/96de105d9d36ab04c76c2b78b97255171630d236>
- PACKAGE: <https://github.com/lovell/sharp>
- WEB: <https://github.com/lovell/sharp/releases/tag/v0.35.5>
- WEB: <https://gitlab.gnome.org/GNOME/librsvg/-/work_items/1241>
- WEB: <https://www.cve.org/CVERecord?id=CVE-2026-96889>

## Additional data

- **aliases**: (none)
