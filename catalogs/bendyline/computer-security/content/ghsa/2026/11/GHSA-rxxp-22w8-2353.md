---
id: "ghsa-rxxp-22w8-2353"
title: "GHSA-rxxp-22w8-2353: Drupal Core allows Exploiting Incorrectly Configured Access Control Security Levels"
aliases:
  - "GHSA-rxxp-22w8-2353"
  - "CVE-2026-132165"
order: 79738873
ghsa:
  id: "GHSA-rxxp-22w8-2353"
  severity: "CRITICAL"
  published: "2026-11-26T03:30:27Z"
  modified: "2026-12-15T19:45:27Z"
  ecosystems:
    - "Packagist"
  packages:
    - "drupal/core"
  cwes:
    - "CWE-306"
---

# GHSA-rxxp-22w8-2353: Drupal Core allows Exploiting Incorrectly Configured Access Control Security Levels

| Field | Value |
| --- | --- |
| Advisory | GHSA-rxxp-22w8-2353 |
| Aliases | CVE-2026-132165 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html) |
| Published | 2026-11-26T03:30:27Z |
| Modified | 2026-12-15T19:45:27Z |
| Reviewed by GitHub | 2026-12-15T19:45:27Z |
| Published by NVD | 2026-11-26T01:17:10Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-132165 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-132165.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | drupal/core | introduced 0, fixed 10.6.22 |  |
| Packagist | drupal/core | introduced 11.0.0, fixed 11.3.22 |  |
| Packagist | drupal/core | introduced 11.4.0, fixed 11.4.13 |  |

## Details

Missing Authentication for Critical Function vulnerability in Drupal Drupal core allows Exploiting Incorrectly Configured Access Control Security Levels. This issue affects Drupal core versions: from 0.0.0 to 10.6.22, from 11.0.0 to 11.3.22, from 11.4.0 to 11.4.13.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-132165>
- PACKAGE: <https://git.drupalcode.org/project/drupal>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-132165>
- WEB: <https://www.drupal.org/sa-core-2026-017>
