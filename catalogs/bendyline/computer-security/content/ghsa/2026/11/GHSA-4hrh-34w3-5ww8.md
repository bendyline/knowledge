---
id: "ghsa-4hrh-34w3-5ww8"
title: "GHSA-4hrh-34w3-5ww8: Fabio: Access-control bypass through unnormalized request paths"
aliases:
  - "GHSA-4hrh-34w3-5ww8"
  - "CVE-2026-104099"
order: 79738879
ghsa:
  id: "GHSA-4hrh-34w3-5ww8"
  severity: "CRITICAL"
  published: "2026-11-20T14:51:25Z"
  modified: "2026-11-20T14:51:25Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/fabiolb/fabio"
  cwes:
    - "CWE-289"
    - "CWE-41"
    - "CWE-863"
---

# GHSA-4hrh-34w3-5ww8: Fabio: Access-control bypass through unnormalized request paths

| Field | Value |
| --- | --- |
| Advisory | GHSA-4hrh-34w3-5ww8 |
| Aliases | CVE-2026-104099 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-289](https://cwe.mitre.org/data/definitions/289.html), [CWE-41](https://cwe.mitre.org/data/definitions/41.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-11-20T14:51:25Z |
| Modified | 2026-11-20T14:51:25Z |
| Reviewed by GitHub | 2026-11-20T14:51:25Z |
| Published by NVD | 2026-11-19T20:17:13Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/fabiolb/fabio | introduced 0, fixed 1.7.3 |  |

## Details

#### Summary

Route selection uses the raw un-normalized request path, and the per-route ACL and basic-auth gates hang off that selection, so a dot-segment, encoded-dot, or double-slash variant of a protected path selects a different route, skips both gates, and is forwarded to the backend which normalizes and serves the protected resource. Unauthenticated; complete bypass of the access control the operator configured. Confirmed at HEAD b841544. Direct peers: Traefik CVE-2023-47106, Envoy CVE-2019-9901.

#### The defect

fabio never normalizes the request path. A repository-wide search for path.Clean returns zero results. Route selection uses the raw path (route/table.go line 487: `if target = t.lookup(h, req.URL.Path, pick, match); target != nil {`). Both access-control gates are properties of the target that lookup returned:

```go
// proxy/http_proxy.go
if t.AccessDeniedHTTP(r) {                      // line 111, per-route allow / deny:ip ACL
    http.Error(w, "access denied", http.StatusForbidden)
    return
}
if !t.Authorized(r, w, p.AuthSchemes) {          // line 116, per-route auth= basic auth
    http.Error(w, "authorization failed", http.StatusUnauthorized)
    return
}
```

and the same raw path is forwarded verbatim (`Path: r.URL.Path` at line 142). So /./admin/, /%2e/admin/, //admin/ and /x/../admin/ do not match the protected /admin route. They fall through to the catch-all / route, which carries no ACL and no auth, and fabio forwards the un-normalized path to the origin, which normalizes it and serves the protected resource.

#### Verification

Verified end to end against the real binary at HEAD, not a synthetic unit test. fabio was built and run with static routes against a `python3 -m http.server` origin, driven with curl --path-as-is: on a basic-auth route, /admin/ returned 401 without credentials and 200 with valid credentials (controls correct), while all four crafted paths returned 200 with the protected page and NO credentials; on an ACL route, /admin/ returned 403 and all four crafted variants returned 200.

Precondition, stated honestly: a less restrictive route must reach the same backend so the crafted path has somewhere to fall through to. That is exactly the two-tag urlprefix- shape fabio's own access-control documentation instructs operators to configure. Where no fallback route exists the request 404s instead.

#### Suggested fix

Normalize the path before route lookup: decode percent-encoded dot segments and apply path.Clean, then match. Whether the normalized or original path is forwarded upstream is a separate decision, but the LOOKUP must run on the normalized form, because the ACL and auth decisions are derived from it. Also lowercase and strip the port and any trailing dot from the request host before host matching. Secondary observations: X-Forwarded-Prefix is passed through from the client on non-strip routes; the gRPC proxy path never calls either authorization gate, so allow=/auth= on a proto=grpc route are silently unenforced.

#### Dedup note

The obvious residual of CVE-2025-48865 is already taken: CVE-2026-62987 / GHSA-fq95-v8xc-jm3v (published 2026-07-03) covers the Connection-header strip of proxy.header.clientip/tls/requestid, fixed in v1.7.2. Do not re-report that. The finding above is a different and independent defect.

#### Tooling

AI assistance was used while investigating. The bypass was reproduced against the real fabio binary with a live backend, including the 401-vs-200 and 403-vs-200 controls, and the reporter separately confirmed at HEAD that lookup takes req.URL.Path, that both gates derive from the returned target, that the raw path is forwarded, and that path.Clean appears nowhere in the repository.

The reporter manually verified this finding against the project's source at the location cited above before reporting it; the AI assistance noted above was for the audit and the drafting.

## References

- WEB: <https://github.com/fabiolb/fabio/security/advisories/GHSA-4hrh-34w3-5ww8>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-104099>
- WEB: <https://github.com/fabiolb/fabio/commit/f00ce1a446a4b7a3bccbefbb7bfe4a5e0e3fd817>
- PACKAGE: <https://github.com/fabiolb/fabio>
- WEB: <https://github.com/fabiolb/fabio/releases/tag/v1.7.3>
- WEB: <https://github.com/fabiolb/fabio/releases/tag/v1.8.0>
