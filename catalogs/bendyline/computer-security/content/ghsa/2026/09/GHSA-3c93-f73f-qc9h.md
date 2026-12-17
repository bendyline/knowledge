---
id: "ghsa-3c93-f73f-qc9h"
title: "GHSA-3c93-f73f-qc9h: social-auth-core: VK App backend accepts unsigned callback data when auth_key is missing"
aliases:
  - "GHSA-3c93-f73f-qc9h"
  - "CVE-2026-57178"
order: 79739075
ghsa:
  id: "GHSA-3c93-f73f-qc9h"
  severity: "HIGH"
  published: "2026-09-24T19:57:22Z"
  modified: "2026-09-24T19:57:22Z"
  ecosystems:
    - "PyPI"
  packages:
    - "social-auth-core"
  cwes:
    - "CWE-287"
    - "CWE-347"
---

# GHSA-3c93-f73f-qc9h: social-auth-core: VK App backend accepts unsigned callback data when auth_key is missing

| Field | Value |
| --- | --- |
| Advisory | GHSA-3c93-f73f-qc9h |
| Aliases | CVE-2026-57178 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html), [CWE-347](https://cwe.mitre.org/data/definitions/347.html) |
| Published | 2026-09-24T19:57:22Z |
| Modified | 2026-09-24T19:57:22Z |
| Reviewed by GitHub | 2026-09-24T19:57:22Z |
| Published by NVD | 2026-09-24T18:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | social-auth-core | introduced 0, fixed 5.0.0 |  |

## Details

##### Impact

The `vk-app` backend accepted VK application callback data without verifying the callback signature when the `auth_key` parameter was omitted.

Applications using this backend could treat unsigned attacker-controlled data as a verified VK identity. An attacker could choose callback fields such as `viewer_id`, `access_token`, `api_id`, and `api_result`, potentially allowing authentication as an arbitrary VK user ID.

The issue affects only applications using the `vk-app` backend.

##### Patches

The issue has been fixed by requiring `auth_key` to be present and valid before callback data is trusted.

Users should upgrade to a patched version.

Fix:

* https://github.com/python-social-auth/social-core/pull/1811

##### Workarounds

Applications that cannot upgrade immediately should disable the `vk-app` backend by removing `social_core.backends.vk.VKAppOAuth2` from `SOCIAL_AUTH_AUTHENTICATION_BACKENDS`.

There is no complete workaround while continuing to use the vulnerable backend.

##### Credits

Reported by @lalalala5678 through GitHub private vulnerability reporting.

## References

- WEB: <https://github.com/python-social-auth/social-core/security/advisories/GHSA-3c93-f73f-qc9h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-57178>
- WEB: <https://github.com/python-social-auth/social-core/pull/1811>
- WEB: <https://github.com/python-social-auth/social-core/commit/1bfacdd0379e5eb46e169a99ab648b835e9bb6a2>
- PACKAGE: <https://github.com/python-social-auth/social-core>
- WEB: <https://github.com/python-social-auth/social-core/releases/tag/5.0.0>
