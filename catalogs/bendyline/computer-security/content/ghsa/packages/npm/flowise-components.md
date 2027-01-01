---
id: "ghsa-package-npm-flowise-components"
title: "flowise-components"
aliases:
  - "npm/flowise-components"
  - "flowise-components (npm)"
  - "pkg:npm/flowise-components"
ghsaPackage:
  ecosystem: "npm"
  name: "flowise-components"
  advisories: 33
  critical: 17
  high: 12
  moderate: 4
  latest: "2026-10-07"
---

# flowise-components

Security advisories reviewed by GitHub for the npm package flowise-components: 33 advisories (17 critical, 12 high, 4 moderate), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=flowise-components>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w7x8-q2gp-5cgg](../../2026/10/GHSA-w7x8-q2gp-5cgg.md) (CVE-2026-73487) | CRITICAL | Flowise Prompt Injection to RCE and SSRF via CSV/Airtable Agent Python Validator Bypass | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-10-07 |
| [GHSA-9gvv-qjj3-2p6g](../../2026/10/GHSA-9gvv-qjj3-2p6g.md) (CVE-2026-73483) | CRITICAL | Flowise NodeVM sandbox escape via puppeteer allowlist - authenticated RCE and arbitrary file read via Chromium | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-10-07 |
| [GHSA-6j9g-8fxc-25hq](https://github.com/advisories/GHSA-6j9g-8fxc-25hq) (withdrawn) | CRITICAL | Duplicate Advisory: Flowise contains an unauthenticated sandbox escape | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-13 |
| [GHSA-5xvg-pmgg-3mxr](https://github.com/advisories/GHSA-5xvg-pmgg-3mxr) (CVE-2026-70477) | CRITICAL | Flowise: CSV Agent Prompt Injection Remote Code Execution Vulnerability | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-4j8x-x6v7-w9rq](https://github.com/advisories/GHSA-4j8x-x6v7-w9rq) (CVE-2026-69264) | CRITICAL | Flowise: RCE via CSVAgent csvFile data URI base64 segment is interpolated into Python source without validation | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-88pr-878c-24wf](https://github.com/advisories/GHSA-88pr-878c-24wf) | HIGH | Flowise: Authenticated arbitrary file write in the \`S3 Directory\` document loader via unsanitized S3 object keys | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-52fh-8v99-63c2](https://github.com/advisories/GHSA-52fh-8v99-63c2) (CVE-2026-70470) | CRITICAL | Flowise: Pyodide validator Unicode homoglyph bypass leads to RCE | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-xc48-889x-5qmw](https://github.com/advisories/GHSA-xc48-889x-5qmw) (CVE-2026-69263) | HIGH | Flowise: CVE-2025-8943 Patch Bypass: npm_config_yes bypasses MCP environment variable blocklist (Unauthenticated RCE) | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-x3hf-7cj6-3r4m](https://github.com/advisories/GHSA-x3hf-7cj6-3r4m) (CVE-2026-69259) | CRITICAL | Flowise RCE via SQLite Record Manager Node | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-x6vm-w76m-8j7g](https://github.com/advisories/GHSA-x6vm-w76m-8j7g) (CVE-2026-69256) | CRITICAL | Flowise: Remote Code Execution Vulnerability in CSVAgent | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-vmv7-4m6c-3cg5](https://github.com/advisories/GHSA-vmv7-4m6c-3cg5) (CVE-2026-69255) | CRITICAL | Flowise: CSV Agent Remote Code Execution via Pyodide Code Injection — Root Shell Verified | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-3769-jgqc-cxm7](https://github.com/advisories/GHSA-3769-jgqc-cxm7) (CVE-2026-69254) | CRITICAL | Flowise: RCE via NodeVM Sandbox Escape in executeJavaScriptCode() nodeVMOptions Override | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-wg86-r78f-74mp](https://github.com/advisories/GHSA-wg86-r78f-74mp) (CVE-2026-69253) | CRITICAL | Flowise Sandbox Escape to RCE | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-g32j-mmxr-gfq5](https://github.com/advisories/GHSA-g32j-mmxr-gfq5) (CVE-2026-69251) | CRITICAL | Flowise RCE via TypeORM DataSource | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-g8g5-48h4-5r8h](https://github.com/advisories/GHSA-g8g5-48h4-5r8h) (withdrawn) | MODERATE | Duplicate Advisory: Flowise has path traversal in vector store \`basePath' | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-08 |
| [GHSA-m99r-2hxc-cp3q](https://github.com/advisories/GHSA-m99r-2hxc-cp3q) | HIGH | Flowise has an MCP Security Bypass that Enables RCE | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-3hjv-c53m-58jj](https://github.com/advisories/GHSA-3hjv-c53m-58jj) (CVE-2026-41264) | CRITICAL | Flowise: CSV Agent Prompt Injection Remote Code Execution Vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-21 |
| [GHSA-v38x-c887-992f](https://github.com/advisories/GHSA-v38x-c887-992f) (CVE-2026-41265) | CRITICAL | Flowise: Airtable_Agent Code Injection Remote Code Execution Vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-18 |
| [GHSA-28g4-38q8-3cwc](https://github.com/advisories/GHSA-28g4-38q8-3cwc) (CVE-2026-41274) | HIGH | Flowise: Cypher Injection in GraphCypherQAChain | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-6r77-hqx7-7vw8](https://github.com/advisories/GHSA-6r77-hqx7-7vw8) (CVE-2026-41271) | HIGH | Flowise: APIChain Prompt Injection SSRF in GET/POST API Chains | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-2x8m-83vc-6wv4](https://github.com/advisories/GHSA-2x8m-83vc-6wv4) (CVE-2026-41272) | HIGH | Flowise: SSRF Protection Bypass (TOCTOU & Default Insecure) | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-xhmj-rg95-44hv](https://github.com/advisories/GHSA-xhmj-rg95-44hv) (CVE-2026-41270) | HIGH | Flowise: SSRF Protection Bypass via Unprotected Built-in HTTP Modules in Custom Function Sandbox | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-cvrr-qhgw-2mm6](https://github.com/advisories/GHSA-cvrr-qhgw-2mm6) (CVE-2026-41268) | HIGH | Flowise: Parameter Override Bypass Remote Command Execution | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-9wc7-mj3f-74xv](https://github.com/advisories/GHSA-9wc7-mj3f-74xv) (CVE-2026-41137) | CRITICAL | Flowise: Code Injection in CSVAgent leads to Authenticated RCE | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-f228-chmx-v6j6](https://github.com/advisories/GHSA-f228-chmx-v6j6) (CVE-2026-41138) | HIGH | Flowise: Remote code execution vulnerability in AirtableAgent.ts caused by lack of input verification when using \`Pandas\`. | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-9hrv-gvrv-6gf2](https://github.com/advisories/GHSA-9hrv-gvrv-6gf2) (CVE-2026-56275) | MODERATE | Flowise Execute Flow function has an SSRF vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-qqvm-66q4-vf5c](https://github.com/advisories/GHSA-qqvm-66q4-vf5c) (CVE-2026-43995) | MODERATE | Flowise: SSRF Protection Bypass via Direct node-fetch / axios Usage (Patch Enforcement Failure) | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-w6v6-49gh-mc9w](https://github.com/advisories/GHSA-w6v6-49gh-mc9w) (CVE-2026-56273) | MODERATE | Flowise: Path Traversal in Vector Store basePath | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-c9gw-hvqq-f33r](https://github.com/advisories/GHSA-c9gw-hvqq-f33r) (CVE-2026-40933) | CRITICAL | Flowise: Authenticated RCE Via MCP Adapters | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-fvcw-9w9r-pxc7](https://github.com/advisories/GHSA-fvcw-9w9r-pxc7) (CVE-2026-31829) | HIGH | Flowise affected by Server-Side Request Forgery (SSRF) in HTTP Node Leading to Internal Network Access | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-11 |
| [GHSA-j44m-5v8f-gc9c](https://github.com/advisories/GHSA-j44m-5v8f-gc9c) | HIGH | Flowise is vulnerable to arbitrary file exposure through its ReadFileTool | introduced 0, fixed 3.0.8 | 3.0.8 | 2025-10-10 |
| [GHSA-jv9m-vf54-chjj](https://github.com/advisories/GHSA-jv9m-vf54-chjj) (CVE-2025-61913) | CRITICAL | Flowise is vulnerable to arbitrary file write through its WriteFileTool | introduced 0, fixed 3.0.8 | 3.0.8 | 2025-10-09 |
| [GHSA-gjx9-wg9x-7gvp](https://github.com/advisories/GHSA-gjx9-wg9x-7gvp) (CVE-2025-29189) | HIGH | Flowise Vulnerable to SQL Injection via \`tableName\` Parameter | introduced 0, fixed 2.2.4 | 2.2.4 | 2025-04-09 |
