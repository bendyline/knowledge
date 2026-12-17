---
id: "ghsa-wr57-hqmp-fgvh"
title: "GHSA-wr57-hqmp-fgvh: Umbraco: Delivery API leaks protected (Public Access) content through Content Picker / Multi-Node Tree Picker expansion"
aliases:
  - "GHSA-wr57-hqmp-fgvh"
  - "CVE-2026-69197"
order: 79739082
ghsa:
  id: "GHSA-wr57-hqmp-fgvh"
  severity: "HIGH"
  published: "2026-09-17T16:29:46Z"
  modified: "2026-09-17T16:29:46Z"
  ecosystems:
    - "NuGet"
  packages:
    - "Umbraco.Cms"
  cwes:
    - "CWE-200"
    - "CWE-862"
---

# GHSA-wr57-hqmp-fgvh: Umbraco: Delivery API leaks protected (Public Access) content through Content Picker / Multi-Node Tree Picker expansion

| Field | Value |
| --- | --- |
| Advisory | GHSA-wr57-hqmp-fgvh |
| Aliases | CVE-2026-69197 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-09-17T16:29:46Z |
| Modified | 2026-09-17T16:29:46Z |
| Reviewed by GitHub | 2026-09-17T16:29:46Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| NuGet | Umbraco.Cms | introduced 12.0.0, fixed 13.15.1 |  |
| NuGet | Umbraco.Cms | introduced 14.0.0-rc1, fixed 17.5.3 |  |
| NuGet | Umbraco.Cms | introduced 18.0.0, fixed 18.0.2 |  |

## Details

The Content Delivery API enforces member / Public Access protection only at the controller layer, against the node that is directly requested. When a public (unprotected) node references a protected node through a Content Picker or Multi-Node Tree Picker (including those nested inside Block List, Block Grid, or Rich Text Editor blocks), the Delivery API expands and serializes the protected node with no access check applied.

Similarly, configuration based restrictions based on aliases of allowed or disallowed content types are by-passed for referenced content items that are retrieved via property expansion.

As a result, an anonymous / unauthorized caller can retrieve a protected node's:
- Name, route, and id — always, even without expansion, and
- Full property values — when the request uses ?expand on the picker property.
A direct request for the same protected node correctly returns 401 Unauthorized, which makes the leak easy to miss: the protection appears to work, but is bypassed via reference expansion.

##### Impact
Confidential, member-gated content (e.g. pricing, internal documents, gated articles) referenced by any publicly readable node is disclosed to unauthenticated clients. No write/integrity or availability impact.

Highest impact when the Delivery API is publicly readable (DeliveryApi:PublicAccess: true).
Still exploitable, at reduced severity, when the Delivery API is gated by the org-wide API key (the key holder still bypasses per-node Public Access).

##### Patches
13.15.1, 17.5.3, 18.0.2

##### References
https://docs.umbraco.com/umbraco-cms/develop-with-umbraco/headless-and-apis/content-delivery-api

## References

- WEB: <https://github.com/umbraco/Umbraco-CMS/security/advisories/GHSA-wr57-hqmp-fgvh>
- WEB: <https://github.com/umbraco/Umbraco-CMS/commit/26312a3f717a0f33bb3d7d28b14bef3592bdb0fe>
- WEB: <https://github.com/umbraco/Umbraco-CMS/commit/5360e2a9681ce2d0024be374e80339260bcc2511>
- WEB: <https://github.com/umbraco/Umbraco-CMS/commit/a9649da4e5a0786db7688bd6b5036a21df26b015>
- PACKAGE: <https://github.com/umbraco/Umbraco-CMS>
- WEB: <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-13.15.1>
- WEB: <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-17.5.3>
- WEB: <https://github.com/umbraco/Umbraco-CMS/releases/tag/release-18.0.2>
