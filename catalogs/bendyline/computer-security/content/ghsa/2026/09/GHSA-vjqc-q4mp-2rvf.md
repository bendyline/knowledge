---
id: "ghsa-vjqc-q4mp-2rvf"
title: "GHSA-vjqc-q4mp-2rvf: CakePHP: Multiple methods in FunctionsBuilder vulnerable to SQL injection"
aliases:
  - "GHSA-vjqc-q4mp-2rvf"
  - "CVE-2026-79752"
order: 79739082
ghsa:
  id: "GHSA-vjqc-q4mp-2rvf"
  severity: "CRITICAL"
  published: "2026-09-17T20:28:14Z"
  modified: "2026-09-24T14:36:09Z"
  ecosystems:
    - "Packagist"
  packages:
    - "cakephp/database"
    - "cakephp/cakephp"
  cwes:
    - "CWE-89"
---

# GHSA-vjqc-q4mp-2rvf: CakePHP: Multiple methods in FunctionsBuilder vulnerable to SQL injection

| Field | Value |
| --- | --- |
| Advisory | GHSA-vjqc-q4mp-2rvf |
| Aliases | CVE-2026-79752 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-09-17T20:28:14Z |
| Modified | 2026-09-24T14:36:09Z |
| Reviewed by GitHub | 2026-09-17T20:28:14Z |
| Published by NVD | 2026-09-17T15:16:51Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | cakephp/database | introduced 3.0.0, fixed 4.5.12 |  |
| Packagist | cakephp/database | introduced 4.6.0, fixed 4.6.5 |  |
| Packagist | cakephp/database | introduced 5.0.0, fixed 5.1.9 |  |
| Packagist | cakephp/database | introduced 5.2.0, fixed 5.2.14 |  |
| Packagist | cakephp/database | introduced 5.3.0, fixed 5.3.7 |  |
| Packagist | cakephp/cakephp | introduced 0, fixed 4.5.12 |  |
| Packagist | cakephp/cakephp | introduced 4.6.0, fixed 4.6.5 |  |
| Packagist | cakephp/cakephp | introduced 5.0.0, fixed 5.1.9 |  |
| Packagist | cakephp/cakephp | introduced 5.2.0, fixed 5.2.14 |  |
| Packagist | cakephp/cakephp | introduced 5.3.0, fixed 5.3.7 |  |

## Details

##### Impact
The `FunctionsBuilder::cast($field, $dataType)`, `extract($part, $expr)`, `datePart($part, $expr)`, `dateAdd($expr, $value, $unit)` methods are vulnerable to SQL injection if user controlled data is supplied to the (\$dataType / \$part / $unit) parameters.

##### Patches
5.3.7, 5.2.14, 5.1.9, 4.6.5, 4.5.12 contain fixes 

##### Workarounds
Don't provide user controlled data to these functions/parameters.

## References

- WEB: <https://github.com/cakephp/cakephp/security/advisories/GHSA-vjqc-q4mp-2rvf>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-79752>
- WEB: <https://github.com/cakephp/cakephp/pull/19528>
- WEB: <https://github.com/cakephp/cakephp/pull/19520>
- WEB: <https://github.com/cakephp/cakephp/commit/79e1d6bc6f3a50fa01805579076a02c77370c676>
- WEB: <https://github.com/cakephp/cakephp/commit/8699d6f38e25fe46fcc24f2b698809948e71ad7d>
- WEB: <https://github.com/cakephp/cakephp/commit/ab608711674ac662af7315c5cdf1e0fbe2000e45>
- WEB: <https://github.com/cakephp/cakephp/commit/4730e774bd3b9caa90d67af49e27a12033ec3c71>
- WEB: <https://github.com/cakephp/cakephp/commit/3f4d13ea4280067f3381ecf935a8bef5b7cdcc2e>
- WEB: <https://github.com/cakephp/cakephp/commit/3349584ca3a891afaff2dbc324d6b1c09fb880f0>
- WEB: <https://github.com/cakephp/cakephp/releases/tag/4.5.12>
- WEB: <https://github.com/cakephp/cakephp/releases/tag/4.6.5>
- WEB: <https://github.com/cakephp/cakephp/releases/tag/5.1.8>
- WEB: <https://github.com/cakephp/cakephp/releases/tag/5.1.9>
- WEB: <https://github.com/cakephp/cakephp/releases/tag/5.2.14>
- WEB: <https://github.com/cakephp/cakephp/releases/tag/5.3.7>
- PACKAGE: <https://github.com/cakephp/cakephp>
