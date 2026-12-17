---
id: "ghsa-v5f6-vr9p-5pr6"
title: "GHSA-v5f6-vr9p-5pr6: Convex Auth v1: Account takeover with phone sign-in"
aliases:
  - "GHSA-v5f6-vr9p-5pr6"
order: 79738785
ghsa:
  id: "GHSA-v5f6-vr9p-5pr6"
  severity: "CRITICAL"
  published: "2026-12-14T16:22:22Z"
  modified: "2026-12-14T16:22:23Z"
  ecosystems:
    - "npm"
  packages:
    - "@convex-dev/auth"
  cwes:
    - "CWE-287"
---

# GHSA-v5f6-vr9p-5pr6: Convex Auth v1: Account takeover with phone sign-in

| Field | Value |
| --- | --- |
| Advisory | GHSA-v5f6-vr9p-5pr6 |
| GitHub severity | CRITICAL |
| CVSS_V4 | `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N` |
| Weaknesses | [CWE-287](https://cwe.mitre.org/data/definitions/287.html) |
| Published | 2026-12-14T16:22:22Z |
| Modified | 2026-12-14T16:22:23Z |
| Reviewed by GitHub | 2026-12-14T16:22:22Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @convex-dev/auth | introduced 0, fixed 0.0.99 |  |

## Details

##### Summary

In `@convex-dev/auth` before 0.0.99, an unauthenticated attacker can take over existing user accounts in apps that use a phone (SMS) sign-in provider.

Convex rolled out a temporary server-side fix to all Convex cloud deployments that applies the fix at runtime. Self-hosted and local deployments do not receive it.

**Convex strongly recommends that all users of Convex Auth v1 update to `@convex-dev/auth@0.0.99` (or newer).**

##### Impact

An attacker without an account can sign in as another user of the app, and get full access to that user's account. Users who sign in with a phone number are at risk.

This happens when:
- The Convex deployment uses a vulnerable (< 0.0.99) version of `@convex-dev/auth`
- AND the app configures a phone sign-in provider (a provider with `type: "phone"`, for example an SMS one-time code provider built on Twilio)

A variant of the bug also lets an attacker add any phone number to their own account as verified, without having access to that number.

Not affected:
- Apps that don't configure a phone sign-in provider
- `@convex-dev/auth` 2.x, which does not support phone login methods yet

Impact by deployment type:
- **Convex cloud deployments** (managed by Convex): protected by a best-effort server-side fix since 2026-12-02 (see below). Updating is still strongly recommended.
- **[Self-hosted deployments](https://docs.convex.dev/self-hosting)** and **[local deployments](https://docs.convex.dev/cli/local-deployments)**: not protected until you update.

##### Remediation and mitigation

**Convex strongly recommends that all users of Convex Auth v1 update to `@convex-dev/auth@0.0.99` (or newer).** This update fixes the root issue and contains no breaking changes. It also fixes [GHSA-8294-qrgq-r2pw](https://github.com/convex/convex-auth/security/advisories/GHSA-8294-qrgq-r2pw).

```sh
npm install @convex-dev/auth@^0.0.99
```

###### Mitigation
Convex rolled out a temporary server-side fix to all Convex cloud deployments: on 2026-12-01 for the Free, Starter and Professional plans, and on 2026-12-02 for the Business and Enterprise plans. It applies the same fix as `@convex-dev/auth@0.0.99` at runtime, without requiring a redeploy.

This mitigation is best-effort. It detects the vulnerable code by recognizing the patterns found in released versions of `@convex-dev/auth` as they are bundled by the Convex CLI. We have tested it against as many combinations of versions as we could, but we cannot guarantee it covers every one. In particular, it does not cover copies of `@convex-dev/auth` that were modified (for example with `patch-package` or `pnpm patch`). **Updating to `@convex-dev/auth@0.0.99` (or newer) is the only way to be sure you are protected.**

Convex [self-hosted](https://docs.convex.dev/self-hosting) deployments and [local deployments](https://docs.convex.dev/cli/local-deployments) do not receive this mitigation. For those, updating to `@convex-dev/auth@0.0.99` (or newer) is the only protection.

## References

- WEB: <https://github.com/convex/convex-auth/security/advisories/GHSA-v5f6-vr9p-5pr6>
- WEB: <https://github.com/convex/convex-auth/commit/2e0457bda73380a97dd950596d1961a1fb5bd121>
- WEB: <https://github.com/convex/convex-auth/commit/a0474d3b8fa2757fb2c24915603e65aaea94c88a>
- PACKAGE: <https://github.com/convex/convex-auth>
- WEB: <https://github.com/convex/convex-auth/releases/tag/v0.0.99>

## Additional data

- **aliases**: (none)
