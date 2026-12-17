---
id: "ghsa-package-npm-aborruso-ckan-mcp-server"
title: "@aborruso/ckan-mcp-server"
aliases:
  - "npm/@aborruso/ckan-mcp-server"
  - "@aborruso/ckan-mcp-server (npm)"
  - "pkg:npm/@aborruso/ckan-mcp-server"
ghsaPackage:
  ecosystem: "npm"
  name: "@aborruso/ckan-mcp-server"
  advisories: 7
  low: 2
  moderate: 5
  latest: "2026-10-16"
---

# @aborruso/ckan-mcp-server

Security advisories reviewed by GitHub for the npm package @aborruso/ckan-mcp-server: 7 advisories (5 moderate, 2 low), most recently published 2026-10-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40aborruso%2Fckan-mcp-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vqff-r82h-9crc](https://github.com/advisories/GHSA-vqff-r82h-9crc) (CVE-2026-76894) | LOW | ckan-mcp-server: DataStore Table UI resource does not validate postMessage origin (in) and posts to targetOrigin "\*" (out) | introduced 0, fixed 0.4.112 | 0.4.112 | 2026-10-16 |
| [GHSA-798p-78g2-v556](https://github.com/advisories/GHSA-798p-78g2-v556) (CVE-2026-61612) | MODERATE | @aborruso/ckan-mcp-server has SSRF via DNS-name → internal IP — incomplete fix of CVE-2026-53509 | introduced 0, fixed 0.4.108 | 0.4.108 | 2026-09-22 |
| [GHSA-78x9-fhhx-v2g6](https://github.com/advisories/GHSA-78x9-fhhx-v2g6) (CVE-2026-73846) | MODERATE | CKAN MCP Server: Cache-key canonicalization collision enables cache confusion / poisoning | introduced 0, fixed 0.4.112 | 0.4.112 | 2026-09-03 |
| [GHSA-6f9w-9hf2-5rg3](https://github.com/advisories/GHSA-6f9w-9hf2-5rg3) (CVE-2026-73844) | LOW | CKAN MCP Server: Information disclosure via verbose error reflection | introduced 0, fixed 0.4.112 | 0.4.112 | 2026-09-03 |
| [GHSA-83x6-42hr-jc76](https://github.com/advisories/GHSA-83x6-42hr-jc76) (CVE-2026-73845) | MODERATE | CKAN MCP Server: MQA server allowlist bypass via unanchored regex (\`isValidMqaServer\`) | introduced 0, fixed 0.4.112 | 0.4.112 | 2026-09-02 |
| [GHSA-g84h-j7jj-x32p](https://github.com/advisories/GHSA-g84h-j7jj-x32p) (CVE-2026-53509) | MODERATE | @aborruso/ckan-mcp-server: SSRF via base_url allows access to internal networks (Potential fix bypass of CVE-2026-33060) | introduced 0, fixed 0.4.106 | 0.4.106 | 2026-07-07 |
| [GHSA-3xm7-qw7j-qc8v](https://github.com/advisories/GHSA-3xm7-qw7j-qc8v) (CVE-2026-33060) | MODERATE | SSRF in @aborruso/ckan-mcp-server via base_url allows access to internal networks | introduced 0, fixed 0.4.85 | 0.4.85 | 2026-03-18 |
