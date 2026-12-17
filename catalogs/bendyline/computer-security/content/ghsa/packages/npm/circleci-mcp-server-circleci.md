---
id: "ghsa-package-npm-circleci-mcp-server-circleci"
title: "@circleci/mcp-server-circleci"
aliases:
  - "npm/@circleci/mcp-server-circleci"
  - "@circleci/mcp-server-circleci (npm)"
  - "pkg:npm/@circleci/mcp-server-circleci"
ghsaPackage:
  ecosystem: "npm"
  name: "@circleci/mcp-server-circleci"
  advisories: 5
  critical: 3
  high: 1
  moderate: 1
  latest: "2026-12-11"
---

# @circleci/mcp-server-circleci

Security advisories reviewed by GitHub for the npm package @circleci/mcp-server-circleci: 5 advisories (3 critical, 1 high, 1 moderate), most recently published 2026-12-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40circleci%2Fmcp-server-circleci>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xv5j-cwgj-22r4](../../2026/12/GHSA-xv5j-cwgj-22r4.md) (CVE-2026-95858) | CRITICAL | CircleCI MCP Server: Remote transport serves to unauthenticated non-browser clients when request auth is disabled (Host/Origin bypass) | introduced 0.16.1, fixed 0.19.2 | 0.19.2 | 2026-12-11 |
| [GHSA-4pxc-9x5p-39fc](../../2026/12/GHSA-4pxc-9x5p-39fc.md) (CVE-2026-95857) | HIGH | CircleCI MCP Server: Path Traversal / Arbitrary File Write | introduced 0, fixed 0.19.1 | 0.19.1 | 2026-12-11 |
| [GHSA-m9x7-h9px-p447](../../2026/12/GHSA-m9x7-h9px-p447.md) (CVE-2026-95856) | CRITICAL | CircleCI MCP Server: Unauthenticated command injection in run_evaluation_tests leads to RCE in the CircleCI runner | introduced 0, fixed 0.16.1 | 0.16.1 | 2026-12-09 |
| [GHSA-jwj7-74jh-p5c4](../../2026/12/GHSA-jwj7-74jh-p5c4.md) (CVE-2026-95855) | CRITICAL | CircleCI MCP Server: DNS rebinding allows invocation of MCP tools using the server-held PAT | introduced 0, fixed 0.17.0 | 0.17.0 | 2026-12-09 |
| [GHSA-8xjg-jpfh-5257](https://github.com/advisories/GHSA-8xjg-jpfh-5257) (CVE-2026-95854) | MODERATE | CircleCI MCP Server: Missing destructiveHint annotations on destructive MCP tools | introduced 0, fixed 0.18.0 | 0.18.0 | 2026-12-09 |
