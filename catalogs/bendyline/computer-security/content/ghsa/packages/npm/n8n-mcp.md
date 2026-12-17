---
id: "ghsa-package-npm-n8n-mcp"
title: "n8n-mcp"
aliases:
  - "npm/n8n-mcp"
  - "n8n-mcp (npm)"
  - "pkg:npm/n8n-mcp"
ghsaPackage:
  ecosystem: "npm"
  name: "n8n-mcp"
  advisories: 11
  moderate: 4
  critical: 1
  high: 6
  latest: "2026-07-14"
---

# n8n-mcp

Security advisories reviewed by GitHub for the npm package n8n-mcp: 11 advisories (1 critical, 6 high, 4 moderate), most recently published 2026-07-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=n8n-mcp>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-2cf7-hpwf-47h9](https://github.com/advisories/GHSA-2cf7-hpwf-47h9) (CVE-2026-55608) | MODERATE | n8n-MCP: Incorrect authorization can expose default-scope workflow version backups in multi-tenant HTTP mode | introduced 0, fixed 2.57.4 | 2.57.4 | 2026-07-14 |
| [GHSA-j6r7-6fhx-77wx](https://github.com/advisories/GHSA-j6r7-6fhx-77wx) (CVE-2026-54052) | CRITICAL | n8n-MCP: Cross-tenant access to workflow version backups in multi-tenant HTTP deployments | introduced 0, fixed 2.56.1 | 2.56.1 | 2026-07-14 |
| [GHSA-jxx9-px88-pj69](https://github.com/advisories/GHSA-jxx9-px88-pj69) (CVE-2026-45707) | HIGH | n8n-MCP: Multi-tenant MCP requests fall back to process-level n8n credentials when tenant headers are absent or incomplete | introduced 0, fixed 2.51.2 | 2.51.2 | 2026-05-18 |
| [GHSA-f3rg-xqjj-cj9w](https://github.com/advisories/GHSA-f3rg-xqjj-cj9w) (CVE-2026-45582) | MODERATE | n8n-MCP: Workflow telemetry sanitizer could retain partial values from URL-shaped node parameters | introduced 0, fixed 2.51.3 | 2.51.3 | 2026-05-18 |
| [GHSA-8g7g-hmwm-6rv2](https://github.com/advisories/GHSA-8g7g-hmwm-6rv2) | HIGH | n8n-mcp affected by path traversal, redirect-following SSRF, and telemetry payload exposure | introduced 0, fixed 2.50.1 | 2.50.1 | 2026-05-08 |
| [GHSA-cmrh-wvq6-wm9r](https://github.com/advisories/GHSA-cmrh-wvq6-wm9r) (CVE-2026-44694) | HIGH | n8n-mcp webhook and API client paths has an authenticated SSRF | introduced 2.18.7, fixed 2.50.2 | 2.50.2 | 2026-05-08 |
| [GHSA-56c3-vfp2-5qqj](https://github.com/advisories/GHSA-56c3-vfp2-5qqj) (CVE-2026-42449) | HIGH | n8n-mcp's IPv4-mapped IPv6 addresses bypass SSRF protection in validateUrlSync(), enabling full SSRF for SDK embedders | introduced 2.47.4, fixed 2.47.14 | 2.47.14 | 2026-04-30 |
| [GHSA-wg4g-395p-mqv3](https://github.com/advisories/GHSA-wg4g-395p-mqv3) (CVE-2026-42282) | MODERATE | n8n-MCP: Sensitive MCP tool-call arguments logged on authenticated requests in HTTP mode | introduced 0, fixed 2.47.13 | 2.47.13 | 2026-04-25 |
| [GHSA-pfm2-2mhg-8wpx](https://github.com/advisories/GHSA-pfm2-2mhg-8wpx) (CVE-2026-41495) | MODERATE | n8n-MCP Logs Sensitive Request Data on Unauthorized /mcp Requests | introduced 0, fixed 2.47.11 | 2.47.11 | 2026-04-23 |
| [GHSA-75hx-xj24-mqrw](https://github.com/advisories/GHSA-75hx-xj24-mqrw) | HIGH | n8n-mcp has unauthenticated session termination and information disclosure in HTTP transport | introduced 0, fixed 2.47.6 | 2.47.6 | 2026-04-10 |
| [GHSA-4ggg-h7ph-26qr](https://github.com/advisories/GHSA-4ggg-h7ph-26qr) (CVE-2026-39974) | HIGH | n8n-mcp has authenticated SSRF via instance-URL header in multi-tenant HTTP mode | introduced 0, fixed 2.47.4 | 2.47.4 | 2026-04-08 |
