---
id: "ghsa-ch52-4w7c-c8xp"
title: "GHSA-ch52-4w7c-c8xp: Withdrawn Advisory: http-cache-semantics max-stale handling can disclose cross-user cached responses"
aliases:
  - "GHSA-ch52-4w7c-c8xp"
  - "CVE-2026-93748"
order: 79739081
ghsa:
  id: "GHSA-ch52-4w7c-c8xp"
  severity: "HIGH"
  published: "2026-09-18T18:31:44Z"
  modified: "2026-10-28T21:13:39Z"
  withdrawn: "2026-10-28T21:13:39Z"
  ecosystems:
    - "npm"
  packages:
    - "http-cache-semantics"
  cwes:
    - "CWE-524"
---

# GHSA-ch52-4w7c-c8xp: Withdrawn Advisory: http-cache-semantics max-stale handling can disclose cross-user cached responses

> This advisory was withdrawn on 2026-10-28T21:13:39Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-ch52-4w7c-c8xp |
| Aliases | CVE-2026-93748 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-524](https://cwe.mitre.org/data/definitions/524.html) |
| Published | 2026-09-18T18:31:44Z |
| Modified | 2026-10-28T21:13:39Z |
| Withdrawn | 2026-10-28T21:13:39Z |
| Reviewed by GitHub | 2026-10-02T22:36:42Z |
| Published by NVD | 2026-09-18T18:18:33Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | http-cache-semantics | introduced 0, last_affected 4.2.0 |  |

## Details

##### Withdrawn Advisory
This advisory has been withdrawn because it's not a valid vulnerability. This link is maintained to preserve external references.

##### Original Description
http-cache-semantics through 4.2.0 fails to properly validate security-zeroed cache entries when processing client max-stale directives, allowing unauthenticated attackers to retrieve cached responses belonging to other users. Attackers can request the same URL with a large max-stale value to obtain another user's Set-Cookie session credentials from shared-cache entries that were deliberately zeroed for security reasons.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-93748>
- WEB: <https://github.com/kornelski/http-cache-semantics/issues/56>
- WEB: <https://github.com/kornelski/http-cache-semantics/issues/56#issuecomment-5975759591>
- PACKAGE: <https://github.com/kornelski/http-cache-semantics>
- WEB: <https://github.com/kornelski/http-cache-semantics/blob/f01112e954b83cfa8765b633ba880e5e980aa54c/index.js#L425-L441>
- WEB: <https://github.com/kornelski/http-cache-semantics/blob/f01112e954b83cfa8765b633ba880e5e980aa54c/index.js#L603-L623>
- WEB: <https://www.vulncheck.com/advisories/http-cache-semantics-through-4.2.0-cross-user-cache-disclosure-via-max-stale>
