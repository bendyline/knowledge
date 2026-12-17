---
id: "ghsa-2m5v-pch6-74hx"
title: "GHSA-2m5v-pch6-74hx: undici vulnerable to TLS certificate validation bypass via dropped tls options in Agent"
aliases:
  - "GHSA-2m5v-pch6-74hx"
  - "CVE-2026-109383"
order: 79738972
ghsa:
  id: "GHSA-2m5v-pch6-74hx"
  severity: "HIGH"
  published: "2026-10-27T19:02:26Z"
  modified: "2026-10-27T19:02:26Z"
  ecosystems:
    - "npm"
  packages:
    - "undici"
  cwes:
    - "CWE-295"
---

# GHSA-2m5v-pch6-74hx: undici vulnerable to TLS certificate validation bypass via dropped tls options in Agent

| Field | Value |
| --- | --- |
| Advisory | GHSA-2m5v-pch6-74hx |
| Aliases | CVE-2026-109383 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-10-27T19:02:26Z |
| Modified | 2026-10-27T19:02:26Z |
| Reviewed by GitHub | 2026-10-27T19:02:26Z |
| Published by NVD | 2026-10-15T19:17:20Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | undici | introduced 4.0.0, fixed 6.29.1 |  |
| npm | undici | introduced 7.0.0, fixed 7.30.1 |  |
| npm | undici | introduced 8.0.0, fixed 8.12.2 |  |

## Details

##### Impact

undici's `Agent` passes its constructor options through a JSON-based deep clone (`JSON.parse(JSON.stringify(...))`) before forwarding them to each per-origin `Pool`. JSON cannot represent functions, so a caller-supplied `tls` option containing a `checkServerIdentity` callback is silently dropped before it reaches the TLS layer. As a result, a TLS peer whose certificate a custom `checkServerIdentity` was written to reject, but which passes Node's default hostname and chain checks, is silently accepted when the request is made through `Agent`. Because `Agent` is the default dispatcher behind `request`, `fetch`, and `setGlobalDispatcher`, this is the path most applications use. `EnvHttpProxyAgent` is also affected on its direct and `NO_PROXY` routes, which delegate to an internal `Agent`.

Only applications that pass a function-valued `tls` option (such as a custom `checkServerIdentity` for certificate or public-key pinning) are affected. Passing the same options through `connect` is not affected. This is the `Agent` counterpart of the `BalancedPool` certificate validation bypass fixed in CVE-2026-84961.

##### Patches

Upgrade to undici `6.29.1`, `7.30.1`, or `8.12.2`. `Agent` now preserves the `tls` option outside the JSON clone, so custom TLS verification callbacks are forwarded to each origin unchanged.

##### Workarounds

Pass the TLS options through `connect` instead of `tls`. For proxied `EnvHttpProxyAgent` destinations, use `requestTls` / `proxyTls`.

## References

- WEB: <https://github.com/nodejs/undici/security/advisories/GHSA-2m5v-pch6-74hx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-109383>
- WEB: <https://github.com/nodejs/undici/commit/04cb74b1db131ff8f5b4557dce811cbf5f4664b4>
- WEB: <https://github.com/nodejs/undici/commit/8c59f6b302898cb2e9b0f7962cd7212b6e597c9f>
- WEB: <https://github.com/nodejs/undici/commit/f75eac00ac177f7b2e6c8bfbd52d4113164286e6>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/nodejs/undici>
- WEB: <https://github.com/nodejs/undici/releases/tag/v6.29.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v7.30.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v8.12.2>
