---
id: "ghsa-h7wr-284f-5qvc"
title: "GHSA-h7wr-284f-5qvc: Echo: Decompress permits unbounded gzip expansion in v4"
aliases:
  - "GHSA-h7wr-284f-5qvc"
  - "CVE-2026-118261"
order: 79738976
ghsa:
  id: "GHSA-h7wr-284f-5qvc"
  severity: "HIGH"
  published: "2026-10-23T20:49:49Z"
  modified: "2026-10-28T18:58:50Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/labstack/echo/v4"
  cwes:
    - "CWE-400"
    - "CWE-409"
---

# GHSA-h7wr-284f-5qvc: Echo: Decompress permits unbounded gzip expansion in v4

| Field | Value |
| --- | --- |
| Advisory | GHSA-h7wr-284f-5qvc |
| Aliases | CVE-2026-118261 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-400](https://cwe.mitre.org/data/definitions/400.html), [CWE-409](https://cwe.mitre.org/data/definitions/409.html) |
| Published | 2026-10-23T20:49:49Z |
| Modified | 2026-10-28T18:58:50Z |
| Reviewed by GitHub | 2026-10-23T20:49:49Z |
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

Echo v4's opt-in Decompress middleware exposed a gzip-decoded request stream without limiting its expanded size. A small compressed request could therefore produce a very large decoded body. Handlers that read or bind that body could consume excessive memory or CPU, and repeated or concurrent requests could cause denial of service.

The middleware is not enabled by default. A limit on the compressed request size alone does not bound the decompressed size. Applications that already apply an effective body limit after decompression have reduced exposure.

#### Affected versions and patch

Echo v4 versions through v4.16.0 are affected. Upgrade to [v4.16.1](https://github.com/labstack/echo/releases/tag/v4.16.1).

The patch adds `DecompressConfig.MaxDecompressedSize`, defaulting to 100 MiB when zero. A value of `-1` explicitly disables the limit. Reading beyond the cap returns `ErrStatusRequestEntityTooLarge` (HTTP 413), including through JSON and XML binding. Bodies exactly at the configured limit remain valid. Streaming enforcement requires callers to handle body-read errors.

[Fix commit](https://github.com/labstack/echo/commit/3fb0ba7e17645bb65611e2a08875d0a2f65c421f).

#### Workarounds

Disable gzip request decompression on exposed routes, or place BodyLimit after Decompress so the application limit applies to decoded bytes. Apply suitable request deadlines and concurrency limits as well.

#### Credits

Reported by @q490107865. The exact-limit behavior incorporates @Shubham-Padkonde's work in [#3136](https://github.com/labstack/echo/pull/3136).

## References

- WEB: <https://github.com/labstack/echo/security/advisories/GHSA-h7wr-284f-5qvc>
- WEB: <https://github.com/labstack/echo/pull/3136>
- WEB: <https://github.com/labstack/echo/commit/3fb0ba7e17645bb65611e2a08875d0a2f65c421f>
- PACKAGE: <https://github.com/labstack/echo>
- WEB: <https://github.com/labstack/echo/releases/tag/v4.16.1>
