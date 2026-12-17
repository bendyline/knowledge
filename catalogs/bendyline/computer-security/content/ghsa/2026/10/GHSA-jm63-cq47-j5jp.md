---
id: "ghsa-jm63-cq47-j5jp"
title: "GHSA-jm63-cq47-j5jp: MCP  TypeScript server SDK: Shared transport or server instances delivered one HTTP client's messages to another"
aliases:
  - "GHSA-jm63-cq47-j5jp"
  - "CVE-2026-111770"
order: 79738979
ghsa:
  id: "GHSA-jm63-cq47-j5jp"
  severity: "HIGH"
  published: "2026-10-20T20:07:29Z"
  modified: "2026-10-20T20:07:29Z"
  ecosystems:
    - "npm"
  packages:
    - "@modelcontextprotocol/server"
  cwes:
    - "CWE-362"
---

# GHSA-jm63-cq47-j5jp: MCP  TypeScript server SDK: Shared transport or server instances delivered one HTTP client's messages to another

| Field | Value |
| --- | --- |
| Advisory | GHSA-jm63-cq47-j5jp |
| Aliases | CVE-2026-111770 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:L/A:H` |
| Weaknesses | [CWE-362](https://cwe.mitre.org/data/definitions/362.html) |
| Published | 2026-10-20T20:07:29Z |
| Modified | 2026-10-20T20:07:29Z |
| Reviewed by GitHub | 2026-10-20T20:07:29Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @modelcontextprotocol/server | introduced 2.0.0, fixed 2.3.0 |  |

## Details

##### Summary
In affected versions, an MCP server reached over HTTP could deliver one client's responses and notifications to another client. This happened when clients shared one stateless transport, or one `McpServer` or `Server` instance.

Messages were matched to a connection by JSON-RPC `id` alone. SDK clients number requests from 0, so ids collide in normal use.

##### Am I affected?
Yes, if more than one client can reach your HTTP endpoint and your code creates the transport or the server once at startup, instead of once per request or per session. Until this release, the README examples of `@modelcontextprotocol/hono`, `express`, `fastify` and `node` showed that pattern.

Affected versions: `@modelcontextprotocol/server` 2.0.0 through 2.2.0.

Not affected:

- `createMcpHandler()` with a factory that builds a new server on every call
- stdio servers
- `@modelcontextprotocol/sdk` 1.26.0 and later

##### Fix
Upgrade to `@modelcontextprotocol/server` 2.3.0 or later.

**You also need to change your code.** The SDK now refuses to be shared, so an affected app fails requests after upgrading: a second `connect()` rejects with `ALREADY_CONNECTED`, and a stateless transport rejects its second request.

Change to one of these:

- **`createMcpHandler()`:** pass a factory that builds a new `McpServer` on every call.
- **Per request:** build a new `McpServer` and a new transport inside the request handler.
- **Per session:** set `sessionIdGenerator` and keep one `McpServer` and one transport per session.

If you cannot upgrade yet, the same change fixes affected versions.

## References

- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-jm63-cq47-j5jp>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/pull/2918>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/commit/84804c22e45a662675a198f853b7f00063838a8d>
- PACKAGE: <https://github.com/modelcontextprotocol/typescript-sdk>
