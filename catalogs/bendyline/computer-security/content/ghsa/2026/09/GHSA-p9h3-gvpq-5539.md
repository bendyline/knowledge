---
id: "ghsa-p9h3-gvpq-5539"
title: "GHSA-p9h3-gvpq-5539: Snipe-IT: Stored XSS via Custom Field name in asset-list column headers"
aliases:
  - "GHSA-p9h3-gvpq-5539"
  - "CVE-2026-62368"
order: 79739075
ghsa:
  id: "GHSA-p9h3-gvpq-5539"
  severity: "HIGH"
  published: "2026-09-24T18:19:30Z"
  modified: "2026-09-24T18:19:30Z"
  ecosystems:
    - "Packagist"
  packages:
    - "snipe/snipe-it"
  cwes:
    - "CWE-79"
---

# GHSA-p9h3-gvpq-5539: Snipe-IT: Stored XSS via Custom Field name in asset-list column headers

| Field | Value |
| --- | --- |
| Advisory | GHSA-p9h3-gvpq-5539 |
| Aliases | CVE-2026-62368 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:H/UI:R/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-79](https://cwe.mitre.org/data/definitions/79.html) |
| Published | 2026-09-24T18:19:30Z |
| Modified | 2026-09-24T18:19:30Z |
| Reviewed by GitHub | 2026-09-24T18:19:30Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | snipe/snipe-it | introduced 0, fixed 8.7.0 |  |

## Details

##### Impact
A user with the "customfields.create" permission can store HTML/JS in a Custom Field name, which is later rendered as an asset-list column title WITHOUT escaping at app/Presenters/AssetPresenter.php line 364 ('title' => $field->name) and injected into the table header by the bundled bootstrap-table plugin. It executes for anyone who opens an asset list (e.g. /hardware), including superusers, on page load with no interaction. Since "customfields.create" can be granted to non-superusers, a lower-privileged user gets script execution in a superuser's session -> privilege escalation.

STEPS TO REPRODUCE
1. As a user with "customfields.create", create a Custom Field named: `<img src=x onerror=alert(1)>`
2. Add the field to a fieldset that is associated with an asset model.
3. Open `/hardware` -> the payload executes on load.

DEMONSTRATED IMPACT
An account holding ONLY "customfields.create" (HTTP 403 on /users) planted a payload that, when a superuser opened /hardware, issued an authenticated request in that session and granted the attacker's own account the "superuser" permission (afterwards: GET /users = 200, isSuperUser() = true).

ROOT CAUSE
- Blade {{ }} encodes the data-columns attribute, but the browser decodes it back before bootstrap-table reads the title; bootstrap-table then renders the header title unescaped because its table-level "escape" option defaults to false and is never enabled. (The per-column 'escape' => true covers cell values, not the header title.)
##### Patches
Patched in https://github.com/grokability/snipe-it/commit/58754e4e3b86b58a0c4523012ef04a2ae990d2c8

## References

- WEB: <https://github.com/grokability/snipe-it/security/advisories/GHSA-p9h3-gvpq-5539>
- WEB: <https://github.com/grokability/snipe-it/commit/58754e4e3b86b58a0c4523012ef04a2ae990d2c8>
- PACKAGE: <https://github.com/grokability/snipe-it>
- WEB: <https://github.com/grokability/snipe-it/releases/tag/v8.7.0>
