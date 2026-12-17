---
id: "ghsa-9v7f-9g4p-ffgj"
title: "GHSA-9v7f-9g4p-ffgj: PyJWT: PyJWKClient follows redirects when fetching JWKS"
aliases:
  - "GHSA-9v7f-9g4p-ffgj"
  - "CVE-2026-102267"
order: 79739070
ghsa:
  id: "GHSA-9v7f-9g4p-ffgj"
  severity: "HIGH"
  published: "2026-09-29T23:15:00Z"
  modified: "2026-09-29T23:15:00Z"
  ecosystems:
    - "PyPI"
  packages:
    - "PyJWT"
  cwes:
    - "CWE-200"
    - "CWE-345"
    - "CWE-918"
---

# GHSA-9v7f-9g4p-ffgj: PyJWT: PyJWKClient follows redirects when fetching JWKS

| Field | Value |
| --- | --- |
| Advisory | GHSA-9v7f-9g4p-ffgj |
| Aliases | CVE-2026-102267 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-200](https://cwe.mitre.org/data/definitions/200.html), [CWE-345](https://cwe.mitre.org/data/definitions/345.html), [CWE-918](https://cwe.mitre.org/data/definitions/918.html) |
| Published | 2026-09-29T23:15:00Z |
| Modified | 2026-09-29T23:15:00Z |
| Reviewed by GitHub | 2026-09-29T23:15:00Z |
| Published by NVD | 2026-09-28T21:17:14Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | PyJWT | introduced 0, fixed 2.14.0 | \<= 2.13.0 |

## Details

##### Summary

PyJWT 2.13.0 `PyJWKClient` followed HTTP redirects while fetching a JWKS,
without validating the redirect destination. A configured trusted endpoint
could therefore redirect the client to a different host.

##### Impact

When an application uses `PyJWKClient` with caller-supplied request headers and
an attacker can influence the configured endpoint's response, the redirected
request could expose those headers and the redirected response could be used as
authoritative key material. This could cause JWKS trust poisoning and, in
affected mixed-configuration applications, forged JWT acceptance. The issue
requires an attacker-influenced redirect from the configured JWKS endpoint; it
is not triggered by a token `kid` alone.

##### Affected versions

PyJWT `<= 2.13.0`.

##### Fix

The issue is fixed on `master` in commit
[`0a795b8e1f6ef08f634aa7086fc41cc6d5ce3e56`](https://github.com/jpadilla/pyjwt/commit/0a795b8e1f6ef08f634aa7086fc41cc6d5ce3e56).
`PyJWKClient` now disables automatic redirects for JWKS fetches. Regression
tests verify that a redirect is rejected without contacting its destination,
while normal fetches, headers, caching, errors, timeouts, and SSL context remain
covered.

The fix is present in the unreleased development branch. The patched version
will be recorded after a released PyJWT 2.x version containing the fix is
confirmed.

##### Credit

Credit: the original reporter of GHSA-9v7f-9g4p-ffgj. Additional redirect
header-leak and cache-poisoning evidence from the newer duplicate report
GHSA-43g3-98cx-x446 is preserved in the duplicate record and informed this
canonical advisory update.

#### Maintainer update — 2026-09-11

The verified fix for this advisory is included in PyJWT 2.14.0, released on 2026-09-11 and available on PyPI. PyJWT 2.14.0 is the first release containing the fix. This advisory is now published with 2.14.0 recorded as the patched version.

## References

- WEB: <https://github.com/jpadilla/pyjwt/security/advisories/GHSA-9v7f-9g4p-ffgj>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-102267>
- WEB: <https://github.com/jpadilla/pyjwt/commit/0a795b8e1f6ef08f634aa7086fc41cc6d5ce3e56>
- PACKAGE: <https://github.com/jpadilla/pyjwt>
- WEB: <https://github.com/jpadilla/pyjwt/releases/tag/2.14.0>
