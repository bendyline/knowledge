---
id: "ghsa-2cmg-v53w-8xfp"
title: "GHSA-2cmg-v53w-8xfp: Backstage: Improper repository path validation in a Scaffolder backend module"
aliases:
  - "GHSA-2cmg-v53w-8xfp"
  - "CVE-2026-106560"
order: 79738992
ghsa:
  id: "GHSA-2cmg-v53w-8xfp"
  severity: "HIGH"
  published: "2026-10-07T18:02:59Z"
  modified: "2026-10-07T18:02:59Z"
  ecosystems:
    - "npm"
  packages:
    - "@backstage/plugin-scaffolder-backend-module-confluence-to-markdown"
  cwes:
    - "CWE-22"
---

# GHSA-2cmg-v53w-8xfp: Backstage: Improper repository path validation in a Scaffolder backend module

| Field | Value |
| --- | --- |
| Advisory | GHSA-2cmg-v53w-8xfp |
| Aliases | CVE-2026-106560 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:L` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-10-07T18:02:59Z |
| Modified | 2026-10-07T18:02:59Z |
| Reviewed by GitHub | 2026-10-07T18:02:59Z |
| Published by NVD | 2026-10-07T15:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @backstage/plugin-scaffolder-backend-module-confluence-to-markdown | introduced 0, fixed 0.3.25 |  |

## Details

##### Impact

An authenticated user who can execute an affected template and control its repository file location may cause generated content to be written outside the task workspace, within locations writable by the Backstage backend process.

##### Patches

Patched in `@backstage/plugin-scaffolder-backend-module-confluence-to-markdown` version `0.3.25`

##### Workarounds

- Restrict execution of templates using the affected action to trusted users.
- Remove or disable the affected action until the patched package is deployed.

## References

- WEB: <https://github.com/backstage/backstage/security/advisories/GHSA-2cmg-v53w-8xfp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-106560>
- WEB: <https://github.com/backstage/backstage/commit/5f0000c1d0af05571e357926b3fa33a453337ff0>
- PACKAGE: <https://github.com/backstage/backstage>
- WEB: <https://github.com/backstage/backstage/releases/tag/v1.54.6>
