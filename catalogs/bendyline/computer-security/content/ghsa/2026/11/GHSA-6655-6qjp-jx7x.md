---
id: "ghsa-6655-6qjp-jx7x"
title: "GHSA-6655-6qjp-jx7x: Soup Sieve: Exponential ReDoS in selector compilation via \\9-run in CSS_ESCAPES/IDENTIFIER"
aliases:
  - "GHSA-6655-6qjp-jx7x"
  - "CVE-2026-126191"
order: 79738886
ghsa:
  id: "GHSA-6655-6qjp-jx7x"
  severity: "HIGH"
  published: "2026-11-13T16:39:43Z"
  modified: "2026-11-13T16:39:43Z"
  ecosystems:
    - "PyPI"
  packages:
    - "soupsieve"
  cwes:
    - "CWE-1333"
---

# GHSA-6655-6qjp-jx7x: Soup Sieve: Exponential ReDoS in selector compilation via \\9-run in CSS_ESCAPES/IDENTIFIER

| Field | Value |
| --- | --- |
| Advisory | GHSA-6655-6qjp-jx7x |
| Aliases | CVE-2026-126191 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-11-13T16:39:43Z |
| Modified | 2026-11-13T16:39:43Z |
| Reviewed by GitHub | 2026-11-13T16:39:43Z |
| Published by NVD | 2026-11-12T17:17:32Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| PyPI | soupsieve | introduced 0, fixed 3.0.2 | \<= 2.10 |

## Details

##### Summary
The IDENTIFIER/CSS_ESCAPES regex (css_parser.py:119-124) exhibits exponential backtracking on a run of ambiguous digit-escapes (`\9`) in an attribute-name or tag position of an otherwise well-formed selector. It fires at compile time (before the SELECTOR_LIMIT guard) via the public `soupsieve.compile()` and BeautifulSoup `.select()`.

##### PoC (verified on soupsieve 2.9.2)

    import soupsieve as sv
    sv.compile('[a' + '\\9'*26 + '=x]')   # ~57 bytes -> ~10s; ~16x time per +4 chars

##### Novelty
Distinct from the patched GHSA-836r-... (VALUE regex) and GHSA-2wc2-... (comma-list) advisories, which are fixed in 2.9.2; this is a different regex/vector.

##### Reachability
CSS selectors are usually developer-controlled, so exposure requires an application that compiles UNTRUSTED selector strings (web-scraping-as-a-service, no-code/query builders, user-defined extraction rules). Where selectors are user-supplied, a ~60-byte string hangs the worker.

##### Note
This issue was fixed in version 3.0.0, which has been yanked from the PyPI registry. Use versions 3.0.2 and above to upgrade.

## References

- WEB: <https://github.com/facelessuser/soupsieve/security/advisories/GHSA-6655-6qjp-jx7x>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-126191>
- WEB: <https://github.com/facelessuser/soupsieve/pull/300>
- WEB: <https://github.com/facelessuser/soupsieve/commit/dbfa2854ff31a863326bd6660d4e55c6f068db9e>
- PACKAGE: <https://github.com/facelessuser/soupsieve>
- WEB: <https://github.com/facelessuser/soupsieve/releases/tag/3.0>
