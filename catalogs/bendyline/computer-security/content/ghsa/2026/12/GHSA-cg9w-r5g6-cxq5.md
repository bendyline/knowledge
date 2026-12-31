---
id: "ghsa-cg9w-r5g6-cxq5"
title: "GHSA-cg9w-r5g6-cxq5: Bahmni-Core: High Risk Patient Search is Vulnerable to SQL Injection"
aliases:
  - "GHSA-cg9w-r5g6-cxq5"
  - "CVE-2026-63192"
order: 79738798
ghsa:
  id: "GHSA-cg9w-r5g6-cxq5"
  severity: "HIGH"
  published: "2026-12-01T17:22:16Z"
  modified: "2026-12-01T17:25:03Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.bahmni.module:bahmnicore-omod"
  cwes:
    - "CWE-89"
---

# GHSA-cg9w-r5g6-cxq5: Bahmni-Core: High Risk Patient Search is Vulnerable to SQL Injection

| Field | Value |
| --- | --- |
| Advisory | GHSA-cg9w-r5g6-cxq5 |
| Aliases | CVE-2026-63192 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N/` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-12-01T17:22:16Z |
| Modified | 2026-12-01T17:25:03Z |
| Reviewed by GitHub | 2026-12-01T17:22:16Z |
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
An attacker with authenticated access could potentially exfiltrate sensitive data from the database. Attack demonstrates read-only access to sensitive data. Although no data is returned, attacker can use techniques like boolean blind and error based exfil to identify patient data.  


##### Patches
Should be applied to bahmnicore-omod 0.93 and above.

##### Workarounds
1. If a particular implementation is not using the "High Risk Patients" search query, then remove the global property "emrapi.sqlSearch.highRiskPatients".
2. If deployment is done only targeted users within a specific network, restrict access only for trusted IP addresses.
3. Audit Access: Review and restrict access to the SQL Search to only essential personnel.
4. Monitor Logs: Closely monitor system and application logs for unusual activity, particularly around data-access.

## References

- WEB: <https://github.com/Bahmni/bahmni-core/security/advisories/GHSA-cg9w-r5g6-cxq5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-63192>
- WEB: <https://github.com/Bahmni/bahmni-core/commit/74a33668784ead3e41ce20c0146f21375ddb9ad2>
- WEB: <https://github.com/Bahmni/bahmni-core/commit/e1fd8f04799ddfa434b60c0146deb487ef70d335>
- PACKAGE: <https://github.com/Bahmni/bahmni-core>
- WEB: <https://github.com/Bahmni/bahmni-core/releases/tag/0.93.1>
- WEB: <https://github.com/Bahmni/bahmni-core/releases/tag/2.0.1>
