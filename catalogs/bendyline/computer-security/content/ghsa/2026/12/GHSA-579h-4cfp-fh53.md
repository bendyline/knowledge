---
id: "ghsa-579h-4cfp-fh53"
title: "GHSA-579h-4cfp-fh53: convex-dev/auth: Unauthorized cross-table document modification via caller-controlled IDs"
aliases:
  - "GHSA-579h-4cfp-fh53"
order: 79738785
ghsa:
  id: "GHSA-579h-4cfp-fh53"
  severity: "HIGH"
  published: "2026-12-14T16:11:20Z"
  modified: "2026-12-14T16:11:21Z"
  ecosystems:
    - "npm"
  packages:
    - "@convex-dev/auth"
  cwes:
    - "CWE-639"
---

# GHSA-579h-4cfp-fh53: convex-dev/auth: Unauthorized cross-table document modification via caller-controlled IDs

| Field | Value |
| --- | --- |
| Advisory | GHSA-579h-4cfp-fh53 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N` |
| Weaknesses | [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-12-14T16:11:20Z |
| Modified | 2026-12-14T16:11:21Z |
| Reviewed by GitHub | 2026-12-14T16:11:20Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @convex-dev/auth | introduced 0, fixed 0.0.96 |  |

## Details

##### Impact
An unauthenticated caller could delete or modify a document in any table by ID. Convex IDs can't be guessed, but are often available within apps that query data.

##### Patches
Upgrading to v0.0.96 closes the attack vector with no further changes required.

##### Workarounds
If unable to upgrade, replace the `store` export in `convex/auth.ts` with a wrapper that checks IDs before calling the library. This requires `convex` 1.17 or later.

```ts
// convex/auth.ts
import { convexAuth } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { internalMutation } from "./_generated/server";

export const { auth, signIn, signOut, store: authStore, isAuthenticated } =
  convexAuth({
    // your existing config
  });

export const store = internalMutation({
  args: { args: v.any() },
  handler: async (ctx, { args }): Promise<any> => {
    if (args.type === "refreshSession") {
      const [refreshTokenId, sessionId] = args.refreshToken.split("|");
      if (
        ctx.db.normalizeId("authRefreshTokens", refreshTokenId) === null ||
        ctx.db.normalizeId("authSessions", sessionId) === null
      ) {
        return null;
      }
    }
    if (
      args.type === "verifierSignature" &&
      ctx.db.normalizeId("authVerifiers", args.verifier) === null
    ) {
      throw new Error("Invalid verifier");
    }
    return await ctx.runMutation(internal.auth.authStore, { args });
  },
});
```

After upgrading to v0.0.96, delete the wrapper and export the library's `store` under the name `store`.

## References

- WEB: <https://github.com/get-convex/convex-auth/security/advisories/GHSA-579h-4cfp-fh53>
- WEB: <https://github.com/convex/convex-auth/pull/665>
- WEB: <https://github.com/convex/convex-auth/commit/d2c2b827064405be7fadd7cba4245cdc1cfca4f2>
- WEB: <https://github.com/convex/convex-auth/releases/tag/v0.0.96>
- PACKAGE: <https://github.com/get-convex/convex-auth>

## Additional data

- **aliases**: (none)
