---
id: "ghsa-r488-j9vj-wx3q"
title: "GHSA-r488-j9vj-wx3q: Payload Form Builder has an RCE issue"
aliases:
  - "GHSA-r488-j9vj-wx3q"
  - "CVE-2026-105857"
order: 79738992
ghsa:
  id: "GHSA-r488-j9vj-wx3q"
  severity: "CRITICAL"
  published: "2026-10-07T20:28:33Z"
  modified: "2026-10-07T20:28:48Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/plugin-form-builder"
  cwes:
    - "CWE-1321"
    - "CWE-94"
---

# GHSA-r488-j9vj-wx3q: Payload Form Builder has an RCE issue

| Field | Value |
| --- | --- |
| Advisory | GHSA-r488-j9vj-wx3q |
| Aliases | CVE-2026-105857 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-07T20:28:33Z |
| Modified | 2026-10-07T20:28:48Z |
| Reviewed by GitHub | 2026-10-07T20:28:33Z |
| Published by NVD | 2026-10-06T17:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/plugin-form-builder | introduced 0, fixed 3.90.0 |  |
| npm | @payloadcms/plugin-form-builder | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact

A vulnerability in `@payloadcms/plugin-form-builder` in versions < 3.90.0 allow submissions which could be crafted to execute remote code on the server.

**You are affected if:**

- You are using `@payloadcms/plugin-form-builder`

#### Patches

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-r488-j9vj-wx3q>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105857>
- WEB: <https://github.com/payloadcms/payload/commit/333b82b9f3e685fed6826c2e3270da79df8336c6>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
