---
id: "ghsa-wp97-x4hv-qvhp"
title: "GHSA-wp97-x4hv-qvhp: Seroval `fromJSON`/`fromCrossJSON` denial of service via unvalidated array node length"
aliases:
  - "GHSA-wp97-x4hv-qvhp"
  - "CVE-2026-116584"
order: 79738971
ghsa:
  id: "GHSA-wp97-x4hv-qvhp"
  severity: "HIGH"
  published: "2026-10-28T21:17:20Z"
  modified: "2026-10-28T21:17:21Z"
  ecosystems:
    - "npm"
  packages:
    - "seroval"
  cwes:
    - "CWE-770"
---

# GHSA-wp97-x4hv-qvhp: Seroval \`fromJSON\`/\`fromCrossJSON\` denial of service via unvalidated array node length

| Field | Value |
| --- | --- |
| Advisory | GHSA-wp97-x4hv-qvhp |
| Aliases | CVE-2026-116584 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-28T21:17:20Z |
| Modified | 2026-10-28T21:17:21Z |
| Reviewed by GitHub | 2026-10-28T21:17:20Z |
| Published by NVD | 2026-10-26T21:18:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | seroval | introduced 1.4.1, fixed 1.6.8 | \<= 1.6.7 |

## Details

##### Summary

`fromJSON` and `fromCrossJSON` did not check that an array node's element list is an array. A small crafted payload could set the length the decoder used. That length controlled how much memory was allocated and how many times the decoder looped, and it did not depend on the size of the payload.

##### Impact

A service that passes untrusted input to `fromJSON` or `fromCrossJSON` can be made unavailable by an unauthenticated request.

- A small payload can allocate enough memory to end the process.
- A small payload can block the thread for seconds, or without end.

This affects any framework that decodes request bodies with these functions before its own validation runs.

This issue is a bypass of the fix for GHSA-66fc-rw6m-c2q6 in 1.4.1.

##### Patches

Fixed in `seroval@1.6.8`. The deserializer now rejects any node whose element list is not an array, and throws `SerovalMalformedNodeError`.

##### Workarounds

None. Upgrade to 1.6.8.

## References

- WEB: <https://github.com/lxsmnsyc/seroval/security/advisories/GHSA-wp97-x4hv-qvhp>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116584>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/cdcee3e3bc384ee844360844f8ea98fd2b275d69>
- PACKAGE: <https://github.com/lxsmnsyc/seroval>
- WEB: <https://github.com/lxsmnsyc/seroval/releases/tag/seroval@1.6.8>
