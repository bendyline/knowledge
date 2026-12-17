---
id: "ghsa-package-npm-zereight-mcp-gitlab"
title: "@zereight/mcp-gitlab"
aliases:
  - "npm/@zereight/mcp-gitlab"
  - "@zereight/mcp-gitlab (npm)"
  - "pkg:npm/@zereight/mcp-gitlab"
ghsaPackage:
  ecosystem: "npm"
  name: "@zereight/mcp-gitlab"
  advisories: 5
  moderate: 1
  critical: 3
  high: 1
  latest: "2026-12-01"
---

# @zereight/mcp-gitlab

Security advisories reviewed by GitHub for the npm package @zereight/mcp-gitlab: 5 advisories (3 critical, 1 high, 1 moderate), most recently published 2026-12-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40zereight%2Fmcp-gitlab>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5xhm-p3jx-2fmc](https://github.com/advisories/GHSA-5xhm-p3jx-2fmc) (CVE-2026-137187) | MODERATE | @zereight/mcp-gitlab gitlab_api_request: Project allowlist is silently skipped for any GitLab API path that has no parseable project ID | introduced 2.2.5, fixed 2.3.7 | 2.3.7 | 2026-12-01 |
| [GHSA-cv3r-c5h8-f4g5](https://github.com/advisories/GHSA-cv3r-c5h8-f4g5) (CVE-2026-61560) | CRITICAL | @zereight/mcp-gitlab: Unauthenticated arbitrary file read via \`upload_markdown\` enables PAT exfiltration and full account takeover | introduced 0, fixed 2.1.27 | 2.1.27 | 2026-09-16 |
| [GHSA-2h44-8472-frjj](https://github.com/advisories/GHSA-2h44-8472-frjj) (CVE-2026-61559) | CRITICAL | @zereight/mcp-gitlab Vulnerable to Server-Side Request Forgery | introduced 0.0.1, fixed 2.1.27 | 2.1.27 | 2026-09-15 |
| [GHSA-vmp7-252j-cwp7](https://github.com/advisories/GHSA-vmp7-252j-cwp7) (CVE-2026-61568) | CRITICAL | @zereight/mcp-gitlab: DNS rebinding reaches local Streamable HTTP MCP transport | introduced 0, fixed 2.1.30 | 2.1.30 | 2026-09-15 |
| [GHSA-5648-rgj9-v224](https://github.com/advisories/GHSA-5648-rgj9-v224) | HIGH | @zereight/mcp-gitlab has multiple safety-control bypasses: execute_graphql read-only + allow-list bypass, unauthenticated transports, session-exhaustion DoS | introduced 0, fixed 2.1.30 | 2.1.30 | 2026-09-15 |
