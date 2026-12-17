---
id: "ghsa-wmw4-mw6x-6vfm"
title: "GHSA-wmw4-mw6x-6vfm: ReactPress has SQL injection via dynamic column names in TypeORM query builders"
aliases:
  - "GHSA-wmw4-mw6x-6vfm"
  - "CVE-2026-61685"
order: 79739076
ghsa:
  id: "GHSA-wmw4-mw6x-6vfm"
  severity: "HIGH"
  published: "2026-09-23T21:51:59Z"
  modified: "2026-09-23T21:51:59Z"
  ecosystems:
    - "npm"
  packages:
    - "@fecommunity/reactpress"
  cwes:
    - "CWE-89"
---

# GHSA-wmw4-mw6x-6vfm: ReactPress has SQL injection via dynamic column names in TypeORM query builders

| Field | Value |
| --- | --- |
| Advisory | GHSA-wmw4-mw6x-6vfm |
| Aliases | CVE-2026-61685 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-89](https://cwe.mitre.org/data/definitions/89.html) |
| Published | 2026-09-23T21:51:59Z |
| Modified | 2026-09-23T21:51:59Z |
| Reviewed by GitHub | 2026-09-23T21:51:59Z |
| Published by NVD | 2026-09-22T23:17:07Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @fecommunity/reactpress | introduced 0, fixed 3.7.0 | \<= 3.6.0 |

## Details

#### Summary

ReactPress API list endpoints build TypeORM `QueryBuilder` conditions using
unsanitized HTTP query parameter *names* as SQL column identifiers
(e.g. `` `article.${key}` ``). TypeORM parameterizes values but not column
names, allowing unauthenticated attackers to inject SQL through crafted
query string keys.

#### Impact

An unauthenticated remote attacker can perform blind SQL injection against
the application database, potentially exfiltrating sensitive data (users,
settings, API keys, article content, etc.).

#### Affected endpoints (unauthenticated GET)

- `GET /api/article`
- `GET /api/comment`
- `GET /api/file`
- `GET /api/page`
- `GET /api/Knowledge`

#### Affected code

Vulnerable pattern in `findAll()` methods, including but not limited to:

- `server/src/modules/article/article.service.ts`
- `server/src/modules/comment/comment.service.ts`
- `server/src/modules/file/file.service.ts`
- `server/src/modules/page/page.service.ts`
- `server/src/modules/knowledge/knowledge.service.ts`

#### Remediation

- Whitelist allowed filter column names before interpolating into SQL.
- Upgrade to `@fecommunity/reactpress` >= 3.7.0.

#### Credit

Reported by lsr365400.

## References

- WEB: <https://github.com/fecommunity/reactpress/security/advisories/GHSA-wmw4-mw6x-6vfm>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-61685>
- WEB: <https://github.com/fecommunity/reactpress/commit/78ecb70af1c021455c05fdcbe137212c70e310d6>
- PACKAGE: <https://github.com/fecommunity/reactpress>
- WEB: <https://github.com/fecommunity/reactpress/releases/tag/v3.7.0>
