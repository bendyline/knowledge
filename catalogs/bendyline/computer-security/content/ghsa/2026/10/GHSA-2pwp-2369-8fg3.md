---
id: "ghsa-2pwp-2369-8fg3"
title: "GHSA-2pwp-2369-8fg3: Payload: Bypassed sanitization of user uploaded SVGs"
aliases:
  - "GHSA-2pwp-2369-8fg3"
  - "CVE-2026-105862"
order: 79738992
ghsa:
  id: "GHSA-2pwp-2369-8fg3"
  severity: "HIGH"
  published: "2026-10-07T20:29:36Z"
  modified: "2026-10-07T20:29:36Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-434"
    - "CWE-79"
---

# GHSA-2pwp-2369-8fg3: Payload: Bypassed sanitization of user uploaded SVGs

| Field | Value |
| --- | --- |
| Advisory | GHSA-2pwp-2369-8fg3 |
| Aliases | CVE-2026-105862 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-434](https://cwe.mitre.org/data/definitions/434.html), [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-10-07T20:29:36Z |
| Modified | 2026-10-07T20:29:36Z |
| Reviewed by GitHub | 2026-10-07T20:29:36Z |
| Published by NVD | 2026-10-06T17:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact

A malicious SVG file upload could bypass sanitization, be stored, and execute attacker-controlled JavaScript (XSS) after a user downloads it and opens it.

**You are affected if:**

- You have a collection configured to upload and allow SVG files which can then be downloaded by users.

#### Patches

The fix validates SVG content on every upload path and hardens SVG/XML delivery so stored SVGs cannot frame attacker content.

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

#### Workarounds

Disallow SVG uploads, or serve uploaded SVGs as downloads with Content-Disposition: attachment and a strict CSP. These mitigations reduce exposure but do not replace upgrading when the patched release is available.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-2pwp-2369-8fg3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105862>
- WEB: <https://github.com/payloadcms/payload/commit/a8c3a8e8e2680c96ec4f66f5b3854c5df6c35adf>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
