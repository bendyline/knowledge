---
id: "ghsa-8jw7-8qw5-gqr3"
title: "GHSA-8jw7-8qw5-gqr3: TYPO3 CMS Lowlevel permits unauthorized configuration changes through Scheduler"
aliases:
  - "GHSA-8jw7-8qw5-gqr3"
  - "CVE-2026-85400"
order: 79738797
ghsa:
  id: "GHSA-8jw7-8qw5-gqr3"
  severity: "HIGH"
  published: "2026-12-02T21:21:36Z"
  modified: "2026-12-02T21:21:36Z"
  ecosystems:
    - "Packagist"
  packages:
    - "typo3/cms-lowlevel"
  cwes:
    - "CWE-266"
    - "CWE-862"
---

# GHSA-8jw7-8qw5-gqr3: TYPO3 CMS Lowlevel permits unauthorized configuration changes through Scheduler

| Field | Value |
| --- | --- |
| Advisory | GHSA-8jw7-8qw5-gqr3 |
| Aliases | CVE-2026-85400 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:H/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-266](https://cwe.mitre.org/data/definitions/266.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-12-02T21:21:36Z |
| Modified | 2026-12-02T21:21:36Z |
| Reviewed by GitHub | 2026-12-02T21:21:36Z |
| Published by NVD | 2026-09-08T10:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | typo3/cms-lowlevel | introduced 14.2.0, fixed 14.3.7 |  |

## Details

##### Problem
Backend administrators without system maintainer privileges were able to schedule any of the configuration\:remove, configuration\:set, and configuration\:show commands. This allowed them to modify arbitrary system configuration, which is normally limited to system maintainers. As a consequence, this allowed them, for example, to gain system maintainer privileges or cause a denial of service.

Exploiting this vulnerability requires an administrator-level backend user account.

##### Solution
Update to TYPO3 version 14.3.7 LTS that fixes the problem described.

Existing scheduler tasks which are configured to execute one of the mentioned configuration:* commands no longer work. Use alternative execution methods to perform scheduled configuration updates, e.g. by implementing custom cronjobs.

##### Credits
TYPO3 thanks Tharsanan Kurukulasingam for reporting this issue, and security member Elias Häußler for fixing it.

## References

- WEB: <https://github.com/TYPO3/typo3/security/advisories/GHSA-8jw7-8qw5-gqr3>
- WEB: <https://github.com/TYPO3/typo3/commit/b8abe36978c63a0625aee70df078895216e7ee27>
- WEB: <https://github.com/TYPO3/typo3/commit/e15da7ba0218532240578b471152f76c13cb4154>
- WEB: <https://get.typo3.org/release-notes/14.3.7>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/typo3/cms-lowlevel/CVE-2026-85400.yaml>
- PACKAGE: <https://github.com/TYPO3/typo3>
- WEB: <https://github.com/TYPO3/typo3/tree/v14.3.7>
- WEB: <https://news.typo3.com/security/advisory/typo3-core-sa-2026-023>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-85400>
- WEB: <https://review.typo3.org/c/Packages/TYPO3.CMS/+/95716>
- WEB: <https://review.typo3.org/c/Packages/TYPO3.CMS/+/95720>
