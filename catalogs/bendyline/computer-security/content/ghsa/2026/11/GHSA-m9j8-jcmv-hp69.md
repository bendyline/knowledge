---
id: "ghsa-m9j8-jcmv-hp69"
title: "GHSA-m9j8-jcmv-hp69: SvelteKit: Build-time server-only module import guard could fail, resulting in server secrets being statically replaced in client bundle"
aliases:
  - "GHSA-m9j8-jcmv-hp69"
  - "CVE-2026-128118"
order: 79738883
ghsa:
  id: "GHSA-m9j8-jcmv-hp69"
  severity: "HIGH"
  published: "2026-11-16T14:59:00Z"
  modified: "2026-11-16T14:59:00Z"
  ecosystems:
    - "npm"
  packages:
    - "@sveltejs/kit"
  cwes:
    - "CWE-200"
    - "CWE-668"
---

# GHSA-m9j8-jcmv-hp69: SvelteKit: Build-time server-only module import guard could fail, resulting in server secrets being statically replaced in client bundle

| Field | Value |
| --- | --- |
| Advisory | GHSA-m9j8-jcmv-hp69 |
| Aliases | CVE-2026-128118 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-668](https://cwe.mitre.org/data/definitions/668.html) |
| Published | 2026-11-16T14:59:00Z |
| Modified | 2026-11-16T14:59:00Z |
| Reviewed by GitHub | 2026-11-16T14:59:00Z |
| Published by NVD | 2026-11-13T20:18:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @sveltejs/kit | introduced 3.0.0, fixed 3.1.1 | \<= 3.1.0 |

## Details

Under certain circumstances, server-only imports, which typically cannot be included in the client bundle, could make their way into it, potentially exposing secrets. This could only occur when those server-only imports were made through `src/params.js`.

## References

- WEB: <https://github.com/sveltejs/kit/security/advisories/GHSA-m9j8-jcmv-hp69>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-128118>
- WEB: <https://github.com/sveltejs/kit/commit/ae07803806f75b8b5662ae4ab92934ca1356fd84>
- PACKAGE: <https://github.com/sveltejs/kit>
- WEB: <https://github.com/sveltejs/kit/releases/tag/@sveltejs/kit@3.1.1>
