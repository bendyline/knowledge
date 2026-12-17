---
id: "ghsa-46jr-4wx8-v453"
title: "GHSA-46jr-4wx8-v453: MCP TypeScript SDK: One HTTP request within the default size limit could exhaust server memory during validation"
aliases:
  - "GHSA-46jr-4wx8-v453"
  - "CVE-2026-111768"
order: 79738979
ghsa:
  id: "GHSA-46jr-4wx8-v453"
  severity: "HIGH"
  published: "2026-10-20T20:06:35Z"
  modified: "2026-10-20T20:06:35Z"
  ecosystems:
    - "npm"
  packages:
    - "@modelcontextprotocol/sdk"
    - "@modelcontextprotocol/server"
  cwes:
    - "CWE-770"
---

# GHSA-46jr-4wx8-v453: MCP TypeScript SDK: One HTTP request within the default size limit could exhaust server memory during validation

| Field | Value |
| --- | --- |
| Advisory | GHSA-46jr-4wx8-v453 |
| Aliases | CVE-2026-111768 |
| GitHub severity | HIGH |
| CVSS_V3 | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` |
| Weaknesses | [CWE-770](https://cwe.mitre.org/data/definitions/770.html) |
| Published | 2026-10-20T20:06:35Z |
| Modified | 2026-10-20T20:06:35Z |
| Reviewed by GitHub | 2026-10-20T20:06:35Z |
| Published by NVD | null |
| GitHub reviewed | true |
| OSV schema | 1.4.0 |

## Affected packages

Ranges list OSV events: a version is affected from each "introduced" version up to (not including) the next "fixed" version, or through "last_affected".

| Ecosystem | Package | Affected ranges | Last known affected |
| --- | --- | --- | --- |
| npm | @modelcontextprotocol/sdk | introduced 1.3.0, fixed 1.32.0 |  |
| npm | @modelcontextprotocol/server | introduced 2.0.0, fixed 2.3.0 |  |

## Details

##### Summary
In affected versions, servers put no limit on how many array elements and object keys they validated in one request. One HTTP request within the default 4 MiB size limit could exhaust the server's memory, and the process aborted with `JavaScript heap out of memory`.

No credentials are needed, unless you authenticate requests before they reach the SDK.

##### Am I affected?
Yes, if clients you do not fully trust can reach your server over HTTP. The risk is highest for `McpServer` tools whose input contains an array or a record. stdio-only servers are not affected.

Affected versions:

- `@modelcontextprotocol/sdk` 1.3.0 through 1.31.0
- `@modelcontextprotocol/server` 2.0.0 through 2.2.0

##### Fix
Upgrade to:

- 1.x: `@modelcontextprotocol/sdk` 1.32.0 or later
- 2.x: `@modelcontextprotocol/server` 2.3.0 or later

**Upgrading alone changes nothing.** The patched versions add an `McpServer` option, `maxToolInputElements`, that is off by default. Make both of these changes:

1. Set `maxToolInputElements` just above the largest input your tools need, for example `new McpServer(info, { maxToolInputElements: 10_000 })`. It counts array elements and object keys in a call's arguments. A call over the limit gets an `isError: true` result.
2. Lower the request size limit to what your tools need. The option covers tool arguments only, and the size limit covers everything else. Set `maxRequestBodySize` on the transport or `createMcpHandler()`. If you parse the body yourself, for example with `express.json()` or Fastify, set that parser's limit.

If you cannot upgrade yet, make the second change. `maxRequestBodySize` needs `@modelcontextprotocol/sdk` 1.30.1 or `@modelcontextprotocol/server` 2.1.0. Below that, use a reverse proxy.

## References

- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-46jr-4wx8-v453>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/pull/2926>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/pull/2927>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/commit/6d8dbc6cb590edf766fcb66b636ca6b654e99c37>
- WEB: <https://github.com/modelcontextprotocol/typescript-sdk/commit/fd26801b3b387742fe24a90ed4b275dd6072209f>
- PACKAGE: <https://github.com/modelcontextprotocol/typescript-sdk>
