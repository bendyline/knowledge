---
id: "ghsa-vxjw-gv4f-vq58"
title: "GHSA-vxjw-gv4f-vq58: Fider: Multi-tenant verification-key bypass enables cross-tenant account takeover"
aliases:
  - "GHSA-vxjw-gv4f-vq58"
  - "CVE-2026-65840"
order: 79738796
ghsa:
  id: "GHSA-vxjw-gv4f-vq58"
  severity: "CRITICAL"
  published: "2026-12-03T17:24:13Z"
  modified: "2026-12-03T17:24:13Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/getfider/fider"
  cwes:
    - "CWE-639"
---

# GHSA-vxjw-gv4f-vq58: Fider: Multi-tenant verification-key bypass enables cross-tenant account takeover

| Field | Value |
| --- | --- |
| Advisory | GHSA-vxjw-gv4f-vq58 |
| Aliases | CVE-2026-65840 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-12-03T17:24:13Z |
| Modified | 2026-12-03T17:24:13Z |
| Reviewed by GitHub | 2026-12-03T17:24:13Z |
| Published by NVD | 2026-11-11T19:17:43Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/getfider/fider | introduced 0, fixed 0.36.0 |  |

## Details

#### Summary

In multi-tenant mode (`HOST_MODE=multi`), an attacker can use an email verification key issued by Tenant A to authenticate as the same email address on Tenant B. This completely bypasses tenant isolation and allows unauthorized account takeover across tenants.

**Single-host deployments (`HOST_MODE=single`, the default) are NOT affected.**

#### Affected Component

`app/services/sqlstore/postgres/tenant.go:133` — `getVerificationByKey`

#### Vulnerability Details

The `getVerificationByKey` function queries the `email_verifications` table without filtering by `tenant_id`:

```sql
-- Vulnerable query (line 133)
SELECT id, email, name, key, created_at, verified_at, expires_at, kind, user_id, attempts
FROM email_verifications
WHERE key = $1 AND kind = $2
LIMIT 1
```

The table's unique index is `(tenant_id, key)` — the same key can theoretically exist across tenants. Without the `tenant_id` filter, the query returns the first matching row regardless of tenant.

Sibling queries in the same file correctly scope by `tenant_id`, making this a clear regression from the established secure pattern:

```sql
-- Secure pattern at line 148
WHERE tenant_id = $1 AND email = $2 AND code = $3 AND kind = $4

-- Secure pattern at line 182 (setKeyAsVerified)
WHERE tenant_id = $2 AND key = $3 AND verified_at IS NULL
```

#### Attack Scenario

**Prerequisite:** the attacker only needs an account on any tenant (zero special privilege).

1. Attacker registers on `tenanta.example.com` with `attacker@evil.com`
2. Attacker requests a sign-in email on `tenanta.example.com` and obtains the verification key from the email
3. Attacker visits `https://tenantb.example.com/signin/verify?k=<KEY>`
4. Fider looks up the key without `tenant_id` filtering, finds Tenant A's verification record
5. Fider authenticates the attacker on **Tenant B** using the email from Tenant A's record

**Consequence:**
- If `attacker@evil.com` already exists as an administrator on Tenant B → full administrative access is granted
- If the account does not exist on Tenant B → a new account is silently created under the attacker's email

#### Proof of Concept

Verified on a local Docker environment with `HOST_MODE=multi`, `getfider/fider:stable` (commit `d5a80ea5`).

```bash
# Step 1 — Request sign-in email on Tenant A
POST http://tenanta.fider.local/_api/signin
{"email": "admin-a@test.com"}

# Step 2 — Extract key from email link (retrieved via MailHog)
k=Urpoz9ntWfOBgpF72UWklTJUOjyLUhdzOLEvP6G5KVUgyRnc5ioMpwF6NOs0XNrE

# Step 3 — Use Tenant A's key on Tenant B
GET http://tenantb.fider.local/signin/verify?k=Urpoz9ntWfOBgpF72UWklTJUOjyLUhdzOLEvP6G5KVUgyRnc5ioMpwF6NOs0XNrE

# Result — Successfully authenticated on Tenant B as admin-a@test.com
```

The browser session showed the user logged in on Tenant B with the identity belonging to Tenant A.

#### Suggested Fix

Add the `tenant_id` filter to the query in `app/services/sqlstore/postgres/tenant.go:133`:

```go
func getVerificationByKey(ctx context.Context, q *query.GetVerificationByKey) error {
    return using(ctx, func(trx *dbx.Trx, tenant *entity.Tenant, user *entity.User) error {
        verification := dbEntities.EmailVerification{}
        query := `SELECT id, email, name, key, code, created_at, verified_at,
                         expires_at, kind, user_id, attempts
                  FROM email_verifications
                  WHERE tenant_id = $3 AND key = $1 AND kind = $2
                  LIMIT 1`
        err := trx.Get(&verification, query, q.Key, q.Kind, tenant.ID)
        if err != nil {
            return errors.Wrap(err, "failed to get email verification by its key")
        }
        q.Result = verification.ToModel()
        return nil
    })
}
```

#### CVSS

**Vector:** `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N` — **8.5 (High)**

#### Resources

- Vulnerable file: `app/services/sqlstore/postgres/tenant.go:133`
- Secure sibling patterns: `app/services/sqlstore/postgres/tenant.go:148`, `:182`
- Entry point: `app/handlers/signin.go:319` (`VerifySignInKey`)
- Dispatch chain: `app/handlers/common.go:127` (`validateKey` → `GetVerificationByKey`)

- **Patched in:** v0.36.0 (commit `ce4f44bb`)

## References

- WEB: <https://github.com/getfider/fider/security/advisories/GHSA-vxjw-gv4f-vq58>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-65840>
- WEB: <https://github.com/getfider/fider/commit/ce4f44bb1055d7f6e4a948613c1cfcd5d53126c8>
- PACKAGE: <https://github.com/getfider/fider>
- WEB: <https://github.com/getfider/fider/releases/tag/v0.36.0>
