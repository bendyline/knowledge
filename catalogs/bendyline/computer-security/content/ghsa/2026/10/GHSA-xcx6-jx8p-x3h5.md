---
id: "ghsa-xcx6-jx8p-x3h5"
title: "GHSA-xcx6-jx8p-x3h5: MSAL Node authorization code flow may disclose parameters to an attacker-controlled endpoint"
aliases:
  - "GHSA-xcx6-jx8p-x3h5"
  - "CVE-2026-109461"
order: 79738976
ghsa:
  id: "GHSA-xcx6-jx8p-x3h5"
  severity: "HIGH"
  published: "2026-10-23T22:16:44Z"
  modified: "2026-10-23T22:16:44Z"
  ecosystems:
    - "npm"
  packages:
    - "@azure/msal-node"
  cwes:
    - "CWE-346"
---

# GHSA-xcx6-jx8p-x3h5: MSAL Node authorization code flow may disclose parameters to an attacker-controlled endpoint

| Field | Value |
| --- | --- |
| Advisory | GHSA-xcx6-jx8p-x3h5 |
| Aliases | CVE-2026-109461 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-346](https://cwe.mitre.org/data/definitions/346.html) |
| Published | 2026-10-23T22:16:44Z |
| Modified | 2026-10-23T22:16:44Z |
| Reviewed by GitHub | 2026-10-23T22:16:44Z |
| Published by NVD | 2026-10-16T18:17:31Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @azure/msal-node | introduced 5.0.0-beta.0, fixed 7.1.0 |  |

## Details

##### Impact

Origin validation error in Microsoft Authentication Library (MSAL) for Node.js allows an unauthorized attacker to disclose information over a network. This affects the auth_code flow.

##### Patches

Version 7.1.0 and higher are patched.

##### Workarounds

Ensure you pass in only the auth_code to to acquireTokenByCode

## References

- WEB: <https://github.com/AzureAD/microsoft-authentication-library-for-js/security/advisories/GHSA-xcx6-jx8p-x3h5>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-109461>
- WEB: <https://github.com/AzureAD/microsoft-authentication-library-for-js/pull/8901>
- WEB: <https://github.com/AzureAD/microsoft-authentication-library-for-js/commit/f550958586475dbfeb1cd44be14a2d653728850e>
- PACKAGE: <https://github.com/AzureAD/microsoft-authentication-library-for-js>
- WEB: <https://github.com/AzureAD/microsoft-authentication-library-for-js/releases/tag/msal-node-v7.1.0>
- WEB: <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109461>
