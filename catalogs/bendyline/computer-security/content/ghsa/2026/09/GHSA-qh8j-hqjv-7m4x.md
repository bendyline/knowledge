---
id: "ghsa-qh8j-hqjv-7m4x"
title: "GHSA-qh8j-hqjv-7m4x: Astro: Malformed port in the Host header can crash the Node adapter"
aliases:
  - "GHSA-qh8j-hqjv-7m4x"
  - "CVE-2026-102984"
order: 79739069
ghsa:
  id: "GHSA-qh8j-hqjv-7m4x"
  severity: "HIGH"
  published: "2026-09-30T23:29:40Z"
  modified: "2026-09-30T23:29:40Z"
  ecosystems:
    - "npm"
  packages:
    - "@astrojs/node"
  cwes:
    - "CWE-248"
---

# GHSA-qh8j-hqjv-7m4x: Astro: Malformed port in the Host header can crash the Node adapter

| Field | Value |
| --- | --- |
| Advisory | GHSA-qh8j-hqjv-7m4x |
| Aliases | CVE-2026-102984 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-09-30T23:29:40Z |
| Modified | 2026-09-30T23:29:40Z |
| Reviewed by GitHub | 2026-09-30T23:29:40Z |
| Published by NVD | 2026-09-30T15:22:23Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @astrojs/node | introduced 0, fixed 11.1.3 | \<= 11.1.2 |

## Details

#### Summary

In the Astro Node adapter, a request whose `Host` header contains a malformed port (for example `example.com:65536` or `example.com:8080:8080`) produced an invalid request URL. The fallback intended to recover from an unparseable URL reused the same malformed host, so it failed again and raised an uncaught `TypeError: Invalid URL` while the request was being built, before any route ran.

#### Impact

The effect depends on the adapter configuration:

- Default configuration (`standalone`): the request returns `500 Internal Server Error` and the server continues running.
- With the opt-in `staticHeaders: true` option: the throw reaches a synchronous HTTP handler that does not catch it, becoming an `uncaughtException` that terminates the process.

This is an availability-only issue. It does not expose data or allow code execution. Triggering it requires sending a hand-crafted `Host` header, and many proxies and CDNs reject malformed hosts before they reach the origin.

#### Affected versions

`@astrojs/node` <= 11.1.2.

#### Patches

Fixed in `@astrojs/node` 11.1.3. When the incoming host cannot be parsed, the request URL now degrades to a host the server controls, so the request is handled instead of throwing. Hosts carrying more than a single `hostname:port` pair are also rejected during host validation.

#### Workarounds

Upgrade to `@astrojs/node` 11.1.3 or later. Deployments that terminate malformed `Host` headers at a reverse proxy or CDN are not reachable through this path.

#### Credits

Reported by @Celggar.

## References

- WEB: <https://github.com/withastro/astro/security/advisories/GHSA-qh8j-hqjv-7m4x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102984>
- WEB: <https://github.com/withastro/astro/pull/17572>
- WEB: <https://github.com/withastro/astro/commit/2066f39c60707a100531b4ef4bb5dab8feafa7f2>
- PACKAGE: <https://github.com/withastro/astro>
- WEB: <https://github.com/withastro/astro/releases/tag/@astrojs/node@11.1.3>
