---
id: "ghsa-mrwp-f3q8-3g9p"
title: "GHSA-mrwp-f3q8-3g9p: follow-redirects: Cross-realm sensitiveHeaders arrays are discarded and custom credentials can follow redirects"
aliases:
  - "GHSA-mrwp-f3q8-3g9p"
  - "CVE-2026-116689"
order: 79738969
ghsa:
  id: "GHSA-mrwp-f3q8-3g9p"
  severity: "HIGH"
  published: "2026-10-30T22:59:33Z"
  modified: "2026-10-30T22:59:33Z"
  ecosystems:
    - "npm"
  packages:
    - "follow-redirects"
  cwes:
    - "CWE-201"
---

# GHSA-mrwp-f3q8-3g9p: follow-redirects: Cross-realm sensitiveHeaders arrays are discarded and custom credentials can follow redirects

| Field | Value |
| --- | --- |
| Advisory | GHSA-mrwp-f3q8-3g9p |
| Aliases | CVE-2026-116689 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-201](https://cwe.mitre.org/data/definitions/201.html) |
| Published | 2026-10-30T22:59:33Z |
| Modified | 2026-10-30T22:59:33Z |
| Reviewed by GitHub | 2026-10-30T22:59:33Z |
| Published by NVD | 2026-10-27T20:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | follow-redirects | introduced 1.16.0, fixed 1.16.2 | \<= 1.16.1 |

## Details

##### Summary

follow-redirects 1.16.0 and 1.16.1 validate the documented sensitiveHeaders option with instanceof Array. An array created in another JavaScript realm is silently replaced with an empty list, so a caller-declared custom credential header can be forwarded to an attacker-controlled cross-origin redirect destination.

##### Details

Affected versions

The sensitiveHeaders option was introduced in 1.16.0. Published 1.16.0 and 1.16.1 both reproduced, giving a tested affected range of 1.16.0 through 1.16.1. The source checkout was pinned at revision 46301256333c90b7faac7aa126effe72ec16d16e; the exact npm 1.16.1 artifact reproduced independently.

Root cause

index.js resets options.sensitiveHeaders when its local isArray() helper returns false. That helper uses value instanceof Array, which depends on realm identity. The same file already uses Array.isArray(options.headers), which correctly recognizes arrays across realms.

Suggested remediation

Use Array.isArray(value) for sensitiveHeaders, then validate and normalize each member as a header-name string. Add same-realm and node\:vm cross-realm tests for cross-origin redirects, including the array-form headers representation. Verify that custom sensitive names are removed while unrelated headers remain unchanged.

Duplicate review

The public advisory history contains other sensitive-header findings, including array-form headers and regular-expression handling, but focused repository searches found no report describing cross-realm validation as of 2026-10-25. A private or differently worded report may already exist.

##### Proof of concept

Start two loopback HTTP servers. The first returns a 302 redirect to the second. Send X-API-Key and list that name in sensitiveHeaders, then compare a normal array with a genuine cross-realm array created by:

```js
const vm = require('node:vm');
const sensitiveHeaders = vm.runInNewContext(`['X-API-Key']`);
```

Observed against both source and the exact npm 1.16.1 package:

- Same-realm ['X-API-Key']: the redirect target did not receive the key.
- Cross-realm ['X-API-Key']: Array.isArray(value) was true, value instanceof Array was false, and the redirect target received X-API-Key.
- An unrelated X-Harmless header remained present in both cases.

The complete 3.5 KB loopback-only harness and raw JSON output are available privately.

##### Impact

custom credential disclosure. Exploitation requires a direct caller or wrapper that preserves a cross-realm sensitiveHeaders array, a custom credential listed in that option, and an attacker-controlled or compromised endpoint that returns a cross-origin redirect. The directly demonstrated result is disclosure of the custom header value, potentially exposing an API key or service token until revocation.

Built-in Authorization, Proxy-Authorization, and Cookie protections remained effective. Exact Axios 1.20.0 with follow-redirects 1.16.1 did not reproduce because Axios normalized the array; this report does not claim that Axios is affected. No third-party service was tested.

## References

- WEB: <https://github.com/follow-redirects/follow-redirects/security/advisories/GHSA-mrwp-f3q8-3g9p>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116689>
- WEB: <https://github.com/follow-redirects/follow-redirects/commit/b0a7751e9cd64cd8eeb6ec67d2f206a9cc88d3f8>
- PACKAGE: <https://github.com/follow-redirects/follow-redirects>
- WEB: <https://github.com/follow-redirects/follow-redirects/releases/tag/v1.16.2>
