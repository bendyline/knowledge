---
id: "ghsa-qf28-8hc6-vwrp"
title: "GHSA-qf28-8hc6-vwrp: Payload: Prototype pollution in Payload Import Export plugin"
aliases:
  - "GHSA-qf28-8hc6-vwrp"
  - "CVE-2026-105844"
order: 79738993
ghsa:
  id: "GHSA-qf28-8hc6-vwrp"
  severity: "CRITICAL"
  published: "2026-10-06T16:09:23Z"
  modified: "2026-10-06T16:09:23Z"
  ecosystems:
    - "npm"
  packages:
    - "@payloadcms/plugin-import-export"
  cwes:
    - "CWE-1321"
---

# GHSA-qf28-8hc6-vwrp: Payload: Prototype pollution in Payload Import Export plugin

| Field | Value |
| --- | --- |
| Advisory | GHSA-qf28-8hc6-vwrp |
| Aliases | CVE-2026-105844 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html) |
| Published | 2026-10-06T16:09:23Z |
| Modified | 2026-10-06T16:09:23Z |
| Reviewed by GitHub | 2026-10-06T16:09:23Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @payloadcms/plugin-import-export | introduced 3.0.0, fixed 3.88.0 |  |
| npm | @payloadcms/plugin-import-export | introduced 4.0.0-canary.0, fixed 4.0.0-canary.27 |  |

## Details

##### Impact
An unauthenticated user could cause unintended application behavior when the Import Export plugin is enabled, allowing an attacker to submit and execute remote code (RCE).

Applications that do not use `@payloadcms/plugin-import-export` are not affected.

##### Patches
Users should upgrade Payload packages to `>= 3.88.0` or `>= 4.0.0-canary.27.`

##### Workarounds
Upgrading is recommended. Until then, disable the Import Export plugin or restrict access to its endpoints.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-qf28-8hc6-vwrp>
- WEB: <https://github.com/payloadcms/payload/commit/a742140ab4fca3160f7f83e9e7d996552ffc3b5a>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.88.0>
