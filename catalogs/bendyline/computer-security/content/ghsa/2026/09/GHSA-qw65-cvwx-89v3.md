---
id: "ghsa-qw65-cvwx-89v3"
title: "GHSA-qw65-cvwx-89v3: fast-uri vulnerable to authority injection via an unvalidated port in serialize"
aliases:
  - "GHSA-qw65-cvwx-89v3"
  - "CVE-2026-84292"
order: 79739071
ghsa:
  id: "GHSA-qw65-cvwx-89v3"
  severity: "HIGH"
  published: "2026-09-28T21:24:39Z"
  modified: "2026-09-28T21:24:39Z"
  ecosystems:
    - "npm"
  packages:
    - "fast-uri"
  cwes:
    - "CWE-116"
---

# GHSA-qw65-cvwx-89v3: fast-uri vulnerable to authority injection via an unvalidated port in serialize

| Field | Value |
| --- | --- |
| Advisory | GHSA-qw65-cvwx-89v3 |
| Aliases | CVE-2026-84292 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-116](https://cwe.mitre.org/data/definitions/116.html) |
| Published | 2026-09-28T21:24:39Z |
| Modified | 2026-09-28T21:24:39Z |
| Reviewed by GitHub | 2026-09-28T21:24:39Z |
| Published by NVD | 2026-09-02T20:17:39Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | fast-uri | introduced 0, fixed 2.4.6 |  |
| npm | fast-uri | introduced 3.0.0, fixed 3.1.7 |  |
| npm | fast-uri | introduced 4.0.0, fixed 4.1.4 |  |

## Details

##### Impact

`fast-uri` serializes the `port` component of a URI without validating it. When recomposing the authority, `fast-uri` escapes the userinfo and host components but concatenates the port verbatim, so a `port` value that is not a sequence of digits can inject authority delimiters. For example, serializing a component whose `port` is `@127.0.0.1:8124` produces `http://trusted.example:@127.0.0.1:8124/app`, demoting the intended host to userinfo and pointing the authority at an attacker-controlled host. Both `fast-uri` and Node's `URL` read the result back as the attacker's host with no error, so re-validating the built URI does not catch it.

This affects applications that build URIs from parts and assign untrusted data to the `port` component (for example a fixed host from configuration and a port taken from user input or a service record). The same path is reachable through `serialize()`, `normalize()`, and `equal()` in their object forms. A `port` obtained from `parse()` is always digits and is not affected.

##### Patches

This vulnerability has been patched in fast-uri `4.1.4`, `3.1.7`, and `2.4.6`. `recomposeAuthority` now rejects any port that is not `*DIGIT` per RFC 3986. All users should upgrade.

##### Workarounds

If upgrading is not immediately possible, validate the `port` value against the RFC 3986 grammar (digits only) before passing a component to `serialize()`, `normalize()`, or `equal()`, and reject anything else, for example `if (!/^\d*$/.test(String(port))) throw new Error('invalid port')`.

## References

- WEB: <https://github.com/fastify/fast-uri/security/advisories/GHSA-qw65-cvwx-89v3>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84292>
- WEB: <https://github.com/fastify/fast-uri/commit/820e8478dd7da3d09f187bfaf35d50b71f67b8b4>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/fast-uri>
- WEB: <https://github.com/fastify/fast-uri/releases/tag/v2.4.6>
- WEB: <https://github.com/fastify/fast-uri/releases/tag/v3.1.7>
- WEB: <https://github.com/fastify/fast-uri/releases/tag/v4.1.4>
