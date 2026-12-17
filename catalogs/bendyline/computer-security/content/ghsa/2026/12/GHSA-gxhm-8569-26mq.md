---
id: "ghsa-gxhm-8569-26mq"
title: "GHSA-gxhm-8569-26mq: DevGuard: Cross-tenant webhook hijacking and deletion: missing organization-ownership check on webhook update/delete"
aliases:
  - "GHSA-gxhm-8569-26mq"
  - "CVE-2026-77566"
order: 79738788
ghsa:
  id: "GHSA-gxhm-8569-26mq"
  severity: "HIGH"
  published: "2026-12-11T22:28:03Z"
  modified: "2026-12-11T22:28:04Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/l3montree-dev/devguard"
  cwes:
    - "CWE-285"
    - "CWE-862"
---

# GHSA-gxhm-8569-26mq: DevGuard: Cross-tenant webhook hijacking and deletion: missing organization-ownership check on webhook update/delete

| Field | Value |
| --- | --- |
| Advisory | GHSA-gxhm-8569-26mq |
| Aliases | CVE-2026-77566 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-285](https://cwe.mitre.org/data/definitions/285.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-12-11T22:28:03Z |
| Modified | 2026-12-11T22:28:04Z |
| Reviewed by GitHub | 2026-12-11T22:28:03Z |
| Published by NVD | 2026-12-09T16:16:50Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/l3montree-dev/devguard | introduced 0, fixed 1.9.1 |  |

## Details

##### Impact

The webhook update and delete operations resolve the target webhook integration solely by
its identifier and never verify that it belongs to the organization in the request path.
An authenticated user who is only an administrator of their **own** organization can
therefore modify or delete webhook integrations belonging to **any other organization**,
given knowledge of the target webhook's UUID.

```
PUT    /organizations/{org}/integrations/webhook/{id}
DELETE /organizations/{org}/integrations/webhook/{id}
```

Both routes are placed under the organization “update access control” group
(router/org_router.go:86, 100, 105), which enforces `NeededScope(["manage"])` and
`OrganizationAccessControlMiddleware(ObjectOrganization, ActionUpdate)`. These checks only
validate that the caller is an admin of the **organization named in the path** — which the
attacker satisfies using their organization. The handlers never compare the targeted
webhook's owning organization against that path organization:

- **Update** (controllers/webhook_controller.go:67-122) reads the webhook ID from the
  request **body** (`data.ID`), loads the existing record via
  `GetClientByIntegrationID(uuidID)`, and saves new values. It even copies the original
  `OrgID`/`ProjectID` from the loaded record (lines 106-107), so a foreign organization's
  webhook is rewritten in place — with attacker-controlled `URL`, `Secret`, `Name`,
  `Description`, `SbomEnabled`, and `VulnEnabled`. No ownership check is performed.
- **Delete** (controllers/webhook_controller.go:37-53) deletes by the path `id` via
  `webhookRepository.Delete(uuidID)` with no organization scoping at all.

**Who is impacted:** All multi-tenant DevGuard deployments.

##### Preconditions
- An authenticated account with admin rights over at least one organization (a
  self-created organization is sufficient).
- Knowledge of the target webhook integration's UUID.

##### Patches

> _To be completed._

##### Workarounds

None.

##### Related

- Affected source:
  - `controllers/webhook_controller.go:37-53` (`Delete` — no org ownership check)
  - `controllers/webhook_controller.go:67-122` (`Update` — ID from body, foreign OrgID
    preserved, no ownership check)
  - `router/org_router.go:100,105` (routes only enforce org-of-path admin, not object
    ownership)
  - `controllers/webhook_controller.go:288-352` (`HandleEvent` delivers SBOM/vuln data to
    the configured webhook URL)

Fixed by: https://github.com/l3montree-dev/devguard/commit/6c0d03c17dab365e03cc64019bbc1882ca6ff8c6

##### Credit

A huge thank you to [Laokoon Security](https://laokoon-security.com/) for finding and responsibly reporting this vulnerability as part of a joint penetration test!

## References

- WEB: <https://github.com/l3montree-dev/devguard/security/advisories/GHSA-gxhm-8569-26mq>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-77566>
- WEB: <https://github.com/l3montree-dev/devguard/commit/6c0d03c17dab365e03cc64019bbc1882ca6ff8c6>
- PACKAGE: <https://github.com/l3montree-dev/devguard>
- WEB: <https://github.com/l3montree-dev/devguard/releases/tag/v1.9.1>
