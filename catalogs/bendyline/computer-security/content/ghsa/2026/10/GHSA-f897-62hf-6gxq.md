---
id: "ghsa-f897-62hf-6gxq"
title: "GHSA-f897-62hf-6gxq: MCP TypeScript SDK: HTTP server transports and handlers did not limit request body size or JSON-RPC batch length"
aliases:
  - "GHSA-f897-62hf-6gxq"
order: 79738972
ghsa:
  id: "GHSA-f897-62hf-6gxq"
  severity: "HIGH"
  published: "2026-10-27T19:02:00Z"
  modified: "2026-10-27T19:02:00Z"
  ecosystems:
    - "npm"
  packages:
    - "@modelcontextprotocol/sdk"
    - "@modelcontextprotocol/server"
    - "@modelcontextprotocol/node"
    - "@modelcontextprotocol/hono"
  cwes:
    - "CWE-770"
---

# GHSA-f897-62hf-6gxq: MCP TypeScript SDK: HTTP server transports and handlers did not limit request body size or JSON-RPC batch length

| Field | Value |
| --- | --- |
| Advisory | GHSA-f897-62hf-6gxq |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-27T19:02:00Z |
| Modified | 2026-10-27T19:02:00Z |
| Reviewed by GitHub | 2026-10-27T19:02:00Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @modelcontextprotocol/sdk | introduced 1.10.0, fixed 1.30.1 |  |
| npm | @modelcontextprotocol/server | introduced 2.0.0, fixed 2.1.0 |  |
| npm | @modelcontextprotocol/node | introduced 2.0.0, fixed 2.1.0 |  |
| npm | @modelcontextprotocol/hono | introduced 2.0.0, fixed 2.0.1 |  |

## Details

##### Summary
In affected versions, MCP servers reachable over HTTP put no limit on the size of a POST body or on the number of messages in a JSON-RPC batch. Large requests could exhaust the server's memory, and one long batch could block it from serving anyone else. No credentials were needed, unless your application authenticates requests before they reach the SDK.

##### Am I affected?
Yes, if clients you do not fully trust can reach your server over Streamable HTTP. A body parser such as `express.json()` does not protect you, because it does not limit batch length. Servers that only use stdio are not affected.

Affected versions:

- `@modelcontextprotocol/sdk` 1.10.0 through 1.30.0
- `@modelcontextprotocol/server` 2.0.0
- `@modelcontextprotocol/node` 2.0.0
- `@modelcontextprotocol/hono` 2.0.0

##### Fix
Upgrade to:

- 1.x: `@modelcontextprotocol/sdk` 1.30.1 or later
- 2.x: `@modelcontextprotocol/server` 2.1.0, `@modelcontextprotocol/node` 2.1.0 and `@modelcontextprotocol/hono` 2.0.1 or later. Upgrade every one you have installed.

Bodies over 4 MiB now get `413`, and batches over 100 messages get `400`. If your clients send larger bodies, raise the new `maxRequestBodySize` option.

If you cannot upgrade yet, cap request body size in a reverse proxy.

## References

- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-f897-62hf-6gxq>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/pull/2698>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/pull/2717>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/commit/7b781ed4e25355a25d15974f3c76de81299694ed>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/commit/a9f6eb709b85459d01e8f2a9e881fef2621756c1>
- PACKAGE: <https://github.com/modelcontextprotocol/typescript-sdk>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.30.1>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/@modelcontextprotocol/hono@2.0.1>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/@modelcontextprotocol/node@2.1.0>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/@modelcontextprotocol/server@2.1.0>

## Additional data

- **aliases**: (none)
