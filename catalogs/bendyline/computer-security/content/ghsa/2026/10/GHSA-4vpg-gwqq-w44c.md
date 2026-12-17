---
id: "ghsa-4vpg-gwqq-w44c"
title: "GHSA-4vpg-gwqq-w44c: SiYuan: 17 block metadata/content endpoints in kernel/api/block.go have zero publish-access filtering, reachable by anonymous publish-mode readers"
aliases:
  - "GHSA-4vpg-gwqq-w44c"
  - "CVE-2026-74904"
order: 79738997
ghsa:
  id: "GHSA-4vpg-gwqq-w44c"
  severity: "HIGH"
  published: "2026-10-02T23:05:33Z"
  modified: "2026-10-02T23:05:33Z"
  ecosystems:
    - "Go"
  packages:
    - "github.com/siyuan-note/siyuan/kernel"
  cwes:
    - "CWE-204"
    - "CWE-862"
---

# GHSA-4vpg-gwqq-w44c: SiYuan: 17 block metadata/content endpoints in kernel/api/block.go have zero publish-access filtering, reachable by anonymous publish-mode readers

| Field | Value |
| --- | --- |
| Advisory | GHSA-4vpg-gwqq-w44c |
| Aliases | CVE-2026-74904 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-204](https://cwe.mitre.org/data/definitions/204.html), [CWE-862](https://cwe.mitre.org/data/definitions/862.html) |
| Published | 2026-10-02T23:05:33Z |
| Modified | 2026-10-02T23:05:33Z |
| Reviewed by GitHub | 2026-10-02T23:05:33Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| Go | github.com/siyuan-note/siyuan/kernel | introduced 0, fixed 0.0.0-20260804015139-bd067a4fe9b2 |  |

## Details

Same CWE-862 family, found via an automated bulk sweep of every
`/api/block/*` handler in `kernel/api/block.go` for the presence of any
access-check reference (`IsReadOnlyRoleContext`, `checkBlockPublishAccess`,
`GetPublishAccess`) anywhere in the function body. 17 of 28 candidate
endpoints have none. Cross-checked against the file's own sibling
functions (`getBlockInfo`, `getBlockDOM`, `getRefIDs`, etc.), which
correctly implement the check, confirming this is a real, uneven gap
rather than a deliberate design choice for the whole file.


##### Summary
17 handlers in `kernel/api/block.go`, all gated only by `model.CheckAuth`
with no admin-role requirement, return block content-derived text,
structural metadata, or existence information for any block ID supplied,
with no access check anywhere in the handler or, for the ones checked in
detail, the model functions they call. This is CWE-862 (Missing
Authorization), the same class as the companion advisories from this
review round, found in a different file via a systematic bulk check
rather than manual inspection of each function individually.

##### Details
Confirmed via automated extraction of every function body between
`func NAME(c *gin.Context) {` and the next such declaration, then
searching each for any of `IsReadOnlyRoleContext`,
`checkBlockPublishAccess`, `GetPublishAccess`, or `PublishAccess`. The
following contain none of these, at all:

| Endpoint | What it discloses |
| --- | --- |
| `getRefText` | The block's actual reference-display text, derived from its content, for any ID (`kernel/api/block.go:564`) |
| `getBlockBreadcrumb` | The block's breadcrumb/title path (`:?`) |
| `getBlockDefIDsByRefText` | Which block IDs a given reference text resolves to |
| `getRefIDsByFileAnnotationID` | Block IDs referencing a given PDF/file annotation |
| `getBlockIndex` / `getBlocksIndexes` | A block's position/index within its document |
| `getTreeStat` | Structural statistics for a document tree |
| `getBlocksWordCount` / `getContentWordCount` | Word/character counts for arbitrary content |
| `checkBlockExist` / `checkBlocksExist` | Existence oracle for any block ID |
| `getUnfoldedParentID` | The nearest unfolded ancestor of a block |
| `checkBlockFold` | Whether a block is currently folded |
| `getBlockSiblingID` | A block's sibling in document order |
| `getBlockRelevantIDs` | IDs of blocks related to a given block |
| `getBlockTreeInfos` | Block tree metadata for a set of IDs |
| `checkBlockRef` | Whether a block is referenced elsewhere |

The clearest, most severe example, `getRefText`
(`POST /api/block/getRefText`, `kernel/api/router.go:238`):
```go
func getRefText(c *gin.Context) {
    ...
    id := arg["id"].(string)
    if util.InvalidIDPattern(id, ret) {
        return
    }
    var refText string
    if notebook, ok := arg["notebook"].(string); ok && notebook != "" && model.IsEncryptedBox(notebook) {
        refText = model.GetBlockRefTextInBox(id, notebook)
    } else {
        refText = model.GetBlockRefText(id)
    }
    ...
    ret.Data = refText
}
```
`model.GetBlockRefText(id)` resolves the actual display text used
wherever this block is referenced, ordinarily derived from the block's
real content, for any `id` in the workspace, with no scoping.

For contrast, sibling functions in the same file correctly implement
the check, e.g. `getRefIDs` (`kernel/api/router.go:235`) and
`getBlockInfo`/`getBlockDOM`/`getBlockKramdown` all contain
`if model.IsReadOnlyRoleContext(c) { ... }` guards. This confirms the
17 above are an inconsistency within the file, not an intentional
decision that the whole file is exempt from this control.

##### Step-by-step reproduction
```bash
# id: a block inside a document that was never published, or is
# Disable=true in publish access
curl -s -X POST http://<target>:6806/api/block/getRefText \
  -H "Content-Type: application/json" -d '{"id":"<private-block-id>"}'
# Returns the block's actual reference text with no session, no
# AccessAuthCode, no publish password.

curl -s -X POST http://<target>:6806/api/block/checkBlockExist \
  -H "Content-Type: application/json" -d '{"id":"<guessed-block-id>"}'
# Confirms or denies existence of any guessed ID workspace-wide.
```
Repeat against any of the other 15 endpoints in the table above,
substituting their expected arguments, each returns data with no
access check.

##### Impact
Any published SiYuan workspace discloses block-level content-derived
text, structural metadata, and existence information for the *entire*
workspace, not just published notebooks, to any anonymous internet
visitor. `getRefText` in particular discloses real content text, not
just metadata, for any block ID. The existence-oracle endpoints
(`checkBlockExist`/`checkBlockRef`) combine with the companion
advisory's `getIDsByHPath` title-guessing primitive to let an attacker
efficiently probe for and confirm private content without ever needing
legitimate access.
```

## Affected products

| Field | Value |
|---|---|
| Ecosystem | **Go** |
| Package name | `github.com/siyuan-note/siyuan/kernel` |
| Affected versions | Present at current HEAD (commit `eef1056`/`1673b75`, reviewed 2026-08-03) |
| Patched versions | *(none yet, leave blank until a fix is released)* |

## Severity

| Field | Value |
|---|---|
| Vector string | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Score | **7.5 (High)**. Network vector, low complexity, no privileges or user interaction required, high confidentiality impact via `getRefText`'s real content-text disclosure plus the combined structural/existence oracle from the other 16, no integrity/availability impact since all 17 are read-only. |

## Weaknesses (CWE)

- **CWE-862**: Missing Authorization (primary)
- **CWE-204**: Observable Response Discrepancy (contributing, via the existence-oracle endpoints)

## Notes for filing
- Same CWE-862 family as the two companion advisories from this review
  round (asset/attribute-view listing, and path/title resolution).
  Recommend the maintainers treat all three as one remediation pass:
  grep every `/api/*` handler for the literal presence of
  `IsReadOnlyRoleContext` and manually audit every one that lacks it,
  rather than fixing endpoint-by-endpoint, since the pattern has now
  recurred across three separate files.
- Suggested fix: add `if model.IsReadOnlyRoleContext(c) { ... }` guards
  matching the pattern already correctly used by this file's own
  `getBlockInfo`/`getBlockDOM`/`getRefIDs` functions.

## References

- WEB: <https://github.com/siyuan-note/siyuan/security/advisories/GHSA-4vpg-gwqq-w44c>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-74904>
- WEB: <https://github.com/siyuan-note/siyuan/commit/bd067a4fe9b208c0858d8d9dc6220dc8affc403e>
- PACKAGE: <https://github.com/siyuan-note/siyuan>
- WEB: <https://github.com/siyuan-note/siyuan/releases/tag/v3.8.0>
- WEB: <https://www.vulncheck.com/advisories/siyuan-before-missing-authorization-via-block-api>
