---
id: "ghsa-9643-4qgh-g8mx"
title: "GHSA-9643-4qgh-g8mx: elysia has Inefficient Algorithmic Complexity and Interpretation Conflict"
aliases:
  - "GHSA-9643-4qgh-g8mx"
  - "CVE-2026-56669"
order: 79739076
ghsa:
  id: "GHSA-9643-4qgh-g8mx"
  severity: "HIGH"
  published: "2026-09-23T21:54:50Z"
  modified: "2026-09-23T21:54:50Z"
  ecosystems:
    - "npm"
  packages:
    - "elysia"
  cwes:
    - "CWE-407"
    - "CWE-436"
---

# GHSA-9643-4qgh-g8mx: elysia has Inefficient Algorithmic Complexity and Interpretation Conflict

| Field | Value |
| --- | --- |
| Advisory | GHSA-9643-4qgh-g8mx |
| Aliases | CVE-2026-56669 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-407](https://cwe.mitre.org/data/definitions/407.html), [CWE-436](https://cwe.mitre.org/data/definitions/436.html) |
| Published | 2026-09-23T21:54:50Z |
| Modified | 2026-09-23T21:54:50Z |
| Reviewed by GitHub | 2026-09-23T21:54:50Z |
| Published by NVD | 2026-07-08T21:16:50Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | elysia | introduced 0, fixed 1.4.29 |  |

## Details

Elysia v1.4.28 is vulnerable to denial-of-service attacks due to CPU exhaustion in the form data normalization code.

Elysia uses `getAll` to retrieve value from FormData. It is called directly relative to the total number of key-value pairs in the form data. The total amount of work the for loop has to do grows quadratically, so doubling the number of unique key-value pairs quadruples the amount of work. In the above PoC, each .getAll call scans through all of the `n` key-value pairs in the form data. Because there are `n` unique keys in the form data, there are .getAll calls, so in total the form data normalizer has to scan `n` x `n` key-value pairs.

##### Impact
Endpoints using `multipart/form-data`

##### Patches
1.4.29

##### Workarounds
no 100% confirm workaround beside updating the patch

## References

- WEB: <https://github.com/elysiajs/elysia/security/advisories/GHSA-9643-4qgh-g8mx>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-56669>
- WEB: <https://github.com/elysiajs/elysia/commit/8358ff9efbcedf9534995f5977f26b9ceab59329>
- WEB: <https://gist.github.com/jviide/ea040eabe7bac058326174e2cd42dfd9>
- PACKAGE: <https://github.com/elysiajs/elysia>
- WEB: <https://github.com/elysiajs/elysia/releases/tag/1.4.29>
