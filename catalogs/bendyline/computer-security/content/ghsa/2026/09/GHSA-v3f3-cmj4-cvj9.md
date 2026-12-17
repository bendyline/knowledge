---
id: "ghsa-v3f3-cmj4-cvj9"
title: "GHSA-v3f3-cmj4-cvj9: Formie: Integration form-settings action allows SSRF and exfiltration of stored integration credentials"
aliases:
  - "GHSA-v3f3-cmj4-cvj9"
  - "CVE-2026-76086"
order: 79739076
ghsa:
  id: "GHSA-v3f3-cmj4-cvj9"
  severity: "HIGH"
  published: "2026-09-23T18:33:57Z"
  modified: "2026-09-23T18:33:57Z"
  ecosystems:
    - "Packagist"
  packages:
    - "verbb/formie"
  cwes:
    - "CWE-862"
    - "CWE-915"
    - "CWE-918"
---

# GHSA-v3f3-cmj4-cvj9: Formie: Integration form-settings action allows SSRF and exfiltration of stored integration credentials

| Field | Value |
| --- | --- |
| Advisory | GHSA-v3f3-cmj4-cvj9 |
| Aliases | CVE-2026-76086 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:L/A:N` |
| Weaknesses | [CWE-862](https://cwe.mitre.org/data/definitions/862.html), [CWE-915](https://cwe.mitre.org/data/definitions/915.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-09-23T18:33:57Z |
| Modified | 2026-09-23T18:33:57Z |
| Reviewed by GitHub | 2026-09-23T18:33:57Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | verbb/formie | introduced 3.0.0, fixed 3.1.31 |  |
| Packagist | verbb/formie | introduced 0, fixed 2.2.23 |  |

## Details

##### Impact

The control panel action `formie/integrations/form-settings` (`IntegrationsController::actionFormSettings`) was reachable by any authenticated user without the appropriate form integration permissions. The action applied request-supplied settings to a fully configured integration via `setAttributes($settings, false)`, allowing an attacker to overwrite outbound host properties (e.g. `apiUrl`) while the server sent stored API keys or OAuth tokens to the attacker-controlled host. The remote response was returned in the JSON body (non-blind SSRF).

This is an incomplete remediation of [GHSA-cvpc-hccg-wmw4](https://github.com/advisories?query=GHSA-cvpc-hccg-wmw4). The `form-settings` action was excluded from the permission gate added in 3.1.28.

Any site where a low-privileged user can authenticate (including front-end members on sites with public registration) could exfiltrate CRM/email-marketing/webhook integration credentials and probe internal network endpoints.

##### Patches

Fixed in **3.1.31** (Craft 5) and **2.2.23** (Craft 4).

The action now requires a CP request, a valid `formId`, and form integration permissions (`formie-showFormIntegrations` / per-form variant on Craft 5; `formie-manageFormIntegrations` / per-form variant on Craft 4). Request settings are filtered to an allowlist; URL, host, and credential properties cannot be overridden from user input.

##### Workarounds

Restrict front-end user registration and limit CP access until upgraded. No configuration-only workaround fully mitigates the issue.

- Reported by Jorge González (jorge@jmilla.es)

## References

- WEB: <https://github.com/verbb/formie/security/advisories/GHSA-v3f3-cmj4-cvj9>
- WEB: <https://github.com/verbb/formie/commit/6735fe4ae8f6a2a76930716ad7876b236f7c530d>
- WEB: <https://github.com/verbb/formie/commit/dde7799dfa7e4d0a11e28754ad8544dba62d5def>
- ADVISORY: <https://github.com/advisories/GHSA-cvpc-hccg-wmw4>
- PACKAGE: <https://github.com/verbb/formie>
- WEB: <https://github.com/verbb/formie/releases/tag/2.2.23>
- WEB: <https://github.com/verbb/formie/releases/tag/3.1.31>
