---
id: "ghsa-58mr-gqgx-xq4g"
title: "GHSA-58mr-gqgx-xq4g: fast-uri vulnerable to host confusion via an unclosed bracket in the URI authority"
aliases:
  - "GHSA-58mr-gqgx-xq4g"
  - "CVE-2026-84394"
order: 79739071
ghsa:
  id: "GHSA-58mr-gqgx-xq4g"
  severity: "HIGH"
  published: "2026-09-28T21:23:35Z"
  modified: "2026-09-28T21:23:36Z"
  ecosystems:
    - "npm"
  packages:
    - "fast-uri"
  cwes:
    - "CWE-436"
---

# GHSA-58mr-gqgx-xq4g: fast-uri vulnerable to host confusion via an unclosed bracket in the URI authority

| Field | Value |
| --- | --- |
| Advisory | GHSA-58mr-gqgx-xq4g |
| Aliases | CVE-2026-84394 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-436](https://cwe.mitre.org/data/definitions/436.html) |
| Published | 2026-09-28T21:23:35Z |
| Modified | 2026-09-28T21:23:36Z |
| Reviewed by GitHub | 2026-09-28T21:23:35Z |
| Published by NVD | 2026-09-03T05:16:38Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | fast-uri | introduced 2.4.5, fixed 2.4.6; versions 2.4.5 |  |
| npm | fast-uri | introduced 3.1.6, fixed 3.1.7; versions 3.1.6 |  |
| npm | fast-uri | introduced 4.1.3, fixed 4.1.4; versions 4.1.3 |  |

## Details

##### Impact

`fast-uri` accepts a host that contains an unbalanced or misplaced authority bracket (`[` or `]`) without reporting an error. A host that starts with `[` but does not end with `]`, such as `[@127.0.0.1`, is neither validated as an IP literal nor canonicalized as a domain name, so `parse()` returns it as the host with `error` undefined, while Node's `URL` (and `http.get`, `axios`, `got`, and other clients built on it) resolve the same string to `127.0.0.1`. An application that reads `parse().host` to make a host decision (an SSRF denylist, a redirect allowlist, or proxy routing) and then passes the original URL to an HTTP client evaluates its policy against a string that is not the host the request reaches. The same host is carried through `normalize()`, `equal()`, and `resolve()`.

##### Patches

This vulnerability has been patched in fast-uri `4.1.4`, `3.1.7`, and `2.4.6`. `parse()` now reports `URI host is malformed.` for any host that contains a bracket but is not a valid `[IPv6]` literal. All users should upgrade.

##### Workarounds

If upgrading is not immediately possible, reject any URL whose host contains a `[` or `]` that is not a well-formed IPv6 literal before making a host decision. Clients that fail closed on credential-bearing URLs, such as Node's global `fetch()`, are not affected by the reported vector.

## References

- WEB: <https://github.com/fastify/fast-uri/security/advisories/GHSA-58mr-gqgx-xq4g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-84394>
- WEB: <https://github.com/fastify/fast-uri/pull/214>
- WEB: <https://github.com/fastify/fast-uri/commit/e00815236bc94107e44ef1b2f5318a06bac225c0>
- WEB: <https://cna.openjsf.org/security-advisories.html>
- PACKAGE: <https://github.com/fastify/fast-uri>
- WEB: <https://github.com/fastify/fast-uri/releases/tag/v2.4.6>
- WEB: <https://github.com/fastify/fast-uri/releases/tag/v3.1.7>
- WEB: <https://github.com/fastify/fast-uri/releases/tag/v4.1.4>
