---
id: "ghsa-2r3w-c2vx-fv5g"
title: "GHSA-2r3w-c2vx-fv5g: Xen Orchestra: Empty-object login token"
aliases:
  - "GHSA-2r3w-c2vx-fv5g"
  - "CVE-2026-133469"
order: 79738876
ghsa:
  id: "GHSA-2r3w-c2vx-fv5g"
  severity: "CRITICAL"
  published: "2026-11-23T17:29:29Z"
  modified: "2026-11-23T17:29:29Z"
  ecosystems:
    - "npm"
  packages:
    - "xo-server"
  cwes:
    - "CWE-1287"
    - "CWE-287"
---

# GHSA-2r3w-c2vx-fv5g: Xen Orchestra: Empty-object login token

| Field | Value |
| --- | --- |
| Advisory | GHSA-2r3w-c2vx-fv5g |
| Aliases | CVE-2026-133469 |
| GitHub severity | CRITICAL |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` |
| Weaknesses | [CWE-1287](https://cwe.mitre.org/data/definitions/1287.html), [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-11-23T17:29:29Z |
| Modified | 2026-11-23T17:29:29Z |
| Reviewed by GitHub | 2026-11-23T17:29:29Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Known exploitation

CVE-2026-133469 is in the CISA Known Exploited Vulnerabilities catalog: [KEV entry](../../../kev/2026/CVE-2026-133469.md)

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | xo-server | introduced 0, last_affected 5.7.4 |  |

## Details

##### Summary

REST cookie parsing turns `authenticationToken=j:%7B%7D` into `{}`. REST authentication passes that object to the XO token provider without requiring a string. The token collection treats `{}` as an unfiltered lookup and returns its first token; the provider authenticates as that token's owner if it is unexpired. The authenticated `/rest/v0/users/me/authentication_tokens` route then returns reusable login token IDs.


##### Details

1. In `packages/xo-server/src/api/session.mjs`, function  `signIn(credentials)` has **no `params` schema** (unlike the deprecated `signInWithToken`, which declares `token: { type: 'string' }`), so `credentials.token` can be any JSON value.
2. `packages/xo-server/src/xo-mixins/authentication.mjs`, token provider:
   ```js
   this.registerAuthenticationProvider(async ({ token: tokenId }, { ip } = {}) => {
     if (!tokenId) return          // {} is truthy → passes
     const token = await app.getAuthenticationToken(tokenId)
     ...
     return { bypassOtp: true, expiration: token.expiration, userId: token.user_id }
   ```
3. `getAuthenticationToken(properties)` explicitly accepts an object, and `_getAuthenticationToken(id, properties)` does `this._tokens.first(properties ?? id)`.
4. `Collection#first(properties)` -> `_get(properties)`; in `collection/redis.mjs`, `if (isEmpty(properties)) return redis.sMembers(prefix + '_ids')…` → **all tokens**. Non-empty objects on indexed fields (`user_id`, `client_id`) do an index lookup → token of the chosen user.
5. HTTP paths: `index.mjs` (`req.cookies.token` → `isValidAuthenticationToken`), `xo-mixins/rest-api.mjs` and `@xen-orchestra/rest-api` middleware (`cookies.authenticationToken ?? cookies.token` → `authenticateUser({ token })`). `cookie-parser` turns `j:`-prefixed cookie values into parsed JSON, so `authenticationToken=j:{}` yields `{}`.


##### Proof of concept

The object cookie returned 200 with unexpired token IDs, and one ID worked on a fresh request as an admin account. The attacker does not choose which token the empty-object lookup returns. Authentication succeeds only if the token returned first is unexpired and belongs to an existing user; if it is expired or its user was deleted, the request fails without trying another token.

```bash
curl -b 'authenticationToken=j:{}' https://<ip>/rest/v0/users
```

##### Impact

An adversary can bypass authentication and perform actions with 'Admin' privilege. Xen Orchestra compromise can lead to arbitrary code execution on managed pools and a full XCP-ng node takeover as root.

## References

- WEB: <https://github.com/vatesfr/xen-orchestra/security/advisories/GHSA-2r3w-c2vx-fv5g>
- WEB: <https://github.com/vatesfr/xen-orchestra/pull/10748>
- WEB: <https://github.com/vatesfr/xen-orchestra/commit/50166fe3a49c02069d35ba9046ca4a1f77f4e11d>
- WEB: <https://docs.vates.tech/security-advisories/advisories/2026/vates-sa-2026-062>
- PACKAGE: <https://github.com/vatesfr/xen-orchestra>
