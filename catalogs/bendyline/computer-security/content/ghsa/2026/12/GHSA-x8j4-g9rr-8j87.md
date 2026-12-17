---
id: "ghsa-x8j4-g9rr-8j87"
title: "GHSA-x8j4-g9rr-8j87: React Router: Polynomial-time ReDoS in matchPath and matchRoutes trailing-slash handling"
aliases:
  - "GHSA-x8j4-g9rr-8j87"
  - "CVE-2026-139998"
order: 79738798
ghsa:
  id: "GHSA-x8j4-g9rr-8j87"
  severity: "HIGH"
  published: "2026-12-01T18:28:24Z"
  modified: "2026-12-01T18:28:24Z"
  ecosystems:
    - "npm"
  packages:
    - "react-router"
  cwes:
    - "CWE-1333"
    - "CWE-400"
---

# GHSA-x8j4-g9rr-8j87: React Router: Polynomial-time ReDoS in matchPath and matchRoutes trailing-slash handling

| Field | Value |
| --- | --- |
| Advisory | GHSA-x8j4-g9rr-8j87 |
| Aliases | CVE-2026-139998 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html), [CWE-400](https://cwe.mitre.org/data/definitions/400.html) |
| Published | 2026-12-01T18:28:24Z |
| Modified | 2026-12-01T18:28:24Z |
| Reviewed by GitHub | 2026-12-01T18:28:24Z |
| Published by NVD | 2026-11-30T22:17:29Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | react-router | introduced 6.0.0, fixed 7.18.3 |  |
| npm | react-router | introduced 8.0.0, fixed 8.3.1 |  |

## Details

A vulnerability in React Router’s route matching may cause excessive CPU consumption when processing specially crafted paths, potentially resulting in denial of service.

**Affected Modes:** Declarative, Data, Framework, RSC Data (unstable), and RSC Framework (unstable).

Impact may occur in the browser or on the server, depending on where route matching runs.

## References

- WEB: <https://github.com/remix-run/react-router/security/advisories/GHSA-x8j4-g9rr-8j87>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-139998>
- WEB: <https://github.com/remix-run/react-router/pull/15417>
- WEB: <https://github.com/remix-run/react-router/pull/15423>
- WEB: <https://github.com/remix-run/react-router/commit/308d206e9afe75f8ac20f1028fe93491302bbf8c>
- WEB: <https://github.com/remix-run/react-router/commit/6cc6f7a657e5808a510627ac6d9c0456ddeda9f0>
- PACKAGE: <https://github.com/remix-run/react-router>
- WEB: <https://github.com/remix-run/react-router/blob/main/CHANGELOG.md#v831>
- WEB: <https://github.com/remix-run/react-router/blob/v7/CHANGELOG.md#v7183>
- WEB: <https://github.com/remix-run/react-router/releases/tag/react-router@7.18.3>
- WEB: <https://github.com/remix-run/react-router/releases/tag/react-router@8.3.1>
