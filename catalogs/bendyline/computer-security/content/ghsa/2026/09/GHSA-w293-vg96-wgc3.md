---
id: "ghsa-w293-vg96-wgc3"
title: "GHSA-w293-vg96-wgc3: undici vulnerable to TLS certificate validation bypass via dropped connect options in BalancedPool"
aliases:
  - "GHSA-w293-vg96-wgc3"
  - "CVE-2026-84961"
order: 79739070
ghsa:
  id: "GHSA-w293-vg96-wgc3"
  severity: "HIGH"
  published: "2026-09-29T18:17:15Z"
  modified: "2026-09-29T18:17:15Z"
  ecosystems:
    - "npm"
  packages:
    - "undici"
  cwes:
    - "CWE-295"
---

# GHSA-w293-vg96-wgc3: undici vulnerable to TLS certificate validation bypass via dropped connect options in BalancedPool

| Field | Value |
| --- | --- |
| Advisory | GHSA-w293-vg96-wgc3 |
| Aliases | CVE-2026-84961 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-09-29T18:17:15Z |
| Modified | 2026-09-29T18:17:15Z |
| Reviewed by GitHub | 2026-09-29T18:17:15Z |
| Published by NVD | 2026-09-04T17:17:02Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | undici | introduced 7.24.1, fixed 7.29.1 |  |
| npm | undici | introduced 8.0.0, fixed 8.10.2 |  |

## Details

##### Impact

undici's `BalancedPool` passes its constructor options through a JSON-based deep clone (`JSON.parse(JSON.stringify(...))`) before forwarding them to each per-upstream `Pool`. JSON cannot represent functions, so a caller-supplied `connect` or `tls` option containing a `checkServerIdentity` callback (or a custom connector function) is silently dropped before it reaches the TLS layer. As a result, a TLS peer whose certificate a custom `checkServerIdentity` was written to reject, but which passes Node's default hostname and chain checks, is silently accepted when the request is made through `BalancedPool`. `Client`, `Pool`, `Agent`, and `RoundRobinPool` destructure `connect`/`tls` before the clone and are not affected. Only applications that use `BalancedPool` with a function-valued `connect`/`tls` option (such as a custom `checkServerIdentity` or connector) are affected.

##### Patches

Upgrade to `7.29.1` or `8.10.2`. `BalancedPool` now preserves the `connect` and `tls` options outside the JSON clone, so custom TLS verification callbacks are forwarded to each upstream unchanged.

##### Workarounds

Use `Client`, `Pool`, or `Agent` instead of `BalancedPool` for connections that rely on a custom `checkServerIdentity` or connector, until upgraded.

## References

- WEB: <https://github.com/nodejs/undici/security/advisories/GHSA-w293-vg96-wgc3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84961>
- WEB: <https://github.com/nodejs/undici/commit/8f5868fbdbc8f1146dfc1bcd1f2d117790141390>
- WEB: <https://github.com/nodejs/undici/commit/f690157d728508652fef14673630c71515123e96>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/nodejs/undici>
- WEB: <https://github.com/nodejs/undici/releases/tag/v7.29.1>
- WEB: <https://github.com/nodejs/undici/releases/tag/v8.10.2>
