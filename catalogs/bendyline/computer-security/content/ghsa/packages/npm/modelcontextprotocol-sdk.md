---
id: "ghsa-package-npm-modelcontextprotocol-sdk"
title: "@modelcontextprotocol/sdk"
aliases:
  - "npm/@modelcontextprotocol/sdk"
  - "@modelcontextprotocol/sdk (npm)"
  - "pkg:npm/@modelcontextprotocol/sdk"
ghsaPackage:
  ecosystem: "npm"
  name: "@modelcontextprotocol/sdk"
  advisories: 9
  high: 7
  moderate: 2
  latest: "2026-10-27"
---

# @modelcontextprotocol/sdk

Security advisories reviewed by GitHub for the npm package @modelcontextprotocol/sdk: 9 advisories (7 high, 2 moderate), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40modelcontextprotocol%2Fsdk>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f897-62hf-6gxq](../../2026/10/GHSA-f897-62hf-6gxq.md) | HIGH | MCP TypeScript SDK: HTTP server transports and handlers did not limit request body size or JSON-RPC batch length | introduced 1.10.0, fixed 1.30.1 | 1.30.1 | 2026-10-27 |
| [GHSA-46jr-4wx8-v453](../../2026/10/GHSA-46jr-4wx8-v453.md) (CVE-2026-111768) | HIGH | MCP TypeScript SDK: One HTTP request within the default size limit could exhaust server memory during validation | introduced 1.3.0, fixed 1.32.0 | 1.32.0 | 2026-10-20 |
| [GHSA-rvq5-wwqv-78pq](https://github.com/advisories/GHSA-rvq5-wwqv-78pq) (CVE-2026-111771) | MODERATE | MCP TypeScript SDK: Server bearer authentication accepted tokens issued for another service | introduced 1.6.0, fixed 1.32.0 | 1.32.0 | 2026-10-20 |
| [GHSA-22jm-h49p-29qw](../../2026/10/GHSA-22jm-h49p-29qw.md) (CVE-2026-111767) | HIGH | MCP TypeScript SDK: Experimental tasks were not tied to the session that created them | introduced 1.24.0, fixed 1.32.0 | 1.32.0 | 2026-10-20 |
| [GHSA-6prh-2h8m-c8cw](https://github.com/advisories/GHSA-6prh-2h8m-c8cw) (CVE-2026-111769) | MODERATE | MCP TypeScript client SDK: HTTP client transports and OAuth requests followed cross-origin redirects and re-sent custom headers and request bodies | introduced 0, fixed 1.32.0 | 1.32.0 | 2026-10-20 |
| [GHSA-6qxp-vccf-f47h](../../2026/10/GHSA-6qxp-vccf-f47h.md) (CVE-2026-104850) | HIGH | MCP TypeScript SDK: OAuth client could send credentials to an authorization server chosen by the MCP server | introduced 1.12.0, fixed 1.31.0 | 1.31.0 | 2026-10-06 |
| [GHSA-345p-7cg4-v4c7](https://github.com/advisories/GHSA-345p-7cg4-v4c7) (CVE-2026-25536) | HIGH | @modelcontextprotocol/sdk has cross-client data leak via shared server/transport instance reuse | introduced 1.10.0, fixed 1.26.0 | 1.26.0 | 2026-02-04 |
| [GHSA-8r9q-7v3j-jr4g](https://github.com/advisories/GHSA-8r9q-7v3j-jr4g) (CVE-2026-0621) | HIGH | Anthropic's MCP TypeScript SDK has a ReDoS vulnerability | introduced 1.3.0, fixed 1.25.2 | 1.25.2 | 2026-01-05 |
| [GHSA-w48q-cv73-mx4w](https://github.com/advisories/GHSA-w48q-cv73-mx4w) (CVE-2025-66414) | HIGH | Model Context Protocol (MCP) TypeScript SDK does not enable DNS rebinding protection by default | introduced 0, fixed 1.24.0 | 1.24.0 | 2025-12-02 |
