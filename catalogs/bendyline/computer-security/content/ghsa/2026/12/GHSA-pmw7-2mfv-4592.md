---
id: "ghsa-pmw7-2mfv-4592"
title: "GHSA-pmw7-2mfv-4592: Bahmni-Core: Path traversal enables arbitrary file write via admin CSV import"
aliases:
  - "GHSA-pmw7-2mfv-4592"
  - "CVE-2026-63194"
order: 79738798
ghsa:
  id: "GHSA-pmw7-2mfv-4592"
  severity: "HIGH"
  published: "2026-12-01T17:30:00Z"
  modified: "2026-12-01T17:30:00Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.bahmni.module:bahmnicore-omod"
  cwes:
    - "CWE-22"
---

# GHSA-pmw7-2mfv-4592: Bahmni-Core: Path traversal enables arbitrary file write via admin CSV import

| Field | Value |
| --- | --- |
| Advisory | GHSA-pmw7-2mfv-4592 |
| Aliases | CVE-2026-63194 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-22](https://cwe.mitre.org/data/definitions/22.html) |
| Published | 2026-12-01T17:30:00Z |
| Modified | 2026-12-01T17:30:00Z |
| Reviewed by GitHub | 2026-12-01T17:30:00Z |
| Published by NVD | 2026-11-11T03:16:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.bahmni.module:bahmnicore-omod` | introduced 0, fixed 0.93.1 |  |
| Maven | `org.bahmni.module:bahmnicore-omod` | introduced 1.0.0, fixed 2.0.1 |  |

## Details

##### Impact
Insufficient validation of input paths during the admin CSV import process allows for potential arbitrary file write.

##### Patches
Patches should be applied to bahmnicore-omod versions 0.93 and above.

##### Workarounds
1. On the ingress-controller or proxy block/restrict access to /openmrs/ws/rest/v1/bahmnicore/admin/upload/* onto trusted IP addresses. 
2. Until application of the patched version, remove access to Bahmni frontend "Admin Page" and also review list of user access, although the backend API is still exposed. 
3. Audit Access: Review and restrict access to the Admin CSV import to only essential personnel. 
4. Monitor Logs: Closely monitor system and application logs for unusual activity, particularly around data-access and file-upload endpoints.

## References

- WEB: <https://github.com/Bahmni/bahmni-core/security/advisories/GHSA-pmw7-2mfv-4592>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63194>
- WEB: <https://github.com/Bahmni/bahmni-core/commit/74a33668784ead3e41ce20c0146f21375ddb9ad2>
- WEB: <https://github.com/Bahmni/bahmni-core/commit/e1fd8f04799ddfa434b60c0146deb487ef70d335>
- PACKAGE: <https://github.com/Bahmni/bahmni-core>
- WEB: <https://github.com/Bahmni/bahmni-core/releases/tag/0.93.1>
- WEB: <https://github.com/Bahmni/bahmni-core/releases/tag/2.0.1>
