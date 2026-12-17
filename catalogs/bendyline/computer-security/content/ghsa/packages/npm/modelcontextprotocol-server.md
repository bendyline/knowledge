---
id: "ghsa-package-npm-modelcontextprotocol-server"
title: "@modelcontextprotocol/server"
aliases:
  - "npm/@modelcontextprotocol/server"
  - "@modelcontextprotocol/server (npm)"
  - "pkg:npm/@modelcontextprotocol/server"
ghsaPackage:
  ecosystem: "npm"
  name: "@modelcontextprotocol/server"
  advisories: 4
  high: 3
  moderate: 1
  latest: "2026-10-27"
---

# @modelcontextprotocol/server

Security advisories reviewed by GitHub for the npm package @modelcontextprotocol/server: 4 advisories (3 high, 1 moderate), most recently published 2026-10-27. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40modelcontextprotocol%2Fserver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f897-62hf-6gxq](../../2026/10/GHSA-f897-62hf-6gxq.md) | HIGH | MCP TypeScript SDK: HTTP server transports and handlers did not limit request body size or JSON-RPC batch length | introduced 2.0.0, fixed 2.1.0 | 2.1.0 | 2026-10-27 |
| [GHSA-jm63-cq47-j5jp](../../2026/10/GHSA-jm63-cq47-j5jp.md) (CVE-2026-111770) | HIGH | MCP TypeScript server SDK: Shared transport or server instances delivered one HTTP client's messages to another | introduced 2.0.0, fixed 2.3.0 | 2.3.0 | 2026-10-20 |
| [GHSA-46jr-4wx8-v453](../../2026/10/GHSA-46jr-4wx8-v453.md) (CVE-2026-111768) | HIGH | MCP TypeScript SDK: One HTTP request within the default size limit could exhaust server memory during validation | introduced 2.0.0, fixed 2.3.0 | 2.3.0 | 2026-10-20 |
| [GHSA-rvq5-wwqv-78pq](https://github.com/advisories/GHSA-rvq5-wwqv-78pq) (CVE-2026-111771) | MODERATE | MCP TypeScript SDK: Server bearer authentication accepted tokens issued for another service | introduced 2.0.0, fixed 2.3.0 | 2.3.0 | 2026-10-20 |
