---
id: "ghsa-584p-f93j-wpgc"
title: "GHSA-584p-f93j-wpgc: Formie: Unauthenticated users can overwrite incomplete submissions via submit action"
aliases:
  - "GHSA-584p-f93j-wpgc"
  - "CVE-2026-76087"
order: 79739076
ghsa:
  id: "GHSA-584p-f93j-wpgc"
  severity: "HIGH"
  published: "2026-09-23T18:36:44Z"
  modified: "2026-09-23T18:36:44Z"
  ecosystems:
    - "Packagist"
  packages:
    - "verbb/formie"
  cwes:
    - "CWE-639"
    - "CWE-862"
---

# GHSA-584p-f93j-wpgc: Formie: Unauthenticated users can overwrite incomplete submissions via submit action

| Field | Value |
| --- | --- |
| Advisory | GHSA-584p-f93j-wpgc |
| Aliases | CVE-2026-76087 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:H/A:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-23T18:36:44Z |
| Modified | 2026-09-23T18:36:44Z |
| Reviewed by GitHub | 2026-09-23T18:36:44Z |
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

The anonymous front-end action `formie/submissions/submit` (`SubmissionsController::actionSubmit`) trusted a client-supplied `submissionId` when loading an incomplete submission, with no session binding, ownership check, or edit token validation.

An unauthenticated attacker could enumerate sequential submission IDs and overwrite or hijack another user's in-progress (multi-page / save-for-later) submission. Tampered data could be persisted and forwarded via notifications and integrations when the submission was completed.

Completed submissions were not affected (`isIncomplete=true` filter). This is an incomplete remediation of [GHSA-pgxq-p76c-x9cg](https://github.com/advisories?query=GHSA-pgxq-p76c-x9cg), which added edit-token validation to `save-submission` but not to `submit`.

##### Patches

Fixed in **3.1.31** (Craft 5) and **2.2.23** (Craft 4).

When resuming an existing submission on a site request, the submission ID must match the session-bound submission (`Form::getCurrentSubmission()`) or a valid `submissionEditToken` when `editingSubmission` is set. Cross-form submission ID reuse is also rejected.

##### Workarounds

No reliable workaround without upgrading. Disabling multi-page forms or save-for-later reduces exposure but does not remove the vulnerability.

- Reported by Jorge González (jorge@jmilla.es)

## References

- WEB: <https://github.com/verbb/formie/security/advisories/GHSA-584p-f93j-wpgc>
- WEB: <https://github.com/verbb/formie/commit/323c2fe647a76fbccadf749728ee4ad9420efee1>
- WEB: <https://github.com/verbb/formie/commit/78a298ac3baf85ac283988dfce9cd42c9b958f16>
- PACKAGE: <https://github.com/verbb/formie>
- WEB: <https://github.com/verbb/formie/releases/tag/2.2.23>
- WEB: <https://github.com/verbb/formie/releases/tag/3.1.31>
