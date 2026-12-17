---
id: "ghsa-6fw5-9hq8-w87g"
title: "GHSA-6fw5-9hq8-w87g: GraphQL Tools: TLS Certificate Validation Disabled in Legacy GraphQL WebSocket Executor"
aliases:
  - "GHSA-6fw5-9hq8-w87g"
  - "CVE-2026-103921"
order: 79738994
ghsa:
  id: "GHSA-6fw5-9hq8-w87g"
  severity: "HIGH"
  published: "2026-10-05T22:56:56Z"
  modified: "2026-10-05T22:56:56Z"
  ecosystems:
    - "npm"
  packages:
    - "@graphql-tools/executor-legacy-ws"
  cwes:
    - "CWE-295"
---

# GHSA-6fw5-9hq8-w87g: GraphQL Tools: TLS Certificate Validation Disabled in Legacy GraphQL WebSocket Executor

| Field | Value |
| --- | --- |
| Advisory | GHSA-6fw5-9hq8-w87g |
| Aliases | CVE-2026-103921 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N` |
| Weaknesses | [CWE-295](https://cwe.mitre.org/data/definitions/295.html) |
| Published | 2026-10-05T22:56:56Z |
| Modified | 2026-10-05T22:56:56Z |
| Reviewed by GitHub | 2026-10-05T22:56:56Z |
| Published by NVD | 2026-10-01T17:17:19Z |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @graphql-tools/executor-legacy-ws | introduced 0, fixed 1.1.35 | \<= 1.1.34 |

## Details

#### Impact

`buildWSLegacyExecutor()` in `@graphql-tools/executor-legacy-ws` previously hardcoded `rejectUnauthorized: false` when creating WebSocket connections over WSS. This disabled TLS certificate validation, allowing a network-positioned attacker to perform a Man-in-the-Middle (MITM) attack against applications that use this executor with a `wss://` endpoint. Credentials passed via `connectionParams` or `headers` could be intercepted, and subscription data could be tampered with.

**Who is impacted:** Applications using `@graphql-tools/executor-legacy-ws` (directly or via `@graphql-tools/url-loader` with `SubscriptionProtocol.LEGACY_WS`) to connect to a `wss://` endpoint from Node.js while sending authentication material over the connection.

Browser WebSocket clients are unaffected by this option (browsers always validate certificates).

#### Patches

Upgrade to `@graphql-tools/executor-legacy-ws@1.1.35` or later (and `@graphql-tools/url-loader@9.1.9` or later if you use the loader). TLS certificate validation is enabled by default. Callers that intentionally use self-signed certificates in trusted environments can opt out with `rejectUnauthorized: false`.

#### Workarounds

- Prefer the modern `graphql-ws` / `SubscriptionProtocol.WS` path where possible.
- Until upgraded, avoid sending secrets over legacy WSS connections, or terminate TLS at a trusted proxy and use `ws://` only on trusted networks.
- Supply a custom `webSocketImpl` that enforces certificate validation.

## References

- WEB: <https://github.com/ardatan/graphql-tools/security/advisories/GHSA-6fw5-9hq8-w87g>
- ADVISORY: <https://nvd.nist.gov/vuln/detail/CVE-2026-103921>
- WEB: <https://github.com/ardatan/graphql-tools/pull/8426>
- WEB: <https://github.com/ardatan/graphql-tools/commit/3831a0661514c91d99971052f983552556880402>
- PACKAGE: <https://github.com/ardatan/graphql-tools>
- WEB: <https://github.com/ardatan/graphql-tools/releases/tag/@graphql-tools/executor-legacy-ws@1.1.35>
