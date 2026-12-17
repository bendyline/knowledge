---
id: "ghsa-7vg8-29qx-jgj8"
title: "GHSA-7vg8-29qx-jgj8: Payload: Client uploads could overwrite S3 objects"
aliases:
  - "GHSA-7vg8-29qx-jgj8"
  - "CVE-2026-105867"
order: 79738992
ghsa:
  id: "GHSA-7vg8-29qx-jgj8"
  severity: "HIGH"
  published: "2026-10-07T20:28:59Z"
  modified: "2026-10-07T20:28:59Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/storage-s3"
  cwes:
    - "CWE-639"
---

# GHSA-7vg8-29qx-jgj8: Payload: Client uploads could overwrite S3 objects

| Field | Value |
| --- | --- |
| Advisory | GHSA-7vg8-29qx-jgj8 |
| Aliases | CVE-2026-105867 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-10-07T20:28:59Z |
| Modified | 2026-10-07T20:28:59Z |
| Reviewed by GitHub | 2026-10-07T20:28:59Z |
| Published by NVD | 2026-10-06T17:17:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/storage-s3 | introduced 0, fixed 3.90.0 |  |
| npm | @payloadcms/storage-s3 | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

##### Impact
An authenticated user could overwrite an existing S3 object belonging to another upload collection, bypassing that collection’s access controls and prior file validation.

You are affected if ALL of these are true:
- Client uploads are enabled for multiple collections that share an S3 bucket.
- useCompositePrefixes is not configured or is set to `false`.

##### Patches
Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

##### Workarounds
Disable client uploads until you can upgrade.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-7vg8-29qx-jgj8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105867>
- WEB: <https://github.com/payloadcms/payload/commit/2df8238fbf17edfce335c399b90bf524ba9906a2>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
