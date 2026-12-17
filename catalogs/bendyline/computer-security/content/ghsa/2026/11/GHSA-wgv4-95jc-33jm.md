---
id: "ghsa-wgv4-95jc-33jm"
title: "GHSA-wgv4-95jc-33jm: Duplicate Advisory: Active Storage: Possible arbitrary file write and read in Active Storage image analysis"
aliases:
  - "GHSA-wgv4-95jc-33jm"
order: 79738895
ghsa:
  id: "GHSA-wgv4-95jc-33jm"
  severity: "CRITICAL"
  published: "2026-11-04T15:32:31Z"
  modified: "2026-11-12T23:46:24Z"
  withdrawn: "2026-11-12T23:46:24Z"
  ecosystems:
    - "RubyGems"
  packages:
    - "activestorage"
  cwes:
    - "CWE-1188"
---

# GHSA-wgv4-95jc-33jm: Duplicate Advisory: Active Storage: Possible arbitrary file write and read in Active Storage image analysis

> This advisory was withdrawn on 2026-11-12T23:46:24Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-wgv4-95jc-33jm |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-1188](https://cwe.mitre.org/data/definitions/1188.html) |
| Published | 2026-11-04T15:32:31Z |
| Modified | 2026-11-12T23:46:24Z |
| Withdrawn | 2026-11-12T23:46:24Z |
| Reviewed by GitHub | 2026-11-12T23:46:24Z |
| Published by NVD | 2026-11-04T15:17:42Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| RubyGems | activestorage | introduced 0 | \< 8.0.5.2 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-f3w6-w445-fwh9. This link is maintained to preserve external references.

#### Original Description
The activestorage gem before 8.1.4.1 for Ruby on Rails, when ImageMagick attachment processing occurs, can allow server read and write operations (e.g., reading secret_key_base) because the ImageMagick analyzer runs when a file is attached, and there is not an ImageMagick security policy to block unintended functionality.

## References

- WEB: <https://github.com/rails/rails/security/advisories/GHSA-f3w6-w445-fwh9>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-122006>
- WEB: <https://github.com/digitalocean/droplet-1-clicks/pull/488>
- WEB: <https://github.com/rubysec/ruby-advisory-db/pull/1300>
- WEB: <https://github.com/alan-turing-institute/cyber-threat-observatory/blob/main/reports/2026-11-04/TIER_2_CVE-2026-122006.md>
- WEB: <https://github.com/rails/rails/releases/tag/v8.0.5.2>
- WEB: <https://github.com/rails/rails/releases/tag/v8.1.4.1>

## Additional data

- **aliases**: (none)
