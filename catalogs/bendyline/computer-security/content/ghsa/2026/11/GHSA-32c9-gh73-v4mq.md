---
id: "ghsa-32c9-gh73-v4mq"
title: "GHSA-32c9-gh73-v4mq: Duplicate Advisory: Prototype-polluted unsubscribe causes an uncaught exception in fetch signal cleanup"
aliases:
  - "GHSA-32c9-gh73-v4mq"
order: 79738869
ghsa:
  id: "GHSA-32c9-gh73-v4mq"
  severity: "HIGH"
  published: "2026-11-30T18:32:20Z"
  modified: "2026-12-22T18:38:00Z"
  withdrawn: "2026-12-22T18:38:00Z"
  ecosystems:
    - "npm"
  packages:
    - "axios"
  cwes:
    - "CWE-1321"
---

# GHSA-32c9-gh73-v4mq: Duplicate Advisory: Prototype-polluted unsubscribe causes an uncaught exception in fetch signal cleanup

> This advisory was withdrawn on 2026-12-22T18:38:00Z. It is kept for reference and should not be treated as a current vulnerability.

| Field | Value |
| --- | --- |
| Advisory | GHSA-32c9-gh73-v4mq |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X` |
| Weaknesses | [CWE-1321](https://cwe.mitre.org/data/definitions/1321.html) |
| Published | 2026-11-30T18:32:20Z |
| Modified | 2026-12-22T18:38:00Z |
| Withdrawn | 2026-12-22T18:38:00Z |
| Reviewed by GitHub | 2026-12-22T18:38:00Z |
| Published by NVD | 2026-11-30T17:18:52Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | axios | introduced 1.7.6 | \< 1.21.0 |

## Details

#### Duplicate Advisory

This advisory has been withdrawn because it is a duplicate of GHSA-6746-99mh-37fc. This link is maintained to preserve external references.

#### Original Description
Axios 1.7.6 before 1.21.0 contains a prototype pollution gadget in the fetch adapter signal cleanup in lib/helpers/composeSignals.js that allows attackers to crash Node.js processes. Attackers who pollute Object.prototype.unsubscribe with a non-callable value trigger an uncaught TypeError during AbortSignal cleanup, terminating the process when no uncaughtException handler exists.

## References

- WEB: <https://github.com/axios/axios/security/advisories/GHSA-6746-99mh-37fc>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-139876>
- WEB: <https://github.com/axios/axios/commit/2498c233438eb72c9a9ee8540ded19c6ef4224fa>
- WEB: <https://github.com/axios/axios/blob/v1.20.0/lib/helpers/composeSignals.js#L36-L46>
- WEB: <https://github.com/axios/axios/releases/tag/v1.21.0>
- WEB: <https://www.vulncheck.com/advisories/axios-1.7.6-before-1.21.0-denial-of-service-via-prototype-polluted-unsubscribe>

## Additional data

- **aliases**: (none)
