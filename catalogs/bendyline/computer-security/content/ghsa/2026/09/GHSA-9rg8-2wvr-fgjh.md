---
id: "ghsa-9rg8-2wvr-fgjh"
title: "GHSA-9rg8-2wvr-fgjh: Formie: Missing authorization on sent notification resend modal exposes submission PII"
aliases:
  - "GHSA-9rg8-2wvr-fgjh"
  - "CVE-2026-76089"
order: 79739076
ghsa:
  id: "GHSA-9rg8-2wvr-fgjh"
  severity: "HIGH"
  published: "2026-09-23T21:24:01Z"
  modified: "2026-09-23T21:24:01Z"
  ecosystems:
    - "Packagist"
  packages:
    - "verbb/formie"
  cwes:
    - "CWE-200"
    - "CWE-639"
    - "CWE-862"
---

# GHSA-9rg8-2wvr-fgjh: Formie: Missing authorization on sent notification resend modal exposes submission PII

| Field | Value |
| --- | --- |
| Advisory | GHSA-9rg8-2wvr-fgjh |
| Aliases | CVE-2026-76089 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-23T21:24:01Z |
| Modified | 2026-09-23T21:24:01Z |
| Reviewed by GitHub | 2026-09-23T21:24:01Z |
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

The control panel action `formie/sent-notifications/get-resend-modal-content` (`SentNotificationsController::actionGetResendModalContent`) performed only `requireAcceptsJson()` and loaded a `SentNotification` by request `id` without permission or object-level authorization checks.

Any authenticated user who could invoke the action could enumerate notification IDs and read full email content — including recipient headers and the complete HTML body containing submitted form data (PII) — without `formie-accessSentNotifications` or equivalent permission. Sibling actions in the same controller enforced authorization.

##### Patches

Fixed in **3.1.31** (Craft 5) and **2.2.23** (Craft 4).

Craft 5: `canView()` is enforced after loading, consistent with `actionEdit`.  
Craft 4: `formie-viewSentNotifications` permission is required.

##### Workarounds

Restrict CP access to trusted users only until upgraded. No configuration workaround.

- Reported by Jorge González (jorge@jmilla.es)

## References

- WEB: <https://github.com/verbb/formie/security/advisories/GHSA-9rg8-2wvr-fgjh>
- WEB: <https://github.com/verbb/formie/commit/9f4e23c36b907ed7677563231eaba373fdb8b84b>
- WEB: <https://github.com/verbb/formie/commit/ff81a895fa91a2e4efb8d4714501ba2d92df0b76>
- PACKAGE: <https://github.com/verbb/formie>
- WEB: <https://github.com/verbb/formie/releases/tag/2.2.23>
- WEB: <https://github.com/verbb/formie/releases/tag/3.1.31>
