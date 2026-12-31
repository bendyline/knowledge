---
id: "ghsa-wp8c-jm64-5g84"
title: "GHSA-wp8c-jm64-5g84: parse5: denial of service through incorrect low-surrogate pairing"
aliases:
  - "GHSA-wp8c-jm64-5g84"
  - "CVE-2026-133245"
order: 79738880
ghsa:
  id: "GHSA-wp8c-jm64-5g84"
  severity: "HIGH"
  published: "2026-11-19T18:31:57Z"
  modified: "2026-12-21T19:30:50Z"
  ecosystems:
    - "npm"
  packages:
    - "parse5"
  cwes:
    - "CWE-248"
---

# GHSA-wp8c-jm64-5g84: parse5: denial of service through incorrect low-surrogate pairing

| Field | Value |
| --- | --- |
| Advisory | GHSA-wp8c-jm64-5g84 |
| Aliases | CVE-2026-133245 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-248](https://cwe.mitre.org/data/definitions/248.html) |
| Published | 2026-11-19T18:31:57Z |
| Modified | 2026-12-21T19:30:50Z |
| Reviewed by GitHub | 2026-12-21T19:30:50Z |
| Published by NVD | 2026-11-19T16:21:28Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | parse5 | introduced 7.0.0, fixed 8.1.1 |  |

## Details

parse5 7.0.0 before 8.1.1 contains an uncaught exception vulnerability in Preprocessor#_processSurrogate that allows remote attackers to crash applications by supplying two consecutive low surrogates. Attackers can submit input such as U+DC00 U+DC00, which decodes to out-of-range code point 0x110000 and throws a RangeError from parse, parseFragment, or streaming parsers, crashing Node.js processes.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-133245>
- WEB: <https://github.com/inikulin/parse5/pull/1921>
- WEB: <https://github.com/inikulin/parse5/commit/9b57bf87db292b54337554d2fd21b2a54f0f1a36>
- PACKAGE: <https://github.com/inikulin/parse5>
- WEB: <https://github.com/inikulin/parse5/blob/v8.1.0/packages/parse5/lib/tokenizer/preprocessor.ts#L80-L93>
- WEB: <https://github.com/inikulin/parse5/releases/tag/v8.1.1>
- WEB: <https://www.vulncheck.com/advisories/parse5-7.0.0-before-8.1.1-denial-of-service-via-preprocessor-processsurrogate>
