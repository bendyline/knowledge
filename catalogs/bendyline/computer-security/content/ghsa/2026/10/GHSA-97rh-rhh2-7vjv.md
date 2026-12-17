---
id: "ghsa-97rh-rhh2-7vjv"
title: "GHSA-97rh-rhh2-7vjv: Payload: Remote Code Execution through first-register"
aliases:
  - "GHSA-97rh-rhh2-7vjv"
  - "CVE-2026-105858"
order: 79738992
ghsa:
  id: "GHSA-97rh-rhh2-7vjv"
  severity: "HIGH"
  published: "2026-10-07T20:29:58Z"
  modified: "2026-10-07T20:29:58Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-1321"
    - "CWE-94"
---

# GHSA-97rh-rhh2-7vjv: Payload: Remote Code Execution through first-register

| Field | Value |
| --- | --- |
| Advisory | GHSA-97rh-rhh2-7vjv |
| Aliases | CVE-2026-105858 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html), [CWE-94](https://cwe.mitre.org/data/definitions/94.html) |
| Published | 2026-10-07T20:29:58Z |
| Modified | 2026-10-07T20:29:58Z |
| Reviewed by GitHub | 2026-10-07T20:29:58Z |
| Published by NVD | 2026-10-06T17:17:21Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

##### Impact
A crafted request to the public first-register operation can be used to perform a RCE exploit.

**You are affected if:**

- You use local auth strategy and your application remains without an initial user created

#### Patches

In the patched version data submission to create first user is properly sanitized.

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-97rh-rhh2-7vjv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105858>
- WEB: <https://github.com/payloadcms/payload/commit/e947fc4ba4a434f276d043386e501b1d14eda679>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
