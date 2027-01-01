---
id: "ghsa-fp33-4hh4-xjj5"
title: "GHSA-fp33-4hh4-xjj5: Mammoth.js: style-map tokenizer regular expression denial of service"
aliases:
  - "GHSA-fp33-4hh4-xjj5"
  - "CVE-2026-105219"
order: 79738995
ghsa:
  id: "GHSA-fp33-4hh4-xjj5"
  severity: "HIGH"
  published: "2026-10-04T18:30:21Z"
  modified: "2026-12-21T18:26:27Z"
  ecosystems:
    - "npm"
  packages:
    - "mammoth"
  cwes:
    - "CWE-1333"
---

# GHSA-fp33-4hh4-xjj5: Mammoth.js: style-map tokenizer regular expression denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-fp33-4hh4-xjj5 |
| Aliases | CVE-2026-105219 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html) |
| Published | 2026-10-04T18:30:21Z |
| Modified | 2026-12-21T18:26:27Z |
| Reviewed by GitHub | 2026-12-21T18:26:26Z |
| Published by NVD | 2026-10-04T18:16:34Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | mammoth | introduced 1.3.0, fixed 1.12.3 |  |

## Details

Mammoth.js 1.3.0 before 1.12.3 contains a regular expression denial of service vulnerability in the style map tokeniser in lib/styles/parser/tokeniser.js due to overlapping regex alternatives. Attackers can supply a crafted .docx with an unterminated quoted string of repeated backslash escapes in mammoth/style-map to block the Node.js event loop.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-105219>
- WEB: <https://github.com/mwilliamson/mammoth.js/issues/487>
- WEB: <https://github.com/mwilliamson/mammoth.js/commit/dc49225425c2c07de0a6dc3529f2386c82a032b4>
- PACKAGE: <https://github.com/mwilliamson/mammoth.js>
- WEB: <https://github.com/mwilliamson/mammoth.js/blob/1.12.2/lib/styles/parser/tokeniser.js#L6-L30>
- WEB: <https://www.vulncheck.com/advisories/mammoth-js-1.3.0-before-1.12.3-redos-via-style-map-tokeniser>
