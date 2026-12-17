---
id: "ghsa-mchm-gjx6-7h55"
title: "GHSA-mchm-gjx6-7h55: Sentry-Javascript: Middleware Bypass when using Tunnel route"
aliases:
  - "GHSA-mchm-gjx6-7h55"
  - "CVE-2026-114139"
order: 79738977
ghsa:
  id: "GHSA-mchm-gjx6-7h55"
  severity: "CRITICAL"
  published: "2026-10-22T15:55:07Z"
  modified: "2026-10-22T15:55:07Z"
  ecosystems:
    - "npm"
  packages:
    - "@sentry/nextjs"
  cwes:
    - "CWE-693"
---

# GHSA-mchm-gjx6-7h55: Sentry-Javascript: Middleware Bypass when using Tunnel route

| Field | Value |
| --- | --- |
| Advisory | GHSA-mchm-gjx6-7h55 |
| Aliases | CVE-2026-114139 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-693](https://cwe.mitre.org/data/definitions/693.html) |
| Published | 2026-10-22T15:55:07Z |
| Modified | 2026-10-22T15:55:07Z |
| Reviewed by GitHub | 2026-10-22T15:55:07Z |
| Published by NVD | 2026-10-21T21:17:56Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @sentry/nextjs | introduced 9.36.0, fixed 9.47.2 |  |
| npm | @sentry/nextjs | introduced 10.0.0-alpha.0, fixed 10.75.2 |  |
| npm | @sentry/nextjs | introduced 11.0.0-alpha.0, fixed 11.0.0-rc.1 |  |

## Details

##### Impact

The `tunnelRoute` option makes the SDK send browser events to a path on your own Next.js server (for example `/monitoring`), where a rewrite forwards them to Sentry to prevent ad blockers from blocking them. To keep those envelope requests from being rejected by your middleware, the SDK skips middleware for them.

The middleware skip was wider than the rewrite. The rewrite only serves requests to the tunnel path itself with the `o` and `p` parameters set. The skip applied to anything under the tunnel path. Requests in that gap go to your application instead of Sentry, and your middleware never runs on them.

Skipping middleware does not grant the request any privileges. Routes that check the session server-side are still protected.

You are affected only if **all** of the following are true:

1. `tunnelRoute` is set (a string path or `true`),
2. your app is built with **webpack** (Turbopack builds are not affected),
3. some route of your application resolves under the tunnel path. That could be a direct collision (`/monitoring/foo` with `tunnelRoute: '/monitoring'`) or a dynamic segment at the route root (`app/[locale]/…`), which matches any first path segment, and
4. your middleware is the only place that enforces authorization for those routes.

Sentry's own services, and the data in your Sentry organization, are not affected.

##### Patches

Fixed in [9.47.2](https://github.com/getsentry/sentry-javascript/releases/tag/9.47.2), [10.75.2](https://github.com/getsentry/sentry-javascript/releases/tag/10.75.2) and [11.0.0-rc.1](https://github.com/getsentry/sentry-javascript/releases/tag/11.0.0-rc.1). The skip now matches only the requests the tunnel rewrite actually serves. No configuration change is needed.

##### Workarounds

- Set `tunnelRoute` to a path no route of yours can resolve under, or remove the option.
- Build with Turbopack (default for `next build` from Next.js 16).
- Enforce authorization in the route, layout or data-access path as well as in middleware.

## References

- WEB: <https://github.com/getsentry/sentry-javascript/security/advisories/GHSA-mchm-gjx6-7h55>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-114139>
- WEB: <https://github.com/getsentry/sentry-javascript/pull/24499>
- WEB: <https://github.com/getsentry/sentry-javascript/pull/24565>
- WEB: <https://github.com/getsentry/sentry-javascript/pull/24760>
- WEB: <https://github.com/getsentry/sentry-javascript/commit/878b685c85dc12045e47e1932c96f5381d7ac532>
- WEB: <https://github.com/getsentry/sentry-javascript/commit/c122aac4f29541eb6da494296822c91eab3cf5ae>
- WEB: <https://github.com/getsentry/sentry-javascript/commit/d525a2f6015b47384bc139c30d58e0d5435d52e5>
- PACKAGE: <https://github.com/getsentry/sentry-javascript>
- WEB: <https://github.com/getsentry/sentry-javascript/releases/tag/10.75.2>
- WEB: <https://github.com/getsentry/sentry-javascript/releases/tag/11.0.0-rc.1>
- WEB: <https://github.com/getsentry/sentry-javascript/releases/tag/9.47.2>
