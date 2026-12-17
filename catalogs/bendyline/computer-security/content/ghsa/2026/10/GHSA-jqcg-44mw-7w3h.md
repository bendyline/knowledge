---
id: "ghsa-jqcg-44mw-7w3h"
title: "GHSA-jqcg-44mw-7w3h: proxy-addr vulnerable to IP spoofing via IPv4-mapped IPv6 trust subnet"
aliases:
  - "GHSA-jqcg-44mw-7w3h"
  - "CVE-2026-90711"
order: 79738994
ghsa:
  id: "GHSA-jqcg-44mw-7w3h"
  severity: "CRITICAL"
  published: "2026-10-05T23:30:26Z"
  modified: "2026-10-05T23:30:27Z"
  ecosystems:
    - "npm"
  packages:
    - "proxy-addr"
  cwes:
    - "CWE-290"
    - "CWE-348"
    - "CWE-697"
---

# GHSA-jqcg-44mw-7w3h: proxy-addr vulnerable to IP spoofing via IPv4-mapped IPv6 trust subnet

| Field | Value |
| --- | --- |
| Advisory | GHSA-jqcg-44mw-7w3h |
| Aliases | CVE-2026-90711 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-290](https://cwe.mitre.org/data/definitions/290.html), [CWE-348](https://cwe.mitre.org/data/definitions/348.html), [CWE-697](https://cwe.mitre.org/data/definitions/697.html) |
| Published | 2026-10-05T23:30:26Z |
| Modified | 2026-10-05T23:30:27Z |
| Reviewed by GitHub | 2026-10-05T23:30:26Z |
| Published by NVD | 2026-09-15T07:16:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | proxy-addr | introduced 1.1.0, fixed 2.0.8 |  |

## Details

##### Impact

`proxy-addr` determines which network hops are trusted proxies so that `X-Forwarded-For` can be believed. When an application configures a trust subnet as an IPv4-mapped IPv6 address with a short prefix, such as `::ffff:10.0.0.0/8` (the correct spelling is `::ffff:10.0.0.0/104`), the subnet compiles with all-zero leading bits and matches every IPv4 address instead of the block it names. The same happens for any IPv6 trust subnet with zero leading bits, such as `::/1`.

Every unauthenticated client is then trusted as a proxy at hop 0, so `proxyaddr(req, trust)`, and therefore `req.ip` and `req.ips` in Express, returns whatever the client sends in `X-Forwarded-For`. This defeats IP-based access control, rate limiting, geolocation, and audit logging. The misconfiguration compiles without any error, and the same block written correctly behaves correctly, so the difference is not visible from the configuration.

##### Patches

Upgrade to `proxy-addr` 2.0.8. An IPv4 address now matches an IPv6 trust subnet only when that subnet is a genuine IPv4-mapped subnet whose prefix covers the mapped marker.

##### Workarounds

Write IPv4 trust subnets in plain IPv4 notation (for example `10.0.0.0/8`). If IPv4-mapped IPv6 notation is required, use the full form so the prefix covers the mapped marker (for example `::ffff:10.0.0.0/104` for the `10.0.0.0/8` block).

## References

- WEB: <https://github.com/jshttp/proxy-addr/security/advisories/GHSA-jqcg-44mw-7w3h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-90711>
- WEB: <https://github.com/jshttp/proxy-addr/commit/780911d84d18e2c5fa008ed0c0d387631ec11965>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/jshttp/proxy-addr>
- WEB: <https://github.com/jshttp/proxy-addr/releases/tag/v2.0.8>
