---
id: "ghsa-v9v2-98xq-627c"
title: "GHSA-v9v2-98xq-627c: pREST _groupby function-expression SQL injection (incomplete fix of CVE-2025-58450)"
aliases:
  - "GHSA-v9v2-98xq-627c"
  - "CVE-2026-104129"
order: 79738879
ghsa:
  id: "GHSA-v9v2-98xq-627c"
  severity: "HIGH"
  published: "2026-11-20T14:41:42Z"
  modified: "2026-11-20T14:41:42Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/prest/prest"
    - "github.com/prest/prest/v2"
  cwes:
    - "CWE-89"
---

# GHSA-v9v2-98xq-627c: pREST \_groupby function-expression SQL injection (incomplete fix of CVE-2025-58450)

| Field | Value |
| --- | --- |
| Advisory | GHSA-v9v2-98xq-627c |
| Aliases | CVE-2026-104129 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-11-20T14:41:42Z |
| Modified | 2026-11-20T14:41:42Z |
| Reviewed by GitHub | 2026-11-20T14:41:42Z |
| Published by NVD | 2026-11-19T19:17:17Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/prest/prest | introduced 0, last_affected 1.5.5 |  |
| Go | github.com/prest/prest/v2 | introduced 0, fixed 2.4.0 | \<= 2.3.0 |

## Details

What the fix did and the gap
----------------------------
The v2.3.0 fix (commit e88dabb) routed the _select field through a strict new gate, sanitizeSelectField (postgres.go:947/1003/2097). The sibling _groupby path was left on the far weaker isSafeSQLExpression. adapters/postgres/postgres.go, GroupByClause (line 1946): a _groupby field that contains balanced parens takes the raw-SQL-expression branch (around lines 1999-2006), gated only by isSafeSQLExpression (line 2001, defined at 2043). That gate validates only the OUTERMOST function name against a 13-entry allowlist and uses a character allowlist that permits spaces, single quotes and parens. It blocks ;, --, /* , unbalanced parens and an outer pg_ prefix, but NOT a trailing UNION SELECT ..., a nested (SELECT ...) subquery, or an inner pg_ function. sanitizeSelectField (the CVE fix) rejects exactly those.

Input and attacker
-------------------
GET /{database}/{schema}/{table}?_select=id&_groupby=upper((SELECT+1))+UNION+SELECT+current_user. Sink trace: controllers/crud.go:131 calls GroupByClause unconditionally, concatenates it into sqlSelect (crud.go:133), executed at crud.go:176 with only the WHERE values parameterized. Reached after only a table read-permission check, passable unauthenticated in the default config (the same pipeline and attacker model as the anchor).

Verification level
------------------
EXECUTED with negative controls (agent-run go test ./adapters/postgres/, PASS): isSafeSQLExpression wrongly accepts four payloads and GroupByClause emits them raw (e.g. GROUP BY upper((SELECT 1)) UNION SELECT current_user, and GROUP BY abs((SELECT 1 FROM pg_sleep(3)))); negative controls with ; and -- are rejected; and sanitizeSelectField (the CVE fix) rejects the exact UNION payload the sibling gate accepts. I independently re-confirmed at HEAD that _groupby is gated by isSafeSQLExpression (postgres.go:2001) while _select uses sanitizeSelectField (postgres.go:947). NOT verified: end-to-end UNION exfiltration against a live Postgres (needs column/type alignment, Postgres-gated). The pg_sleep DoS primitive is unconditional and needs no alignment; char-by-char blind extraction is constrained (commas are pre-split, and =/</> are blocked).

Suggested fix
-------------
Route _groupby through the same strict gate as _select (sanitizeSelectField-style: reject nested subqueries, UNION, inner pg_ functions, and anything past a single allowlisted function call), or parameterize/whitelist the group-by columns.

Also checked and SOUND
----------------------
The other builders (WhereByRequest, OrderByRequest, JoinByRequest, CountByRequest, the jsonb/tsquery paths, ->>having, ident.IsValid) are sound; only the _groupby non-having function branch is the weak sibling.

Advisory-source note
--------------------
Five-source enumeration: CVE-2025-58450 (GHSA-p46v-f2x8-qp98, "Systemic SQL Injection", GO-2025-3941) and the newer GHSA-qvx3-q8vx-9q3c (which covers _select, fixed v2.3.0). Neither mentions _groupby / GROUP BY. The systemic advisory's own "nested queries can be performed" note supports the incomplete-fix framing. Not contested.

Dedup
-----
Dedup gate clean: no prest/prest blocking verdict in COVERED-INDEX, DISCLOSURE-INDEX or SCOUT-EXCLUDE.

Tooling
-------
AI assistance wsa used while investigating. The injection is executed-verified with negative controls (isSafeSQLExpression accepts four UNION/subquery/pg_sleep payloads that GroupByClause emits raw, while ;/-- are rejected and the _select gate rejects the same UNION payload), and I confirmed at HEAD that _groupby uses the weak isSafeSQLExpression while _select was hardened with sanitizeSelectField.

## References

- WEB: <https://github.com/prest/prest/security/advisories/GHSA-v9v2-98xq-627c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104129>
- WEB: <https://github.com/prest/prest/pull/1014>
- WEB: <https://github.com/prest/prest/commit/084348fa82701b098492fc520557ff290b7691e2>
- WEB: <https://github.com/prest/prest/commit/73e4b2aea81e2dbd33942efcb1a313fe3b151a41>
- PACKAGE: <https://github.com/prest/prest>
- WEB: <https://github.com/prest/prest/releases/tag/v2.4.0>
