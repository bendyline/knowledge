---
id: "ghsa-qqvx-wc6h-6prm"
title: "GHSA-qqvx-wc6h-6prm: Drupal core allows site takeover via the installer in unusual or incomplete install states"
aliases:
  - "GHSA-qqvx-wc6h-6prm"
  - "CVE-2026-136716"
order: 79738873
ghsa:
  id: "GHSA-qqvx-wc6h-6prm"
  severity: "HIGH"
  published: "2026-11-26T03:30:27Z"
  modified: "2026-12-17T15:38:03Z"
  ecosystems:
    - "Packagist"
  packages:
    - "drupal/core"
  cwes:
    - "CWE-306"
    - "CWE-754"
---

# GHSA-qqvx-wc6h-6prm: Drupal core allows site takeover via the installer in unusual or incomplete install states

| Field | Value |
| --- | --- |
| Advisory | GHSA-qqvx-wc6h-6prm |
| Aliases | CVE-2026-136716 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-306](https://cwe.mitre.org/data/definitions/306.html), [CWE-754](https://cwe.mitre.org/data/definitions/754.html) |
| Published | 2026-11-26T03:30:27Z |
| Modified | 2026-12-17T15:38:03Z |
| Reviewed by GitHub | 2026-12-17T15:38:01Z |
| Published by NVD | 2026-11-26T01:17:10Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-136716 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-136716.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | drupal/core | introduced 0, fixed 10.6.23 |  |
| Packagist | drupal/core | introduced 11.0.0-alpha1, fixed 11.3.23 |  |
| Packagist | drupal/core | introduced 11.4.0-beta1, fixed 11.4.14 |  |
| Packagist | drupal/core | introduced 11.5.0-beta1, fixed 11.5.0-rc1 |  |
| Packagist | drupal/core | introduced 12.0.0-alpha1, fixed 12.0.0-rc1 |  |

## Details

Improper Check for Unusual or Exceptional Conditions vulnerability in Drupal core allows Forceful Browsing. This issue affects Drupal core versions: from 0.0.0 to before 10.6.23, from 11.0.0 to before 11.3.23, from 11.4.0 to before 11.4.14. Additional vulnerable versions for 11.5.x and 12.0.x and corresponding patched versions are added.

Refer to https://www.drupal.org/sa-core-2026-019 for more details.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-136716>
- WEB: <https://github.com/drupal/drupal/commit/073d93313497f890d01a23afe21c42699ee047d6>
- WEB: <https://github.com/drupal/drupal/commit/07f036cb6ac149b4eac74fa6d9282530ef75997f>
- WEB: <https://github.com/drupal/drupal/commit/1196ce0d2ef2c48aa0a6b77d7433f74fa9a00833>
- WEB: <https://github.com/drupal/drupal/commit/20762f056e1da71f977504e367cc35350c51bd76>
- WEB: <https://github.com/drupal/drupal/commit/311bd83debca7de3309cfb4541994779a3e5e0bb>
- WEB: <https://github.com/drupal/drupal/commit/cc92f32f4a8c49d6cf7de4c0d6aa5e45deef08e7>
- PACKAGE: <https://github.com/drupal/drupal>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-136716>
- WEB: <https://www.drupal.org/project/drupal/releases/10.6.23>
- WEB: <https://www.drupal.org/project/drupal/releases/11.3.23>
- WEB: <https://www.drupal.org/project/drupal/releases/11.4.14>
- WEB: <https://www.drupal.org/sa-core-2026-017>
- WEB: <https://www.drupal.org/sa-core-2026-019>
