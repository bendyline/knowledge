---
id: "ghsa-2rq8-3rm6-2w8f"
title: "GHSA-2rq8-3rm6-2w8f: React Router: Unauthenticated denial of service via unbounded route-manifest path expansion during SSR document rendering"
aliases:
  - "GHSA-2rq8-3rm6-2w8f"
  - "CVE-2026-139995"
order: 79738798
ghsa:
  id: "GHSA-2rq8-3rm6-2w8f"
  severity: "HIGH"
  published: "2026-12-01T02:39:03Z"
  modified: "2026-12-01T02:39:03Z"
  ecosystems:
    - "npm"
  packages:
    - "react-router"
  cwes:
    - "CWE-400"
    - "CWE-407"
---

# GHSA-2rq8-3rm6-2w8f: React Router: Unauthenticated denial of service via unbounded route-manifest path expansion during SSR document rendering

| Field | Value |
| --- | --- |
| Advisory | GHSA-2rq8-3rm6-2w8f |
| Aliases | CVE-2026-139995 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-12-01T02:39:03Z |
| Modified | 2026-12-01T02:39:03Z |
| Reviewed by GitHub | 2026-12-01T02:39:03Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | react-router | introduced 7.0.0, fixed 7.18.5 |  |
| npm | react-router | introduced 8.0.0, fixed 8.5.1 |  |

## Details

React Router applications performing server-side route discovery may consume excessive server resources when processing specially crafted requests, potentially resulting in denial of service.

**Affected Modes:** Framework, RSC Data (unstable), and RSC Framework (unstable).

In Framework Mode, exposure requires server-side rendering with lazy route discovery enabled. In the RSC modes, affected processing can also occur when handling RSC data requests.

## References

- WEB: <https://github.com/remix-run/react-router/security/advisories/GHSA-2rq8-3rm6-2w8f>
- WEB: <https://github.com/remix-run/react-router/pull/15703>
- WEB: <https://github.com/remix-run/react-router/pull/15704>
- WEB: <https://github.com/remix-run/react-router/commit/393d7c13de73ad062d999b849f79cc2b3a36821c>
- WEB: <https://github.com/remix-run/react-router/commit/707925e46113299f21c82dc1ca01b9fb66d0f53f>
- PACKAGE: <https://github.com/remix-run/react-router>
- WEB: <https://github.com/remix-run/react-router/blob/main/CHANGELOG.md#v851>
- WEB: <https://github.com/remix-run/react-router/blob/v7/CHANGELOG.md#v7185>
- WEB: <https://github.com/remix-run/react-router/releases/tag/react-router@7.18.5>
- WEB: <https://github.com/remix-run/react-router/releases/tag/react-router@8.5.1>
