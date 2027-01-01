---
id: "ghsa-rwwr-mcmf-whxp"
title: "GHSA-rwwr-mcmf-whxp: plist has uncontrolled recursion in its binary property-list parser"
aliases:
  - "GHSA-rwwr-mcmf-whxp"
  - "CVE-2026-124078"
order: 79738893
ghsa:
  id: "GHSA-rwwr-mcmf-whxp"
  severity: "HIGH"
  published: "2026-11-06T21:31:32Z"
  modified: "2026-12-23T15:33:45Z"
  ecosystems:
    - "npm"
  packages:
    - "plist"
  cwes:
    - "CWE-674"
---

# GHSA-rwwr-mcmf-whxp: plist has uncontrolled recursion in its binary property-list parser

| Field | Value |
| --- | --- |
| Advisory | GHSA-rwwr-mcmf-whxp |
| Aliases | CVE-2026-124078 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-674](https://cwe.mitre.org/data/definitions/674.html) |
| Published | 2026-11-06T21:31:32Z |
| Modified | 2026-12-23T15:33:45Z |
| Reviewed by GitHub | 2026-12-21T19:17:51Z |
| Published by NVD | 2026-11-06T21:17:08Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | plist | introduced 5.0.0, fixed 5.0.1 |  |

## Details

plist.js (npm package 'plist') before 5.0.1 contains an uncontrolled resource consumption vulnerability in the binary property-list parser (parseBinary) that allows unauthenticated attackers to crash a Node.js process by exploiting unmemoized recursive resolution of shared object references for arrays and dictionaries. Attackers can craft a small binary plist (under 200 bytes) containing chained self-referencing object indices to trigger exponential (2^N) resolution calls and memory growth, causing an unrecoverable out-of-memory crash and denial of service.

## References

- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-124078>
- WEB: <https://github.com/TooTallNate/plist.js/commit/ac871e67aa0b0440da50bf40d58c6deddce9d8c1>
- PACKAGE: <https://github.com/TooTallNate/plist.js>
- WEB: <https://github.com/TooTallNate/plist.js/releases/tag/plist%405.0.1>
- WEB: <https://www.vulncheck.com/advisories/plist-js-before-uncontrolled-resource-consumption-via-binary-parser>
