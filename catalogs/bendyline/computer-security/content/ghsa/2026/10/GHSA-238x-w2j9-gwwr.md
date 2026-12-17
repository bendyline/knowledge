---
id: "ghsa-238x-w2j9-gwwr"
title: "GHSA-238x-w2j9-gwwr: Payload vulnerable to API key disclosure through ordinary document reads"
aliases:
  - "GHSA-238x-w2j9-gwwr"
  - "CVE-2026-105849"
order: 79738993
ghsa:
  id: "GHSA-238x-w2j9-gwwr"
  severity: "HIGH"
  published: "2026-10-06T16:18:16Z"
  modified: "2026-10-06T16:18:16Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-201"
    - "CWE-862"
---

# GHSA-238x-w2j9-gwwr: Payload vulnerable to API key disclosure through ordinary document reads

| Field | Value |
| --- | --- |
| Advisory | GHSA-238x-w2j9-gwwr |
| Aliases | CVE-2026-105849 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-201](https://cwe.mitre.org/data/definitions/201.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-10-06T16:18:16Z |
| Modified | 2026-10-06T16:18:16Z |
| Reviewed by GitHub | 2026-10-06T16:18:16Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 3.0.0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

##### Impact

Users with read access to other user documents could access their active API keys. An exposed key grants the target account’s permissions until rotated or disabled.

You are affected if:

- An authentication collection enables `useAPIKey`.
- Users have read access to other user documents containing active API keys.

##### Patches

Users should upgrade payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

##### Workarounds

Disable `useAPIKey` or restrict users to reading only their own authentication document. Rotate any API key that may have been exposed.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-238x-w2j9-gwwr>
- WEB: <https://github.com/payloadcms/payload/commit/880d2e900be22cd66a9e939f2b3e702fa413180f>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
