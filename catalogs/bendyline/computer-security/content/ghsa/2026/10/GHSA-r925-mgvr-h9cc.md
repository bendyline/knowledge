---
id: "ghsa-r925-mgvr-h9cc"
title: "GHSA-r925-mgvr-h9cc: Symfony: ReDoS in HeaderUtils::split() Reachable Through the Cache-Control Request Header"
aliases:
  - "GHSA-r925-mgvr-h9cc"
  - "CVE-2026-108082"
order: 79738972
ghsa:
  id: "GHSA-r925-mgvr-h9cc"
  severity: "HIGH"
  published: "2026-10-27T19:01:39Z"
  modified: "2026-10-27T19:01:39Z"
  ecosystems:
    - "Packagist"
  packages:
    - "symfony/http-foundation"
    - "symfony/symfony"
  cwes:
    - "CWE-1333"
---

# GHSA-r925-mgvr-h9cc: Symfony: ReDoS in HeaderUtils:\:split() Reachable Through the Cache-Control Request Header

| Field | Value |
| --- | --- |
| Advisory | GHSA-r925-mgvr-h9cc |
| Aliases | CVE-2026-108082 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-10-27T19:01:39Z |
| Modified | 2026-10-27T19:01:39Z |
| Reviewed by GitHub | 2026-10-27T19:01:39Z |
| Published by NVD | 2026-10-15T15:17:22Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | symfony/http-foundation | introduced 6.0.1, fixed 6.4.46 |  |
| Packagist | symfony/http-foundation | introduced 7.0.0, fixed 7.4.19 |  |
| Packagist | symfony/http-foundation | introduced 8.0.0, fixed 8.1.7 |  |
| Packagist | symfony/symfony | introduced 6.0.1, fixed 6.4.46 |  |
| Packagist | symfony/symfony | introduced 7.0.0, fixed 7.4.19 |  |
| Packagist | symfony/symfony | introduced 8.0.0, fixed 8.1.7 |  |
| Packagist | symfony/http-foundation | introduced 4.1.0, fixed 5.4.54 |  |
| Packagist | symfony/symfony | introduced 4.1.0, fixed 5.4.54 |  |

## Details

##### Description

`HeaderUtils::split()` parsed header values with a pattern whose token alternative also matched whitespace, followed by a `(?<!\s)` lookbehind. A run of whitespace placed before a separator could be divided among the iterations of the enclosing repetition in exponentially many ways, and the engine tried all of them before settling. `HeaderBag` calls it for the `Cache-Control` header whenever a `Request` is built, so any application handling HTTP requests is reachable, with no authentication.

A single request carrying such a header costs close to a second of CPU (813 ms for a run of 17 spaces in an 8 KB header on PHP 8.5, doubling with each extra space). From 18 spaces on, `preg_match_all()` gives up at `pcre.backtrack_limit` and `split()` returns an empty array, so every directive of the header is silently dropped.

##### Resolution

The pattern now consumes whitespace only when more of the value follows it, so a value can no longer end on whitespace, nothing has to be given back, and every quantifier is possessive. The first release of this fix broke splitting on a whitespace separator: `HeaderUtils::split('foo bar', ' ')` returned a single value in 6.4.46 to 6.4.47, 7.4.19 to 7.4.20 and 8.1.7 to 8.1.8. Whitespace characters used as separators are now left out of the whitespace branch, which 6.4.48, 7.4.21 and 8.1.9 contain.

The patches for this issue are available [here](https://github.com/symfony/symfony/commit/343a1772ce6ac03e48b228d2d7168d19750e3f36) for branch 5.4 (and forward-ported to 6.4, 7.4, 8.1 and 8.2).

##### Credits

Symfony would like to thank [r3verii](https://github.com/r3verii) for reporting the issue and Nicolas Grekas for providing the fix.

Symfony would also like to thank [Bruno Dias](https://github.com/cx-bruno-dias) from Checkmarx for his help getting a CVE assigned.

## References

- WEB: <https://github.com/symfony/symfony/security/advisories/GHSA-r925-mgvr-h9cc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-108082>
- WEB: <https://github.com/symfony/symfony/pull/66048>
- WEB: <https://github.com/symfony/symfony/pull/66491>
- WEB: <https://github.com/symfony/symfony/commit/343a1772ce6ac03e48b228d2d7168d19750e3f36>
- WEB: <https://github.com/symfony/symfony/commit/9ffa802e5d7e9fb8ba95eeefd27e863e83b1baca>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/http-foundation/CVE-2026-108082.yaml>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/symfony/CVE-2026-108082.yaml>
- PACKAGE: <https://github.com/symfony/symfony>
- WEB: <https://github.com/symfony/symfony/releases/tag/v5.4.54>
- WEB: <https://github.com/symfony/symfony/releases/tag/v6.4.48>
- WEB: <https://github.com/symfony/symfony/releases/tag/v7.4.21>
- WEB: <https://github.com/symfony/symfony/releases/tag/v8.1.9>
- WEB: <https://symfony.com/blog/cve-2026-108082-redos-in-headerutils-split-reachable-through-the-cache-control-request-header>
- WEB: <https://symfony.com/cve-2026-108082>
