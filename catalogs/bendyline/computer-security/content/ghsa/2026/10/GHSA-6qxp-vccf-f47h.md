---
id: "ghsa-6qxp-vccf-f47h"
title: "GHSA-6qxp-vccf-f47h: MCP TypeScript SDK: OAuth client could send credentials to an authorization server chosen by the MCP server"
aliases:
  - "GHSA-6qxp-vccf-f47h"
  - "CVE-2026-104850"
order: 79738993
ghsa:
  id: "GHSA-6qxp-vccf-f47h"
  severity: "HIGH"
  published: "2026-10-06T15:35:44Z"
  modified: "2026-10-06T15:35:44Z"
  ecosystems:
    - "npm"
  packages:
    - "@modelcontextprotocol/sdk"
    - "@modelcontextprotocol/client"
  cwes:
    - "CWE-345"
    - "CWE-522"
---

# GHSA-6qxp-vccf-f47h: MCP TypeScript SDK: OAuth client could send credentials to an authorization server chosen by the MCP server

| Field | Value |
| --- | --- |
| Advisory | GHSA-6qxp-vccf-f47h |
| Aliases | CVE-2026-104850 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N` |
| Weaknesses | [CWE-345](https://cwe.mitre.org/data/definitions/345.html), [CWE-522](https://cwe.mitre.org/data/definitions/522.html) |
| Published | 2026-10-06T15:35:44Z |
| Modified | 2026-10-06T15:35:44Z |
| Reviewed by GitHub | 2026-10-06T15:35:44Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @modelcontextprotocol/sdk | introduced 1.12.0, fixed 1.31.0 |  |
| npm | @modelcontextprotocol/client | introduced 2.0.0, fixed 2.2.0 |  |

## Details

##### Summary
In affected versions, the SDK's OAuth client let the MCP server decide which authorization server received the client's OAuth credentials. Credentials were not tied to the authorization server they belong to.

A malicious or compromised MCP server could name its own authorization server. With no user interaction, the client would send it:

- the `refresh_token` and `client_secret` stored from an earlier sign-in
- the `client_secret` or signed assertion configured on a bundled provider

##### Am I affected?
Yes, if both of these hold:

- your application uses the SDK's OAuth client over HTTP, through any of:
    - an `authProvider` on a transport
    - the `withOAuth()` middleware
    - direct calls to `auth()` or `fetchToken()`
- it may connect to an MCP server you do not fully trust while holding credentials for a legitimate authorization server

Affected versions:

- `@modelcontextprotocol/sdk` 1.12.0 through 1.30.1
- `@modelcontextprotocol/client` 2.0.0 through 2.1.0, only for:
    - bundled providers without `expectedIssuer`
    - credentials stored or supplied without `issuer`
    - direct calls to `fetchToken()`
    - providers that read storage back through `OAuthTokensSchema` or `OAuthClientInformationSchema`

Not affected:

- MCP servers built with the SDK
- stdio clients

##### Fix
Upgrade to:

- 1.x: `@modelcontextprotocol/sdk` 1.31.0 or later
- 2.x: `@modelcontextprotocol/client` 2.2.0 or later, and `@modelcontextprotocol/core` 2.2.0 or later if you import it directly

The client now records the authorization server as `issuer` on saved credentials and does not send them to a different one. The user signs in again, or the call throws.

In the following cases, upgrading to the patched version is not enough. You also need to make a change:

- **Bundled providers** (`ClientCredentialsProvider`, `PrivateKeyJwtProvider`, `StaticPrivateKeyJwtProvider`, `CrossAppAccessProvider`): pass `expectedIssuer`, for example `expectedIssuer: 'https://auth.example.com'`. Without it they still use whichever authorization server the MCP server names.
- **Credentials saved without `issuer`:** tokens and client information your `OAuthClientProvider` persisted (file, keychain, database) before upgrading, including everything 1.x saved before 1.31.0. They still go to whichever authorization server is named at first use. Add `issuer` to them, or clear them so users sign in again.
- **Your own `OAuthClientProvider`:** save exactly what `saveTokens()` and `saveClientInformation()` are given, including `issuer`. For pre-registered credentials, include `issuer` in what `clientInformation()` returns.

Not covered by this fix:

- a new interactive sign-in, which still goes to the authorization server the MCP server names. Only complete sign-ins for servers you trust.
- `refreshAuthorization()` and `exchangeAuthorization()` called directly
- 2.x with `skipIssuerMetadataValidation: true`

If an affected client may have connected to an untrusted MCP server, rotate its client secret or signing key and revoke its tokens.

If you cannot upgrade yet, connect OAuth clients only to MCP servers you trust. 2.0.0 and 2.1.0 already accept `expectedIssuer`.

## References

- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-6qxp-vccf-f47h>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/pull/2887>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/commit/edd12e282620ebf770d67316f19cf91d4112a1bd>
- PACKAGE: <https://github.com/modelcontextprotocol/typescript-sdk>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.2.0>
