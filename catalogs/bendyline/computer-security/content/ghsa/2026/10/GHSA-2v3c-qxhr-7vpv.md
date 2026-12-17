---
id: "ghsa-2v3c-qxhr-7vpv"
title: "GHSA-2v3c-qxhr-7vpv: Symfony: Unbounded Recursion in the YAML Inline Lexer Lets a Single Document Crash the Process"
aliases:
  - "GHSA-2v3c-qxhr-7vpv"
  - "CVE-2026-109413"
order: 79738972
ghsa:
  id: "GHSA-2v3c-qxhr-7vpv"
  severity: "HIGH"
  published: "2026-10-27T19:01:50Z"
  modified: "2026-10-27T19:01:51Z"
  ecosystems:
    - "Packagist"
  packages:
    - "symfony/symfony"
    - "symfony/yaml"
  cwes:
    - "CWE-674"
---

# GHSA-2v3c-qxhr-7vpv: Symfony: Unbounded Recursion in the YAML Inline Lexer Lets a Single Document Crash the Process

| Field | Value |
| --- | --- |
| Advisory | GHSA-2v3c-qxhr-7vpv |
| Aliases | CVE-2026-109413 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-10-27T19:01:50Z |
| Modified | 2026-10-27T19:01:51Z |
| Reviewed by GitHub | 2026-10-27T19:01:50Z |
| Published by NVD | 2026-10-15T15:17:24Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Packagist | symfony/symfony | introduced 2.0.0, fixed 5.4.54 |  |
| Packagist | symfony/symfony | introduced 6.0.0, fixed 6.4.45 |  |
| Packagist | symfony/symfony | introduced 7.0.0, fixed 7.4.18 |  |
| Packagist | symfony/symfony | introduced 8.0.0, fixed 8.1.6 |  |
| Packagist | symfony/yaml | introduced 2.0.0, fixed 5.4.54 |  |
| Packagist | symfony/yaml | introduced 6.0.0, fixed 6.4.45 |  |
| Packagist | symfony/yaml | introduced 7.0.0, fixed 7.4.18 |  |
| Packagist | symfony/yaml | introduced 8.0.0, fixed 8.1.6 |  |

## Details

##### Description

`Yaml\Parser::lexInlineStructure()` recursed through `lexInlineMapping()` and `lexInlineSequence()` for every `{` and `[` of an inline collection, without entering the nesting level that the rest of the parser bounds with `maxNestingLevel`. A document made of deeply nested inline collections, such as `[[[[...]]]]`, exhausted the stack while it was being lexed: depending on the PHP version and its stack settings, the process crashed or the request ended with a fatal error.

Any code parsing untrusted YAML is affected. That includes `#[MapRequestPayload]` when the Yaml component is installed and the endpoint does not restrict `acceptFormat`: a single unauthenticated request with a YAML content type is enough.

##### Resolution

The inline lexer now enters and leaves the same nesting level as the rest of the parser, so nested inline collections are bounded by `maxNestingLevel`, and the parser raises a `ParseException` beyond it.

The patches for this issue are available [here](https://github.com/symfony/symfony/commit/2a8bf9c58d862b0c76a35ce288d1ba6a27223aad) for branch 5.4 (and forward-ported to 6.4, 7.4, 8.1 and 8.2).

##### Credits

We would like to thank Nicolas Grekas for reporting the issue and providing the fix.

##### References

- Fix: [#65688](https://github.com/symfony/symfony/pull/65688)

## References

- WEB: <https://github.com/symfony/symfony/security/advisories/GHSA-2v3c-qxhr-7vpv>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-109413>
- WEB: <https://github.com/symfony/symfony/pull/65688>
- WEB: <https://github.com/symfony/symfony/commit/116287c3b5bc057e7a0420d2e52d384e14ea9417>
- WEB: <https://github.com/symfony/symfony/commit/2a8bf9c58d862b0c76a35ce288d1ba6a27223aad>
- WEB: <https://github.com/symfony/symfony/commit/8fb436fed9658a79d220e9f2b1ba8a2095559018>
- WEB: <https://github.com/symfony/symfony/commit/ab61e6cfd35042f16840a00f485eab2481dd4c2a>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/symfony/CVE-2026-109413.yaml>
- WEB: <https://github.com/FriendsOfPHP/security-advisories/blob/master/symfony/yaml/CVE-2026-109413.yaml>
- PACKAGE: <https://github.com/symfony/symfony>
- WEB: <https://github.com/symfony/symfony/releases/tag/v5.4.54>
- WEB: <https://github.com/symfony/symfony/releases/tag/v6.4.45>
- WEB: <https://github.com/symfony/symfony/releases/tag/v7.4.18>
- WEB: <https://github.com/symfony/symfony/releases/tag/v8.1.6>
- WEB: <https://symfony.com/blog/cve-2026-109413-unbounded-recursion-in-the-yaml-inline-lexer-lets-a-single-document-crash-the-process>
- WEB: <https://symfony.com/cve-2026-109413>
