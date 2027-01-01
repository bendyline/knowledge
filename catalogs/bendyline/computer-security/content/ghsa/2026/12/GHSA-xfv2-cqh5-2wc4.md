---
id: "ghsa-xfv2-cqh5-2wc4"
title: "GHSA-xfv2-cqh5-2wc4: Vaadin Framework 8 session lock leak allows denial of service"
aliases:
  - "GHSA-xfv2-cqh5-2wc4"
  - "CVE-2026-110803"
order: 79738778
ghsa:
  id: "GHSA-xfv2-cqh5-2wc4"
  severity: "HIGH"
  published: "2026-12-21T22:42:02Z"
  modified: "2026-12-21T22:42:02Z"
  ecosystems:
    - "Maven"
  packages:
    - "com.vaadin:vaadin-server"
    - "com.vaadin:vaadin-server-mpr-jakarta"
  cwes:
    - "CWE-400"
    - "CWE-667"
---

# GHSA-xfv2-cqh5-2wc4: Vaadin Framework 8 session lock leak allows denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-xfv2-cqh5-2wc4 |
| Aliases | CVE-2026-110803 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-667](https://cwe.mitre.org/data/definitions/667.html) |
| Published | 2026-12-21T22:42:02Z |
| Modified | 2026-12-21T22:42:02Z |
| Reviewed by GitHub | 2026-12-21T22:42:02Z |
| Published by NVD | 2026-10-21T19:16:58Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Maven | `com.vaadin:vaadin-server` | introduced 8.16.0, fixed 8.32.2 |  |
| Maven | `com.vaadin:vaadin-server-mpr-jakarta` | introduced 8.18.0, fixed 8.32.2 |  |

## Details

VaadinService.requestEnd() in Vaadin Framework 8 locks the session and then reads the v-uiId request parameter outside the block that releases the lock. A request carrying a non-numeric v-uiId makes Integer.parseInt throw while the lock is held, so the lock is never released and the container thread returns to its pool still owning it. Every later request to that session blocks forever, and repeating the request exhausts the thread pool and takes the application down. No authentication is required beyond a session cookie. Vaadin 10 and later and Vaadin Framework 7 are not affected.

Workaround: reject requests whose v-uiId is not an integer in a VaadinServlet.service() override.

## References

- WEB: <https://github.com/vaadin/framework/security/advisories/GHSA-xfv2-cqh5-2wc4>
- PACKAGE: <https://github.com/vaadin/framework>
- WEB: <https://github.com/vaadin/framework/releases/tag/8.32.2>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-110803>
- WEB: <https://vaadin.com/security/cve-2026-110803>
