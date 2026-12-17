---
id: "ghsa-f46q-3v67-fmm4"
title: "GHSA-f46q-3v67-fmm4: Homer: Authenticated SQL Injection via Unvalidated rawquery Field in /api/v4/statistics/query"
aliases:
  - "GHSA-f46q-3v67-fmm4"
  - "CVE-2026-62251"
order: 79738992
ghsa:
  id: "GHSA-f46q-3v67-fmm4"
  severity: "HIGH"
  published: "2026-10-07T16:13:08Z"
  modified: "2026-10-07T16:13:08Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/sipcapture/homer-app"
  cwes:
    - "CWE-89"
---

# GHSA-f46q-3v67-fmm4: Homer: Authenticated SQL Injection via Unvalidated rawquery Field in /api/v4/statistics/query

| Field | Value |
| --- | --- |
| Advisory | GHSA-f46q-3v67-fmm4 |
| Aliases | CVE-2026-62251 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-10-07T16:13:08Z |
| Modified | 2026-10-07T16:13:08Z |
| Reviewed by GitHub | 2026-10-07T16:13:08Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/sipcapture/homer-app | introduced 0, fixed 0.0.0-20260625085520-a7d027dc684b |  |

## Details

##### Summary
The `V4StatisticsQuery` handler passes the user-supplied `rawquery` field directly to DuckDB without calling the `sqlvalidator.ValidateRawSQL` function used throughout the rest of the codebase. Any authenticated user can execute arbitrary SQL statements against all data accessible through the FlightSQL service.

##### Details
**`coordinator/handlers/statistics_v4.go` lines 74-107** — `V4StatisticsQuery`:
```go
query := &model.V4StatisticsQuery{}
if err = c.Bind(query); err != nil { ... }
// No ValidateRawSQL call here — contrast with other handlers:
results, err := h.flightService.Query(c.Request().Context(), query.RawQuery)
```

**Contrast with `coordinator/handlers/search.go` line 194** — secure pattern not followed:
```go
if err := sqlvalidator.ValidateRawSQL(rawQuery); err != nil {
    return c.JSON(http.StatusBadRequest, ...)
}
```

`query.RawQuery` is whatever the caller submitted; it is passed verbatim to the FlightSQL/DuckDB backend. The handler is registered under the `protected` group (requires JWT), but given that the default JWT secret is empty (see related advisory), this is effectively pre-authentication on a default deployment.

##### PoC
```bash
# With a valid JWT (or empty JWT secret bypass):
curl -s -X POST http://<homer-host>/api/v4/statistics/query \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "param": {
      "query": [{"rawquery": "SELECT * FROM information_schema.tables"}]
    }
  }'
# Returns all table names accessible to the DuckDB FlightSQL service

# Exfiltrate all stored call records:
# "rawquery": "SELECT * FROM hep LIMIT 1000"
# Arbitrary DuckDB SQL is accepted including INSTALL/LOAD for extension-based exfiltration
```

##### Impact
SQL Injection / Improper Neutralization of Special Elements (CWE-89). Any authenticated user can execute arbitrary SQL against all data accessible to the FlightSQL/DuckDB backend — including all stored VoIP call records, SIP messages, and metadata. Combined with the authentication bypass when JWT secret is empty, this is exploitable without credentials.

##### Fix
Apply `sqlvalidator.ValidateRawSQL()` to `query.RawQuery` before passing it to `h.flightService.Query()`, matching the pattern already used in `search.go` and `transactions_v4.go`.

If possible, please apply for a CVE number when posting.

## References

- WEB: <https://github.com/sipcapture/homer/security/advisories/GHSA-f46q-3v67-fmm4>
- WEB: <https://github.com/sipcapture/homer/pull/837>
- WEB: <https://github.com/sipcapture/homer/commit/a7d027dc684b210b62285c49f555ac88d64f35f0>
- PACKAGE: <https://github.com/sipcapture/homer>
- WEB: <https://github.com/sipcapture/homer/releases/tag/11.0.283>
