---
id: "ghsa-f48p-c9v4-h7xv"
title: "GHSA-f48p-c9v4-h7xv: Echo: BodyDump captures request and response bodies without size limits in v4"
aliases:
  - "GHSA-f48p-c9v4-h7xv"
  - "CVE-2026-118260"
order: 79738976
ghsa:
  id: "GHSA-f48p-c9v4-h7xv"
  severity: "HIGH"
  published: "2026-10-23T20:48:44Z"
  modified: "2026-10-28T18:57:35Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/labstack/echo/v4"
  cwes:
    - "CWE-400"
    - "CWE-770"
---

# GHSA-f48p-c9v4-h7xv: Echo: BodyDump captures request and response bodies without size limits in v4

| Field | Value |
| --- | --- |
| Advisory | GHSA-f48p-c9v4-h7xv |
| Aliases | CVE-2026-118260 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-23T20:48:44Z |
| Modified | 2026-10-28T18:57:35Z |
| Reviewed by GitHub | 2026-10-23T20:48:44Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/labstack/echo/v4 | introduced 4.0.0, fixed 4.16.1 |  |

## Details

#### Impact

Echo v4's opt-in BodyDump middleware read complete request bodies into memory and retained complete response bodies without a capture limit. A client able to submit large requests to a route using BodyDump could cause large allocations before the application handler ran. Large responses, including responses whose size can be influenced by a client, also caused an additional unbounded capture allocation.

Repeated or concurrent requests can exhaust process memory and cause denial of service. BodyDump is not enabled by default. Deployments with effective request limits may reduce the request-side exposure; response capture requires separate consideration.

#### Affected versions and patch

Echo v4 versions through v4.16.0 are affected. Upgrade to [v4.16.1](https://github.com/labstack/echo/releases/tag/v4.16.1).

The patch adds `BodyDumpConfig.MaxRequestBytes` and `MaxResponseBytes`, each defaulting to 5 MiB when zero. A value of `-1` explicitly restores unlimited capture. The complete request remains readable by the handler and the complete response is delivered to the client; only the callback's captured data is bounded. Request close behavior and read errors are preserved.

[Fix commit](https://github.com/labstack/echo/commit/3fb0ba7e17645bb65611e2a08875d0a2f65c421f).

#### Workarounds

Disable BodyDump on exposed routes, particularly large uploads and downloads. Alternatively, enforce body-size limits before BodyDump and independently bound the responses that the application generates.

#### Credits

Reported by @q490107865. The patch also incorporates request-body preservation work from @jakezwang in [#3105](https://github.com/labstack/echo/pull/3105).

## References

- WEB: <https://github.com/labstack/echo/security/advisories/GHSA-f48p-c9v4-h7xv>
- WEB: <https://github.com/labstack/echo/pull/3105>
- WEB: <https://github.com/labstack/echo/commit/3fb0ba7e17645bb65611e2a08875d0a2f65c421f>
- PACKAGE: <https://github.com/labstack/echo>
- WEB: <https://github.com/labstack/echo/releases/tag/v4.16.1>
