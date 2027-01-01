---
id: "ghsa-6v4p-4w5x-9fp2"
title: "GHSA-6v4p-4w5x-9fp2: suricata-update: rule archive path traversal allows arbitrary file write"
aliases:
  - "GHSA-6v4p-4w5x-9fp2"
  - "CVE-2026-63347"
order: 79738777
ghsa:
  id: "GHSA-6v4p-4w5x-9fp2"
  severity: "HIGH"
  published: "2026-12-22T19:37:16Z"
  modified: "2026-12-22T19:37:17Z"
  ecosystems:
    - "PyPI"
  packages:
    - "suricata-update"
  cwes:
    - "CWE-22"
---

# GHSA-6v4p-4w5x-9fp2: suricata-update: rule archive path traversal allows arbitrary file write

| Field | Value |
| --- | --- |
| Advisory | GHSA-6v4p-4w5x-9fp2 |
| Aliases | CVE-2026-63347 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-22T19:37:16Z |
| Modified | 2026-12-22T19:37:17Z |
| Reviewed by GitHub | 2026-12-22T19:37:16Z |
| Published by NVD | 2026-12-11T22:18:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | suricata-update | introduced 0, fixed 1.3.8 |  |

## Details

##### Impact

suricata-update's embedded-file handling for downloaded rule archives did not confine destination paths for files referenced by rule keywords such as `lua`, `filemd5`, `filesha1`, and `filesha256`. A malicious tar or zip rule archive can reference members containing `../` so that suricata-update writes attacker-controlled files outside the configured rules directory.

##### Patches

Upgrade to suricata-update 1.3.8. If using Suricata-Update as bundled with Suricata, Suricata 8.0.6 and 7.0.17 will contain Suricata-Update 1.3.8.

##### Workarounds

Avoid running Suricata-Update as root; instead, use a dedicated account. See [Running as a User Other Than Root](https://docs.suricata.io/en/suricata-8.0.5/security.html#running-as-a-user-other-than-root) in the Suricata documentation. Additionally, avoid untrusted ruleset archives.

##### Credits

Reported by Guillem Lefait.

## References

- WEB: <https://github.com/OISF/suricata-update/security/advisories/GHSA-6v4p-4w5x-9fp2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63347>
- WEB: <https://github.com/OISF/suricata-update/commit/fae50697dff60364d6f0638908c6762eec3b421c>
- PACKAGE: <https://github.com/OISF/suricata-update>
- WEB: <https://github.com/OISF/suricata-update/releases/tag/1.3.8>
- WEB: <https://lists.debian.org/debian-lts-announce/2026/10/msg00018.html>
- WEB: <https://redmine.openinfosecfoundation.org/issues/8633>
