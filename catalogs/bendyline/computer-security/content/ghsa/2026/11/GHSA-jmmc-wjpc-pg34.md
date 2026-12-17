---
id: "ghsa-jmmc-wjpc-pg34"
title: "GHSA-jmmc-wjpc-pg34: XWiki Platform: HQL injection in search allows unauthenticated database extraction including password hashes"
aliases:
  - "GHSA-jmmc-wjpc-pg34"
  - "CVE-2026-61689"
order: 79738880
ghsa:
  id: "GHSA-jmmc-wjpc-pg34"
  severity: "HIGH"
  published: "2026-11-19T20:44:32Z"
  modified: "2026-11-19T20:44:33Z"
  ecosystems:
    - "Maven"
  packages:
    - "org.xwiki.platform:xwiki-platform-rest-server"
  cwes:
    - "CWE-943"
---

# GHSA-jmmc-wjpc-pg34: XWiki Platform: HQL injection in search allows unauthenticated database extraction including password hashes

| Field | Value |
| --- | --- |
| Advisory | GHSA-jmmc-wjpc-pg34 |
| Aliases | CVE-2026-61689 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-943](https://cwe.mitre.org/data/definitions/943.html) |
| Published | 2026-11-19T20:44:32Z |
| Modified | 2026-11-19T20:44:33Z |
| Reviewed by GitHub | 2026-11-19T20:44:32Z |
| Published by NVD | 2026-11-17T22:19:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `org.xwiki.platform:xwiki-platform-rest-server` | introduced 4.3-milestone-1, fixed 16.10.18 |  |
| Maven | `org.xwiki.platform:xwiki-platform-rest-server` | introduced 18.0.0-rc-1, fixed 18.2.0 |  |
| Maven | `org.xwiki.platform:xwiki-platform-rest-server` | introduced 17.0.0-rc-1, fixed 17.10.5 |  |

## Details

##### Impact
The query REST API allows executing HQL queries to filter the listed pages. While this properly checks access rights for the current user, the query can be used to combine when clauses and blind queries, to recover values, through FROM clause injection to join BaseObject and StringProperty tables, bypassing the HQL validator's SELECT column whitelist. This allows recovering any data that is stored in the database, including data from inaccessible pages, password hashes and passwords stored in configuration properties. For a typical password hash, this requires about 800 requests to the REST API (about one per bit). It should be assumed that when using more complex techniques, this even works when the attacker cannot read any wiki page. Password hashes use salted SHA1 in XWiki which can be cracked offline for weak passwords. Further, the executed database queries could be slow, affecting the availability of the system.

##### Patches
The vulnerability has been fixed in XWiki 16.10.18, 17.10.5 and 18.2.0 by disabling the HQL and WXQL queries in the REST API by default.

##### Workarounds
The requests to the `/rest/wikis/{wikiName}/query` endpoint could be blocked at the web server/reverse proxy level.

## References

- WEB: <https://github.com/xwiki/xwiki-platform/security/advisories/GHSA-jmmc-wjpc-pg34>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61689>
- WEB: <https://github.com/xwiki/xwiki-platform/commit/4d6a2cd9cd049d0c31823ce47bff0a95667967e3>
- WEB: <https://github.com/xwiki/xwiki-platform/commit/62b034daceead8e292244d6c9e651c0ee8b1354c>
- WEB: <https://github.com/xwiki/xwiki-platform/commit/ae540bc3def0d4a30210eb9bead4e559984b4462>
- WEB: <https://github.com/xwiki/xwiki-platform/commit/b63d383f2e2a41826c21a76d678b9b0e1ab0ce52>
- PACKAGE: <https://github.com/xwiki/xwiki-platform>
- WEB: <https://github.com/xwiki/xwiki-platform/releases/tag/xwiki-platform-16.10.18>
- WEB: <https://github.com/xwiki/xwiki-platform/releases/tag/xwiki-platform-17.10.5>
- WEB: <https://github.com/xwiki/xwiki-platform/releases/tag/xwiki-platform-18.2.0>
- WEB: <https://jira.xwiki.org/browse/XWIKI-24061>
