---
id: "ghsa-g5c8-w9fp-h5vm"
title: "GHSA-g5c8-w9fp-h5vm: convex-helpers stream and paginator cursors can bypass index range constraints"
aliases:
  - "GHSA-g5c8-w9fp-h5vm"
order: 79738788
ghsa:
  id: "GHSA-g5c8-w9fp-h5vm"
  severity: "HIGH"
  published: "2026-12-11T22:28:20Z"
  modified: "2026-12-11T22:28:21Z"
  ecosystems:
    - "npm"
  packages:
    - "convex-helpers"
  cwes:
    - "CWE-20"
    - "CWE-639"
---

# GHSA-g5c8-w9fp-h5vm: convex-helpers stream and paginator cursors can bypass index range constraints

| Field | Value |
| --- | --- |
| Advisory | GHSA-g5c8-w9fp-h5vm |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-20](https://cwe.mitre.org/data/definitions/20.html), [CWE-639](https://cwe.mitre.org/data/definitions/639.html) |
| Published | 2026-12-11T22:28:20Z |
| Modified | 2026-12-11T22:28:21Z |
| Reviewed by GitHub | 2026-12-11T22:28:20Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | convex-helpers | introduced 0.1.64, fixed 0.1.127 |  |

## Details

#### Summary

In `convex-helpers` before 0.1.127, the `paginate()` method of the [`stream` helper](https://github.com/get-convex/convex-helpers/blob/main/packages/convex-helpers/README.md#composable-querystreams) (`convex-helpers/server/stream`) and the [`paginator` helper](https://github.com/get-convex/convex-helpers/blob/main/packages/convex-helpers/README.md#manual-pagination) (`convex-helpers/server/pagination`) may not validate the `cursor` / `endCursor` it receives against the index range the query was declared with.

When such a cursor falls outside the declared range (for example `q.eq("userId", …)`), the helper may execute queries that escape that range.

These cursors are plain JSON-encoded index keys, so a client can supply one that was issued for a different query, or craft one by hand.

We rolled out a temporary server-side fix to all Convex cloud deployments that applies the fix at runtime. **We strongly recommend that all users of convex-helpers update to `convex-helpers@0.1.127` (or newer).**

#### Proof of concept

This is a minimal application that reproduces the issue:

```ts
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({ /* … */ }),
  documents: defineTable({
    userId: v.id("users"),
    title: v.string(),
  }).index("by_user", ["userId"]),
});
```

```ts
// convex/documents.ts
import { query } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { stream } from "convex-helpers/server/stream"; // or `paginator` from "convex-helpers/server/pagination"
import schema from "./schema";

// Lists the signed-in user's own documents. The only client-controlled input
// is `paginationOpts`; the index range is what scopes the result to the caller.
export const getMyDocuments = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, { paginationOpts }) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }

    return stream(ctx.db, schema)
      .query("documents")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .paginate(paginationOpts);
  },
});
```

An attacker can read documents belonging to another user by calling `api.documents.getMyDocuments` with the following arguments:

```json
{
  "paginationOpts": {
    "numItems": 100,
    "cursor": "[\"< user ID of another user >\", 0]"
  }
}
```

With `convex-helpers@0.1.126`, the returned page contains the other user's documents, even though the query is bound to the attacker's own `userId`:

```json
{
  "page": [
    {
      "_id": "k57c2x9hq4m8nd3wz1pjy6gbt7fae8vr",
      "_creationTime": 1791427164289,
      "userId": "jd7f3k2m9pq1rs4tuv6wx8yz0abcde5f",
      "title": "Alice’s first document"
    },
    {
      "_id": "k57h8n2qw4e6rt9yu1io3pa5sd7fg0hj",
      "_creationTime": 1791427164289.001,
      "userId": "jd7f3k2m9pq1rs4tuv6wx8yz0abcde5f",
      "title": "Alice’s second document"
    }
  ],
  "isDone": true,
  "continueCursor": "[]"
}
```

With `convex-helpers@0.1.127`, the same call returns:

```json
{
  "page": [],
  "isDone": true,
  "continueCursor": "[]"
}
```

Note that in practice, the attacker does not need to know any valid ID. The cursor is just an index key, so any value works as a starting point: `[]` starts at the beginning of the index, and a made-up or non-existent value starts at whatever position it would sort to. Indexes on all kinds of [Convex values](https://docs.convex.dev/api/modules/values) are affected, not only IDs.

#### Details

The `stream` and `paginator` helpers paginate by turning the cursor into a bound on the index range and intersecting it with the range the query declared. The bug was in that intersection: the code assumed the cursor always lies inside the declared range, and when it did not, the resulting queries read data outside of it.

##### Context

Pagination in the `stream` and `paginator` helpers works as follows.

**Cursors are plain index keys.** A cursor is the JSON-encoded index key of the last row of the previous page, for example `["<userId>", <_creationTime>, "<_id>"]`. Any prefix of an index key is also accepted, down to the empty key `[]`. The cursor is neither signed nor tied to the query that issued it, so a client can hand back any key: one issued for another query, or one it made up. (The [built-in `.paginate()` function](https://docs.convex.dev/database/pagination) uses opaque, server-issued cursors, so it is not affected.)

**The cursor is intersected with the declared range.** In the example above, `withIndex("by_user", q => q.eq("userId", me))` declares the range `[me] ≤ key ≤ [me]` over the index fields `[userId, _creationTime, _id]` (Convex appends `_creationTime` and `_id` to every index). On each page, [`narrow()`](https://github.com/get-convex/convex-helpers/blob/4e07d44928c5b3c8d24891438d5def0ba9411da1/packages/convex-helpers/server/stream.ts#L812) tightens that range with the cursor:

- new lower bound = `max(declared lower bound, cursor)`, exclusive
- new upper bound = `min(declared upper bound, endCursor)`, inclusive

(The two are swapped when using `.order("desc")`.)

**The range is split into index queries.** A Convex index query can only express one range per field, so [`splitRange()`](https://github.com/get-convex/convex-helpers/blob/4e07d44928c5b3c8d24891438d5def0ba9411da1/packages/convex-helpers/server/stream.ts#L67) decomposes a range between two multi-field keys into several single-field queries by walking the key prefixes. It derives these queries from each bound independently.

##### Root cause

Take the query from the proof of concept, `q.eq("userId", me)`, and the cursor `["<alice>", 0]`, where `alice` sorts after `me`.

`narrow()` sets the lower bound to `max([me], ["<alice>", 0])`, which is `["<alice>", 0]`. The upper bound stays `[me]`. The lower bound is now above the upper bound, so the range should be empty. Neither `narrow()` nor `splitRange()` checked for this.

`splitRange()` builds index queries from each bound separately. For this range it emits:

```ts
q.eq("userId", alice).gt("_creationTime", 0) // from the lower bound
q.gt("userId", alice).lte("userId", me)      // between the bounds
```

The second query matches nothing. The first is built from the lower bound alone, so it has no `userId = me` constraint and returns all of Alice's documents.

The same thing happens:

- with `endCursor`, which inverts the range from the upper side instead;
- with `[]`, which as an exclusive lower bound sorts after every key, so the range becomes `key ≤ [me]`: the whole index up to the caller's own rows;
- with any value, real or made up, as long as it sorts past the far end of the declared range.

##### Fix

[`streamIndexRange()`](https://github.com/get-convex/convex-helpers/blob/main/packages/convex-helpers/server/stream.ts) now checks the bounds before splitting the range. If the lower bound is at or past the upper bound, including when the cursor is `[]`, it returns an empty stream. Any range that passes this check lies inside the declared range, so an out-of-range cursor now returns an empty page.

See https://github.com/get-convex/convex-helpers/pull/1017.

#### Impact

The bug could allow a malicious user to bypass the index range a query was declared with, causing the function to process documents from anywhere in the index (potentially the entire table) rather than only the documents it was meant to access.

This happens when:
- The Convex deployment installs a vulnerable (<0.1.127) version of `convex-helpers`, either directly (the application depends directly on `convex-helpers`) or indirectly (the application depends on a library or [component](https://docs.convex.dev/components) that uses convex-helpers).
- AND the Convex deployment contains a function that uses the [`paginator`](https://github.com/get-convex/convex-helpers/blob/4e07d44928c5b3c8d24891438d5def0ba9411da1/packages/convex-helpers/server/pagination.ts#L210) function, or the [`.paginate()` function](https://github.com/get-convex/convex-helpers/blob/4e07d44928c5b3c8d24891438d5def0ba9411da1/packages/convex-helpers/server/stream.ts#L349) returned by [`stream`](https://github.com/get-convex/convex-helpers/blob/4e07d44928c5b3c8d24891438d5def0ba9411da1/packages/convex-helpers/server/stream.ts#L219).
- AND the application allows users to provide a pagination cursor they control (e.g. `args: { paginationOpts: paginationOptsValidator }`). Apps that never pass a client-controlled `cursor` or `endCursor` are not exploitable.

If the function returns the rows to the client (or data based on them), an attacker can then read data from documents they are not allowed to access.

If a mutation uses the query results to determine the data it writes, this could also be used by an attacker to perform unauthorized writes. Note that we are not aware of any Convex library, component, or project that does this.

We do not have any evidence indicating that this bug has been used by attackers to target Convex deployments.

> [!NOTE]
> The [built-in Convex `.paginate()` function](https://docs.convex.dev/database/pagination) is _not_ affected by this issue.
>
> For example, the following code sample is not vulnerable:
> ```ts
> import { query } from "./_generated/server";
> import { paginationOptsValidator } from "convex/server";
> import { getAuthUserId } from "@convex-dev/auth/server";
> 
> export const getMyDocuments = query({
>   args: { paginationOpts: paginationOptsValidator },
>   handler: async (ctx, { paginationOpts }) => {
>     const userId = await getAuthUserId(ctx);
>     if (userId === null) {
>       throw new Error("Not signed in");
>     }
> 
>     return ctx.db
>       .query("documents")
>       .withIndex("by_user", (q) => q.eq("userId", userId))
>       .paginate(paginationOpts); // ✅ not affected by GHSA-g5c8-w9fp-h5vm
>   },
> });
> ```

#### Remediation and mitigation

**We strongly recommend that all users of convex-helpers update to `convex-helpers@0.1.127` (or newer).** This update fixes the root issue and contains no breaking changes.

We also released new versions of first-party Convex components that expose pagination to users. These new versions raise the minimum supported version of convex-helpers to exclude vulnerable versions. The affected components are:
- [Agent](https://github.com/get-convex/agent): [GHSA-5j9w-g9rp-853h](https://github.com/get-convex/agent/security/advisories/GHSA-5j9w-g9rp-853h)
- [RAG](https://github.com/get-convex/rag): [GHSA-w3hm-8cw7-hgv5](https://github.com/get-convex/rag/security/advisories/GHSA-w3hm-8cw7-hgv5)
- [Workflow](https://github.com/get-convex/workflow): [GHSA-3g7g-hwcx-rxxf](https://github.com/get-convex/workflow/security/advisories/GHSA-3g7g-hwcx-rxxf)
- [R2](https://github.com/get-convex/r2): [GHSA-2q3g-5mjw-2f42](https://github.com/get-convex/r2/security/advisories/GHSA-2q3g-5mjw-2f42)
- [AI Budget](https://github.com/get-convex/ai-budget): [GHSA-29cg-fqrc-crv9](https://github.com/get-convex/ai-budget/security/advisories/GHSA-29cg-fqrc-crv9)
- [Table History](https://github.com/get-convex/table-history): [GHSA-467c-gp2q-4fvr](https://github.com/get-convex/table-history/security/advisories/GHSA-467c-gp2q-4fvr)

##### Mitigation
On 2026-10-07, Convex rolled out a temporary server-side fix to all Convex cloud deployments. It applies the same fix as `convex-helpers@0.1.127` at runtime, without requiring a redeploy.

This mitigation is best-effort. It detects the vulnerable code by recognizing the patterns found in released versions of convex-helpers as they are bundled by the Convex CLI. We have tested it against as many combinations of versions as we could, but we cannot guarantee it covers every one, and in rare cases a deployment may remain unprotected. **Updating to `convex-helpers@0.1.127` (or newer) is the only way to be sure you are protected.**

Convex [self-hosted](https://docs.convex.dev/self-hosting) deployments and [local deployments](https://docs.convex.dev/cli/local-deployments) do not receive this mitigation. For those, updating to `convex-helpers@0.1.127` (or newer) is the only protection.

#### Timeline
- 2026-10-05: The bug was reported to Convex by Aidan Williams (ProLine).
- 2026-10-05: A pull request that fixed the issue (https://github.com/get-convex/convex-helpers/pull/1017) was merged.
- 2026-10-05: A patched version of `convex-helpers`, `0.1.127`, was published on npm.
- 2026-10-06: A first version of the mitigation was applied on Convex Free and Starter cloud deployments.
- 2026-10-07: An improved version of the mitigation was applied to all Convex cloud deployments.
- 2026-10-08: Another improvement to the mitigation was rolled out to all Convex cloud deployments, improving support for older versions of `convex-helpers` and the `convex` CLI.

## References

- WEB: <https://github.com/get-convex/convex-helpers/security/advisories/GHSA-g5c8-w9fp-h5vm>
- WEB: <https://github.com/convex/convex-helpers/pull/1017>
- WEB: <https://github.com/convex/convex-helpers/commit/b4007730e114096188e531a7e2ff8a6b2b0d7de7>
- WEB: <https://github.com/convex/convex-helpers/releases/tag/npm/0.1.127>
- PACKAGE: <https://github.com/get-convex/convex-helpers>

## Additional data

- **aliases**: (none)
