---
id: "ghsa-v53p-9fqp-m79j"
title: "GHSA-v53p-9fqp-m79j: Nodemailer: Quadratic backtracking in the addressparser free-text fallback allows remote denial of service"
aliases:
  - "GHSA-v53p-9fqp-m79j"
order: 79739070
ghsa:
  id: "GHSA-v53p-9fqp-m79j"
  severity: "HIGH"
  published: "2026-09-29T23:43:36Z"
  modified: "2026-09-29T23:43:36Z"
  ecosystems:
    - "npm"
  packages:
    - "nodemailer"
  cwes:
    - "CWE-1333"
    - "CWE-407"
---

# GHSA-v53p-9fqp-m79j: Nodemailer: Quadratic backtracking in the addressparser free-text fallback allows remote denial of service

| Field | Value |
| --- | --- |
| Advisory | GHSA-v53p-9fqp-m79j |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-1333](https://cwe.mitre.org/data/definitions/1333.html), [CWE-407](https://cwe.mitre.org/data/definitions/407.html) |
| Published | 2026-09-29T23:43:36Z |
| Modified | 2026-09-29T23:43:36Z |
| Reviewed by GitHub | 2026-09-29T23:43:36Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | nodemailer | introduced 0, fixed 10.0.6 | \<= 10.0.5 |

## Details

##### Summary

When `addressparser` finds no address by its strict reading, it falls back to pulling one out of the free text with `/\s*\b[^@\s]+@[^\s]+\b\s*/`. That pattern backtracks quadratically: `[^@\s]+` is retried from every offset and rescans the run to the next `@` each time. A single header value holding a long whitespace-free run with no usable `@` blocks the Node.js event loop for tens of seconds.

It is cheaper to exploit than GHSA-prgh-xp8r-p3m5: 273KB is enough for ~43s, where the comment-joined shape needed ~1.5MB for ~10s.

##### Details

The fallback in `src/addressparser/index.ts` ran the pattern as a search. `[^@\s]+` crosses neither whitespace nor `@`, so from each start offset it scans forward to the next `@` or to the end of the run and then fails, and the engine simply advances one character and repeats. Three shapes make every offset fail:

- the run holds no `@` at all
- the only `@` has nothing after it
- the only `@` has nothing before it

A fourth reaches it with a valid address present but placed past a long run, so the long run is walked before the match is found.

##### PoC

```js
const addressparser = require('nodemailer/lib/addressparser');
const s = Date.now();
addressparser(' >' + '>[x][x]'.repeat(40000)); // 273KB
console.log(Date.now() - s, 'ms'); // ~43000 ms, blocking
```

Measured on 10.0.5:

| Value | Parse time |
| --- | --- |
| `'[x]'.repeat(40000)` (117KB) | 9.0 s |
| `'[x]'.repeat(40000) + '@'` (117KB) | 8.9 s |
| `'@' + '[x]'.repeat(40000)` (117KB) | 8.8 s |
| `' >' + '>[x][x]'.repeat(40000)` (273KB) | 42.9 s |

##### Impact

Algorithmic-complexity denial of service. Node is single threaded, so the block stalls the whole process. Reachable without authentication anywhere inbound header values are handed to this parser, mailparser being the notable case, and reachable from application input wherever a user-supplied string is used as a message address, since `mime-node` parses `to`, `from` and `cc` when composing.

##### Patch

The search is replaced by a single linear pass that finds the one offset the pattern can match at, which is then applied there with a sticky regex. Match results are unchanged, verified against the previous implementation over 3.4 million random strings comparing both the match offset and the matched text, plus 800k full-parse comparisons.

Found while validating the report in GHSA-prgh-xp8r-p3m5, not reported externally.

## References

- WEB: <https://github.com/nodemailer/nodemailer/security/advisories/GHSA-v53p-9fqp-m79j>
- WEB: <https://github.com/nodemailer/nodemailer/commit/437d7fc47403df176bc39271641541b7a9bce102>
- PACKAGE: <https://github.com/nodemailer/nodemailer>
- WEB: <https://github.com/nodemailer/nodemailer/releases/tag/v10.0.6>

## Additional data

- **aliases**: (none)
