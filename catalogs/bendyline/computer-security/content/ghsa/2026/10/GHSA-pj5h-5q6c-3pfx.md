---
id: "ghsa-pj5h-5q6c-3pfx"
title: "GHSA-pj5h-5q6c-3pfx: Payload external upload trust validation issue"
aliases:
  - "GHSA-pj5h-5q6c-3pfx"
  - "CVE-2026-105861"
order: 79738992
ghsa:
  id: "GHSA-pj5h-5q6c-3pfx"
  severity: "HIGH"
  published: "2026-10-07T20:29:41Z"
  modified: "2026-10-07T20:29:41Z"
  ecosystems:
    - "npm"
  packages:
    - "payload"
  cwes:
    - "CWE-200"
    - "CWE-346"
---

# GHSA-pj5h-5q6c-3pfx: Payload external upload trust validation issue

| Field | Value |
| --- | --- |
| Advisory | GHSA-pj5h-5q6c-3pfx |
| Aliases | CVE-2026-105861 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:A/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-346](https://cwe.mitre.org/data/definitions/346.html) |
| Published | 2026-10-07T20:29:41Z |
| Modified | 2026-10-07T20:29:41Z |
| Reviewed by GitHub | 2026-10-07T20:29:41Z |
| Published by NVD | 2026-10-06T17:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | payload | introduced 3.0.0, fixed 3.90.0 |  |
| npm | payload | introduced 4.0.0-canary.0, fixed 4.0.0-canary.34 |  |

## Details

#### Impact

Under certain external upload configurations, Payload could send authentication data to a destination that was not verified as trusted. If the affected request contained a valid session, this could expose that session to an unintended recipient.

**You are affected if:**

- You have enabled external URL-based upload retrieval, where authenticated requests can trigger it.

#### Patches

Payload now validates the destination before forwarding authentication data and reapplies that validation when a request changes destination.

Users should upgrade Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

#### Workarounds
It is recommended to update all Payload packages to `>= 3.90.0` or `>= 4.0.0-canary.34`.

If you cannot, a valid workaround exists:
- Disable external URL-based upload retrieval where practical.
- If you cannot disable it, configure the upload header filter to remove authentication data from outbound file requests.
- Restrict access to the affected upload functionality.

## References

- WEB: <https://github.com/payloadcms/payload/security/advisories/GHSA-pj5h-5q6c-3pfx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105861>
- WEB: <https://github.com/payloadcms/payload/commit/ba5cf6ae20d27a2c15106cb37466419031f86e6d>
- PACKAGE: <https://github.com/payloadcms/payload>
- WEB: <https://github.com/payloadcms/payload/releases/tag/v3.90.0>
