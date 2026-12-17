---
id: "ghsa-qc22-rmgc-vg94"
title: "GHSA-qc22-rmgc-vg94: MONAILabel: Path traversal in datastore upload endpoints allows arbitrary file write"
aliases:
  - "GHSA-qc22-rmgc-vg94"
  - "CVE-2026-133968"
order: 79738783
ghsa:
  id: "GHSA-qc22-rmgc-vg94"
  severity: "CRITICAL"
  published: "2026-12-16T21:47:55Z"
  modified: "2026-12-16T21:47:56Z"
  ecosystems:
    - "PyPI"
  packages:
    - "monailabel"
  cwes:
    - "CWE-22"
---

# GHSA-qc22-rmgc-vg94: MONAILabel: Path traversal in datastore upload endpoints allows arbitrary file write

| Field | Value |
| --- | --- |
| Advisory | GHSA-qc22-rmgc-vg94 |
| Aliases | CVE-2026-133968 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-16T21:47:55Z |
| Modified | 2026-12-16T21:47:56Z |
| Reviewed by GitHub | 2026-12-16T21:47:55Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-133968 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-133968.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | monailabel | introduced 0, fixed 0.8.6 |  |

## Details

Originally reported by @aws-sec-vdp at https://github.com/Project-MONAI/MONAI/security/advisories/GHSA-cxx7-378q-5622

Solved here (https://github.com/Project-MONAI/MONAILabel/pull/1915) and re-reported to generate CVE in the correct repository. 
##### Impact

The `PUT /datastore/image` endpoint accepts a caller-controlled `image` query parameter that is used as the image ID without validation. `LocalDatastore.add_image()` appends the file extension to this ID, joins it onto the datastore image directory, and writes the uploaded file to the resulting path with `shutil.copy()`. Because the resolved path is never checked to be inside the datastore, a value such as `../../../tmp/x` writes the uploaded content to any location the MONAI Label process can write to. `LocalDatastore.save_label()` (`PUT /datastore/label`) builds its destination from the image ID and label tag in the same way.

An arbitrary file write can lead to remote code execution (for example by overwriting application code or adding entries to `.ssh/authorized_keys` or cron), or to denial of service by overwriting configuration files.

Authentication is disabled by default (`MONAI_LABEL_AUTH_ENABLE=False`), so in the default configuration any network client that can reach the server can exploit this. With authentication enabled, the `ANNOTATOR` role is sufficient.

This issue was originally reported privately against the MONAI repository (GHSA-cxx7-378q-5622) and is tracked here because the affected code is in MONAI Label.

##### Patches

Fixed in https://github.com/Project-MONAI/MONAILabel/pull/1915. Both `add_image()` and `save_label()` now resolve the destination (including the label tag directory) and reject any path outside the datastore image/labels directories. The `/datastore/image` endpoint also reduces the image ID to its basename and rejects empty or dot-prefixed IDs with HTTP 400. The fix will be included in the next MONAI Label release.

##### Workarounds

Until you can upgrade:

- Enable authentication (`MONAI_LABEL_AUTH_ENABLE=True`) and do not grant the `ANNOTATOR` role to untrusted users.
- Do not expose the MONAI Label server to untrusted networks.
- Run the server as an unprivileged user with write access limited to the datastore directory.

## References

- WEB: <https://github.com/Project-MONAI/MONAILabel/security/advisories/GHSA-qc22-rmgc-vg94>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133968>
- WEB: <https://github.com/Project-MONAI/MONAILabel/pull/1915>
- WEB: <https://github.com/Project-MONAI/MONAILabel/commit/113527bf638585ee5de6a1839b985829331ea272>
- WEB: <https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own>
- PACKAGE: <https://github.com/Project-MONAI/MONAILabel>
- WEB: <https://github.com/Project-MONAI/MONAILabel/releases/tag/0.8.6>
- WEB: <https://github.com/pypa/advisory-database/tree/main/vulns/monailabel/PYSEC-2026-4401.yaml>
- WEB: <https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-133968>
- WEB: <https://www.theregister.com/security/2026/11/20/china-attackers-deployed-ai-agents-that-autonomously-found-and-exploited-a-0-day-to-take-over-a-university-server/5311382>
