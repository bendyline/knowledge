---
id: "ghsa-97r2-qh9m-474h"
title: "GHSA-97r2-qh9m-474h: Seroval: fromJSON deserializer trusts node-supplied array length and sequence doneAt (unauthenticated event-loop DoS)"
aliases:
  - "GHSA-97r2-qh9m-474h"
  - "CVE-2026-116581"
order: 79738971
ghsa:
  id: "GHSA-97r2-qh9m-474h"
  severity: "HIGH"
  published: "2026-10-28T21:17:27Z"
  modified: "2026-10-28T21:17:27Z"
  ecosystems:
    - "npm"
  packages:
    - "seroval"
  cwes:
    - "CWE-1284"
    - "CWE-835"
---

# GHSA-97r2-qh9m-474h: Seroval: fromJSON deserializer trusts node-supplied array length and sequence doneAt (unauthenticated event-loop DoS)

| Field | Value |
| --- | --- |
| Advisory | GHSA-97r2-qh9m-474h |
| Aliases | CVE-2026-116581 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1284](https://cwe.mitre.org/data/definitions/1284.html), [CWE-835](https://cwe.mitre.org/data/definitions/835.html) |
| Published | 2026-10-28T21:17:27Z |
| Modified | 2026-10-28T21:17:27Z |
| Reviewed by GitHub | 2026-10-28T21:17:27Z |
| Published by NVD | 2026-10-26T21:18:15Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | seroval | introduced 0, fixed 1.6.8 | \<= 1.6.7 |

## Details

##### Summary

`fromJSON` and `fromCrossJSON` used two node fields without checking them.

- An array node's element list was not checked to be an array. A small payload could set the length the decoder looped over. This part is also tracked in GHSA-wp97-x4hv-qvhp.
- A sequence node's done index was not checked. A crafted value produced an iterator that never finished.

##### Impact

A service that passes untrusted input to `fromJSON` or `fromCrossJSON` can be made unavailable by an unauthenticated request.

- The array case blocks the thread while the decoder runs.
- The sequence case makes any code that reads the resulting iterator to the end run forever.

##### Patches

Fixed in `seroval@1.6.8`.

- Element lists must be arrays.
- A sequence node's throw and done indices must be integers from -1 up to the last element index.

Invalid input throws `SerovalMalformedNodeError`.

##### Workarounds

None. Upgrade to 1.6.8.

## References

- WEB: <https://github.com/lxsmnsyc/seroval/security/advisories/GHSA-97r2-qh9m-474h>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-116581>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/cdcee3e3bc384ee844360844f8ea98fd2b275d69>
- WEB: <https://github.com/lxsmnsyc/seroval/commit/e176f9267e59ddd6c9de89cc9fe85c5b37a5b728>
- PACKAGE: <https://github.com/lxsmnsyc/seroval>
- WEB: <https://github.com/lxsmnsyc/seroval/releases/tag/seroval@1.6.8>
