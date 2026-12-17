---
id: "ghsa-737x-cwfr-5vvc"
title: "GHSA-737x-cwfr-5vvc: obsidian-tc: Declined human-in-the-loop confirmations can permit destructive calls over HTTP"
aliases:
  - "GHSA-737x-cwfr-5vvc"
  - "CVE-2026-115477"
order: 79738976
ghsa:
  id: "GHSA-737x-cwfr-5vvc"
  severity: "HIGH"
  published: "2026-10-23T17:30:10Z"
  modified: "2026-10-23T17:30:10Z"
  ecosystems:
    - "npm"
  packages:
    - "obsidian-tc"
  cwes:
    - "CWE-285"
    - "CWE-863"
---

# GHSA-737x-cwfr-5vvc: obsidian-tc: Declined human-in-the-loop confirmations can permit destructive calls over HTTP

| Field | Value |
| --- | --- |
| Advisory | GHSA-737x-cwfr-5vvc |
| Aliases | CVE-2026-115477 |
| GitHub severity | HIGH |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-285](https://cwe.mitre.org/data/definitions/285.html), [CWE-863](https://cwe.mitre.org/data/definitions/863.html) |
| Published | 2026-10-23T17:30:10Z |
| Modified | 2026-10-23T17:30:10Z |
| Reviewed by GitHub | 2026-10-23T17:30:10Z |
| Published by NVD | 2026-10-23T15:17:29Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | obsidian-tc | introduced 1.13.0, fixed 1.31.4 | \<= 1.31.3 |

## Details

##### Summary
On a Streamable HTTP deployment with `auth.jwtSecret` configured, serving a 2026-07-28-era client that declared `elicitation.form` support, a call to a dispatch-gated tool (`destructive: true`, or a scope with an HITL floor) that was offered an `inputRequired` confirmation could still complete after the human declined, cancelled, or the elicitation response was omitted or malformed, provided the client echoed the validly bound `requestState` on resubmission. The server trusted an authentic, call-bound state as proof of approval; the state is minted before the elicitation leg is asked, so it proves only that the resubmission belongs to the same call.

##### Details
Reproduced directly: a `destructive: true` tool call, offered `inputRequired`, answered with `{action: "decline"}` on the `elicitation/create` leg, still wrote. Present since the 2026-07-28 round trip shipped in v1.13.0 (THE-583). Only dispatch-gated tools were reachable; the sixteen handler-side conditionally gated tools (`write_note` overwrite, `move_note`, and others) did not read the elicitation state on the modern wire at all, so they neither let a decline nor an approval through.

##### Impact
A client that echoes state after a decline can execute destructive vault operations (delete, cross-folder move, frontmatter replace, link rewrite) that the human explicitly refused. The precondition is a compliant client behaving incorrectly or a client under an attacker's control; the human's refusal is not enforced by the server.

##### Patches
Fixed in 1.31.4: the server now also requires the confirm leg's own response (`inputResponse`) to be `{action: "accept", content: {approve: true}}` before trusting the echoed state. A declined, cancelled or not-approved round renders the ordinary `elicit_required` error and is never offered a second round for the same declined confirmation. The same release adds server-initiated in-band confirmation on stdio (legacy era), so stdio agents no longer need to mint `elicit_token` themselves.

##### Not addressed
A malicious or non-compliant client can still answer its own `elicitation/create` leg with an approval regardless of what the human said. The server cannot verify that the client rendered the form or that a human saw it; this is inherent to the client-driven half of the 2026-07-28 protocol. The legacy shim, where the server sends and owns the leg, does not share this gap.

##### Workarounds
Run affected deployments over stdio, or leave `auth.jwtSecret` unset so the `requestState` codec (and therefore `inputRequired`) is never offered; both fall back to the CLI `elicit_token` path.

##### Credit
Reported in GH #967; found and closed under THE-1106 (PR #969); the residual is documented in SECURITY.md.

##### References
- PR #969, GH #967, CHANGELOG `## [1.31.4] ### Security`
- `packages/server/src/mcp/server.ts` (`tools/call` handler), `packages/server/src/vault/hitl.ts`

## References

- WEB: <https://github.com/The-40-Thieves/obsidian-tc/security/advisories/GHSA-737x-cwfr-5vvc>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/issues/967>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/pull/969>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/commit/101c91c656e2c2b88bcf3696a5da035f8c032c71>
- PACKAGE: <https://github.com/The-40-Thieves/obsidian-tc>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/blob/v1.31.4/CHANGELOG.md>
- WEB: <https://github.com/The-40-Thieves/obsidian-tc/releases/tag/v1.31.4>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/cve-2026-115477>
