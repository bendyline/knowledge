---
id: "ghsa-package-npm-flowise"
title: "flowise"
aliases:
  - "npm/flowise"
  - "flowise (npm)"
  - "pkg:npm/flowise"
ghsaPackage:
  ecosystem: "npm"
  name: "flowise"
  advisories: 126
  critical: 37
  high: 64
  moderate: 25
  latest: "2026-10-07"
---

# flowise

Security advisories reviewed by GitHub for the npm package flowise: 126 advisories (37 critical, 64 high, 25 moderate), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=flowise>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-w7x8-q2gp-5cgg](../../2026/10/GHSA-w7x8-q2gp-5cgg.md) (CVE-2026-73487) | CRITICAL | Flowise Prompt Injection to RCE and SSRF via CSV/Airtable Agent Python Validator Bypass | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-10-07 |
| [GHSA-9gvv-qjj3-2p6g](../../2026/10/GHSA-9gvv-qjj3-2p6g.md) (CVE-2026-73483) | CRITICAL | Flowise NodeVM sandbox escape via puppeteer allowlist - authenticated RCE and arbitrary file read via Chromium | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-10-07 |
| [GHSA-mgrx-3hqw-485h](https://github.com/advisories/GHSA-mgrx-3hqw-485h) (withdrawn) | CRITICAL | Duplicate Advisory: INVITED users auto-promoted via SSO email match (invite-token bypass) | introduced 0, last_affected 3.1.4 |  | 2026-09-26 |
| [GHSA-6j9g-8fxc-25hq](https://github.com/advisories/GHSA-6j9g-8fxc-25hq) (withdrawn) | CRITICAL | Duplicate Advisory: Flowise contains an unauthenticated sandbox escape | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-13 |
| [GHSA-qgvm-j2hm-6m38](https://github.com/advisories/GHSA-qgvm-j2hm-6m38) (CVE-2026-70478) | CRITICAL | Flowise: Unauthenticated OAuth2 token refresh endpoint returns access tokens — enables token theft for any connected service | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-5xvg-pmgg-3mxr](https://github.com/advisories/GHSA-5xvg-pmgg-3mxr) (CVE-2026-70477) | CRITICAL | Flowise: CSV Agent Prompt Injection Remote Code Execution Vulnerability | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-gmmw-qg98-6j6p](https://github.com/advisories/GHSA-gmmw-qg98-6j6p) (CVE-2026-70476) | HIGH | Flowise: Broken Access Control in Stripe Subscription Endpoints Allows Cross-Tenant Billing Manipulation | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-8gj2-2cvc-6xx7](https://github.com/advisories/GHSA-8gj2-2cvc-6xx7) | MODERATE | Flowise: Unauthenticated Credential Abuse via Text-to-Speech Endpoint Allows Unauthorized Use of Private Chatflow TTS Credentials | introduced 0, fixed 3.1.4 | 3.1.4 | 2026-08-04 |
| [GHSA-fm2f-4339-4p2f](https://github.com/advisories/GHSA-fm2f-4339-4p2f) (CVE-2026-70475) | HIGH | Flowise: Missing Authorization on Execution Update Endpoint | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-wch5-xp77-fxg4](https://github.com/advisories/GHSA-wch5-xp77-fxg4) (CVE-2026-70474) | HIGH | Flowise: Cross-Workspace OAuth2 Credential Metadata Leak | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-rwrp-9823-p2xq](https://github.com/advisories/GHSA-rwrp-9823-p2xq) | MODERATE | Flowise: Incomplete Credential Redaction Exposes Secrets via API | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-fr6g-7cq8-fg82](https://github.com/advisories/GHSA-fr6g-7cq8-fg82) (CVE-2026-70473) | HIGH | Flowise: Information Disclosure in GET /api/v1/upsert-history returns the entire server-wide upsert history | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-chm3-vqcf-52rx](https://github.com/advisories/GHSA-chm3-vqcf-52rx) (CVE-2026-70472) | HIGH | Flowise: Cross-workspace credential IDOR in openai-assistants-vector-store | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-4j8x-x6v7-w9rq](https://github.com/advisories/GHSA-4j8x-x6v7-w9rq) (CVE-2026-69264) | CRITICAL | Flowise: RCE via CSVAgent csvFile data URI base64 segment is interpolated into Python source without validation | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-88pr-878c-24wf](https://github.com/advisories/GHSA-88pr-878c-24wf) | HIGH | Flowise: Authenticated arbitrary file write in the \`S3 Directory\` document loader via unsanitized S3 object keys | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-8r8h-6vcc-xhrv](https://github.com/advisories/GHSA-8r8h-6vcc-xhrv) (CVE-2026-70471) | HIGH | Flowise: RBAC Bypass Leading to Unauthorized Workspace Variables Disclosure | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-52fh-8v99-63c2](https://github.com/advisories/GHSA-52fh-8v99-63c2) (CVE-2026-70470) | CRITICAL | Flowise: Pyodide validator Unicode homoglyph bypass leads to RCE | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-xc48-889x-5qmw](https://github.com/advisories/GHSA-xc48-889x-5qmw) (CVE-2026-69263) | HIGH | Flowise: CVE-2025-8943 Patch Bypass: npm_config_yes bypasses MCP environment variable blocklist (Unauthenticated RCE) | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-p5w8-m249-4r4v](https://github.com/advisories/GHSA-p5w8-m249-4r4v) (CVE-2026-69262) | HIGH | Flowise: \`DELETE /api/v1/chatflows/\:id\` does not validate resource type, allowing \`agentflows\:delete\` and \`chatflows\:delete\` to delete each other’s flow type | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-x3hf-7cj6-3r4m](https://github.com/advisories/GHSA-x3hf-7cj6-3r4m) (CVE-2026-69259) | CRITICAL | Flowise RCE via SQLite Record Manager Node | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-6vh2-wg4h-4vwj](https://github.com/advisories/GHSA-6vh2-wg4h-4vwj) (CVE-2026-69258) | HIGH | Flowise: Unauthenticated Property Injection into Flow Execution Context via Ungated \`overrideConfig\` Spread in Prediction API | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-c6xh-wv4j-ppv5](https://github.com/advisories/GHSA-c6xh-wv4j-ppv5) (CVE-2026-69257) | HIGH | Flowise: SSRF Protection Bypass via IPv4-Mapped IPv6 Addresses | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-x6vm-w76m-8j7g](https://github.com/advisories/GHSA-x6vm-w76m-8j7g) (CVE-2026-69256) | CRITICAL | Flowise: Remote Code Execution Vulnerability in CSVAgent | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-vmv7-4m6c-3cg5](https://github.com/advisories/GHSA-vmv7-4m6c-3cg5) (CVE-2026-69255) | CRITICAL | Flowise: CSV Agent Remote Code Execution via Pyodide Code Injection — Root Shell Verified | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-3769-jgqc-cxm7](https://github.com/advisories/GHSA-3769-jgqc-cxm7) (CVE-2026-69254) | CRITICAL | Flowise: RCE via NodeVM Sandbox Escape in executeJavaScriptCode() nodeVMOptions Override | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-wg86-r78f-74mp](https://github.com/advisories/GHSA-wg86-r78f-74mp) (CVE-2026-69253) | CRITICAL | Flowise Sandbox Escape to RCE | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-wp74-f5hh-5f3r](https://github.com/advisories/GHSA-wp74-f5hh-5f3r) (CVE-2026-69252) | HIGH | Flowise: Missing authorization on \`/api/v1/files\` allows low-privileged API keys to list and delete files across workspaces within the same organization | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-g32j-mmxr-gfq5](https://github.com/advisories/GHSA-g32j-mmxr-gfq5) (CVE-2026-69251) | CRITICAL | Flowise RCE via TypeORM DataSource | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-r745-8hwv-h473](https://github.com/advisories/GHSA-r745-8hwv-h473) (CVE-2026-69250) | HIGH | Flowise: Unauthenticated OAuth2 Refresh Enables Non-Blind SSRF and Secret Exfiltration | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-2364-jh4q-m9vm](https://github.com/advisories/GHSA-2364-jh4q-m9vm) | MODERATE | Flowise: IDOR vulnerability exists at the GET /api/v1/organization/customer-default-source endpoint | introduced 0, fixed 3.1.3 | 3.1.3 | 2026-08-04 |
| [GHSA-g8g5-48h4-5r8h](https://github.com/advisories/GHSA-g8g5-48h4-5r8h) (withdrawn) | MODERATE | Duplicate Advisory: Flowise has path traversal in vector store \`basePath' | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-07-08 |
| [GHSA-c3hj-m5hq-59xw](https://github.com/advisories/GHSA-c3hj-m5hq-59xw) (withdrawn) | CRITICAL | Duplicate Advisory : Flowise allows arbitrary file write to RCE | introduced 0, last_affected 2.2.7 |  | 2026-06-26 |
| [GHSA-q2xp-j85q-883h](https://github.com/advisories/GHSA-q2xp-j85q-883h) (withdrawn) | CRITICAL | Duplicate Advisory: Flowise has unsandboxed remote code execution via Custom MCP | introduced 2.2.7-patch.1, fixed 3.0.6 | 3.0.6 | 2026-06-26 |
| [GHSA-w5r9-j49j-2m55](https://github.com/advisories/GHSA-w5r9-j49j-2m55) (withdrawn) | CRITICAL | Duplicate Advisory : Flowise has arbitrary file access due to missing chat flow id validation | introduced 2.2.8, fixed 3.0.6 | 3.0.6 | 2026-06-26 |
| [GHSA-w4hm-rrxg-pxcf](https://github.com/advisories/GHSA-w4hm-rrxg-pxcf) (withdrawn) | MODERATE | Duplicate Advisory: Flowise Execute Flow function has an SSRF vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-06-23 |
| [GHSA-5w6g-rc45-wvv9](https://github.com/advisories/GHSA-5w6g-rc45-wvv9) (withdrawn) | CRITICAL | Duplicate Advisory: Flowise OverrideConfig security vulnerability | introduced 0, fixed 2.1.4 | 2.1.4 | 2026-06-20 |
| [GHSA-c2c9-mfw7-p8hw](https://github.com/advisories/GHSA-c2c9-mfw7-p8hw) (CVE-2026-56268) | MODERATE | Flowise: Cross-Workspace Chatflow Disclosure via chatflows/apikey Endpoint Returns All Unprotected Chatflows | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-20 |
| [GHSA-59fh-9f3p-7m39](https://github.com/advisories/GHSA-59fh-9f3p-7m39) | MODERATE | Flowise: Mass Assignment in PUT /api/v1/user Allows Authenticated Users to Override Password Hash and Bypass Password Change Verification | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-20 |
| [GHSA-m837-xvxr-vqwg](https://github.com/advisories/GHSA-m837-xvxr-vqwg) | MODERATE | Flowise: Hardcoded CORS wildcard on TTS endpoint enables cross-origin credential abuse from any webpage | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-20 |
| [GHSA-wxrr-jp8m-qq7f](https://github.com/advisories/GHSA-wxrr-jp8m-qq7f) (CVE-2026-46480) | HIGH | FlowiseAI: Evaluator create+update mass-assignment allows cross-workspace evaluator takeover | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-mq53-pc65-wjc4](https://github.com/advisories/GHSA-mq53-pc65-wjc4) (CVE-2026-46479) | HIGH | FlowiseAI: Evaluation create+update mass-assignment allows cross-workspace evaluation takeover | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-7j65-65cr-6644](https://github.com/advisories/GHSA-7j65-65cr-6644) (CVE-2026-46478) | HIGH | FlowiseAI: DatasetRow create+update mass-assignment allows cross-workspace row takeover | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-5h9v-837x-m97r](https://github.com/advisories/GHSA-5h9v-837x-m97r) (CVE-2026-46477) | HIGH | FlowiseAI: Dataset create+update mass-assignment allows cross-workspace dataset takeover | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-728h-4mwj-f2p4](https://github.com/advisories/GHSA-728h-4mwj-f2p4) (CVE-2026-46476) | HIGH | FlowiseAI: CustomTemplate create+update mass-assignment allows cross-workspace template takeover | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-78pr-c5x5-jggc](https://github.com/advisories/GHSA-78pr-c5x5-jggc) (CVE-2026-46475) | HIGH | FlowiseAI: Assistant create+update mass-assignment allows cross-workspace assistant takeover | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-hmg2-jjjx-jcp2](https://github.com/advisories/GHSA-hmg2-jjjx-jcp2) (CVE-2026-46444) | HIGH | FlowiseAI: Vector Store No Permission Checks | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-7g73-99r4-m4mj](https://github.com/advisories/GHSA-7g73-99r4-m4mj) (CVE-2026-46443) | HIGH | FlowiseAI Vulnerable to Credential Data Leak | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-9rvc-vf7m-pgm2](https://github.com/advisories/GHSA-9rvc-vf7m-pgm2) (CVE-2026-46442) | CRITICAL | FlowiseAI: Authenticated Host RCE via POST /api/v1/node-custom-function and NodeVM Sandbox Escape | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-hp26-q66v-q2w7](https://github.com/advisories/GHSA-hp26-q66v-q2w7) (CVE-2026-46441) | HIGH | FlowiseAI has Mass Assignment in Assistant Update Endpoint that Allows Cross-Workspace Resource Reassignment | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-m99r-2hxc-cp3q](https://github.com/advisories/GHSA-m99r-2hxc-cp3q) | HIGH | Flowise has an MCP Security Bypass that Enables RCE | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-php6-83fg-gw3g](https://github.com/advisories/GHSA-php6-83fg-gw3g) (CVE-2026-46440) | HIGH | FlowiseAI Exposes Basic Auth Credentials via API | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-5wxp-qjgq-fx6m](https://github.com/advisories/GHSA-5wxp-qjgq-fx6m) (CVE-2026-42863) | HIGH | FlowiseAI has Mass Assignment in Chatflow Update Endpoint that Allows Cross-Workspace AgentFlow Reassignment | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-x5v6-pj28-cwwm](https://github.com/advisories/GHSA-x5v6-pj28-cwwm) (CVE-2026-42862) | HIGH | FlowiseAI has Mass Assignment in Tool Update Endpoint that Allows Cross-Workspace Resource Reassignment | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-6fw7-3q8r-m5vj](https://github.com/advisories/GHSA-6fw7-3q8r-m5vj) (CVE-2026-42861) | HIGH | FlowiseAI has Mass Assignment in Variable Update Endpoint that Allows Cross-Workspace Resource Reassignment | introduced 0, fixed 3.1.2 | 3.1.2 | 2026-05-14 |
| [GHSA-8f47-4rh3-x44m](https://github.com/advisories/GHSA-8f47-4rh3-x44m) (CVE-2026-8026) | MODERATE | Flowise: Bcrypt Password Hash Exposure | introduced 0, last_affected 3.0.12 |  | 2026-05-06 |
| [GHSA-3hjv-c53m-58jj](https://github.com/advisories/GHSA-3hjv-c53m-58jj) (CVE-2026-41264) | CRITICAL | Flowise: CSV Agent Prompt Injection Remote Code Execution Vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-21 |
| [GHSA-v38x-c887-992f](https://github.com/advisories/GHSA-v38x-c887-992f) (CVE-2026-41265) | CRITICAL | Flowise: Airtable_Agent Code Injection Remote Code Execution Vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-18 |
| [GHSA-5fw2-mwhh-9947](https://github.com/advisories/GHSA-5fw2-mwhh-9947) (CVE-2026-41279) | HIGH | Flowise: Unauthenticated TTS endpoint accepts arbitrary credential IDs — enables API credit abuse via stored credentials | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-17 |
| [GHSA-w47f-j8rh-wx87](https://github.com/advisories/GHSA-w47f-j8rh-wx87) (CVE-2026-41278) | HIGH | Flowise: Public chatflow endpoints return unsanitized flowData including plaintext API keys, passwords, and credential IDs | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-17 |
| [GHSA-3prp-9gf7-4rxx](https://github.com/advisories/GHSA-3prp-9gf7-4rxx) (CVE-2026-41277) | HIGH | Flowise: Mass Assignment in DocumentStore Create Endpoint Leads to Cross-Workspace Object Takeover (IDOR) | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-17 |
| [GHSA-f6hc-c5jr-878p](https://github.com/advisories/GHSA-f6hc-c5jr-878p) (CVE-2026-41276) | HIGH | Flowise: resetPassword Authentication Bypass Vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-28g4-38q8-3cwc](https://github.com/advisories/GHSA-28g4-38q8-3cwc) (CVE-2026-41274) | HIGH | Flowise: Cypher Injection in GraphCypherQAChain | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-x5w6-38gp-mrqh](https://github.com/advisories/GHSA-x5w6-38gp-mrqh) (CVE-2026-41275) | HIGH | Flowise: Password Reset Link Sent Over Unsecured HTTP | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-6f7g-v4pp-r667](https://github.com/advisories/GHSA-6f7g-v4pp-r667) (CVE-2026-41273) | HIGH | Flowise: Unauthenticated OAuth 2.0 Access Token Disclosure via Public Chatflow in Flowise | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-6r77-hqx7-7vw8](https://github.com/advisories/GHSA-6r77-hqx7-7vw8) (CVE-2026-41271) | HIGH | Flowise: APIChain Prompt Injection SSRF in GET/POST API Chains | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-2x8m-83vc-6wv4](https://github.com/advisories/GHSA-2x8m-83vc-6wv4) (CVE-2026-41272) | HIGH | Flowise: SSRF Protection Bypass (TOCTOU & Default Insecure) | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-xhmj-rg95-44hv](https://github.com/advisories/GHSA-xhmj-rg95-44hv) (CVE-2026-41270) | HIGH | Flowise: SSRF Protection Bypass via Unprotected Built-in HTTP Modules in Custom Function Sandbox | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-rh7v-6w34-w2rr](https://github.com/advisories/GHSA-rh7v-6w34-w2rr) (CVE-2026-41269) | HIGH | Flowise: File Upload Validation Bypass in createAttachment | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-cvrr-qhgw-2mm6](https://github.com/advisories/GHSA-cvrr-qhgw-2mm6) (CVE-2026-41268) | HIGH | Flowise: Parameter Override Bypass Remote Command Execution | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-4jpm-cgx2-8h37](https://github.com/advisories/GHSA-4jpm-cgx2-8h37) (CVE-2026-41266) | HIGH | Flowise: Sensitive Data Leak in public-chatbotConfig | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-48m6-ch88-55mj](https://github.com/advisories/GHSA-48m6-ch88-55mj) (CVE-2026-41267) | HIGH | Flowise: Improper Mass Assignment in Account Registration Enables Unauthorized Organization Association | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-9wc7-mj3f-74xv](https://github.com/advisories/GHSA-9wc7-mj3f-74xv) (CVE-2026-41137) | CRITICAL | Flowise: Code Injection in CSVAgent leads to Authenticated RCE | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-f228-chmx-v6j6](https://github.com/advisories/GHSA-f228-chmx-v6j6) (CVE-2026-41138) | HIGH | Flowise: Remote code execution vulnerability in AirtableAgent.ts caused by lack of input verification when using \`Pandas\`. | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-9hrv-gvrv-6gf2](https://github.com/advisories/GHSA-9hrv-gvrv-6gf2) (CVE-2026-56275) | MODERATE | Flowise Execute Flow function has an SSRF vulnerability | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-qqvm-66q4-vf5c](https://github.com/advisories/GHSA-qqvm-66q4-vf5c) (CVE-2026-43995) | MODERATE | Flowise: SSRF Protection Bypass via Direct node-fetch / axios Usage (Patch Enforcement Failure) | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-w6v6-49gh-mc9w](https://github.com/advisories/GHSA-w6v6-49gh-mc9w) (CVE-2026-56273) | MODERATE | Flowise: Path Traversal in Vector Store basePath | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-m7mq-85xj-9x33](https://github.com/advisories/GHSA-m7mq-85xj-9x33) (CVE-2026-56269) | MODERATE | Flowise: Weak Default Token Hash Secret | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-2qqc-p94c-hxwh](https://github.com/advisories/GHSA-2qqc-p94c-hxwh) | MODERATE | Flowise: Weak Default Express Session Secret | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-cc4f-hjpj-g9p8](https://github.com/advisories/GHSA-cc4f-hjpj-g9p8) | MODERATE | Flowise: Weak Default JWT Secrets | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-6pcv-j4jx-m4vx](https://github.com/advisories/GHSA-6pcv-j4jx-m4vx) (CVE-2026-56270) | MODERATE | Flowise: Unauthenticated Information Disclosure of OAuth Secrets (Cleartext) via GET Request | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-c9gw-hvqq-f33r](https://github.com/advisories/GHSA-c9gw-hvqq-f33r) (CVE-2026-40933) | CRITICAL | Flowise: Authenticated RCE Via MCP Adapters | introduced 0, fixed 3.1.0 | 3.1.0 | 2026-04-16 |
| [GHSA-fvcw-9w9r-pxc7](https://github.com/advisories/GHSA-fvcw-9w9r-pxc7) (CVE-2026-31829) | HIGH | Flowise affected by Server-Side Request Forgery (SSRF) in HTTP Node Leading to Internal Network Access | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-11 |
| [GHSA-5f53-522j-j454](https://github.com/advisories/GHSA-5f53-522j-j454) (CVE-2026-30824) | HIGH | Flowise Missing Authentication on NVIDIA NIM Endpoints | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-06 |
| [GHSA-cwc3-p92j-g7qm](https://github.com/advisories/GHSA-cwc3-p92j-g7qm) (CVE-2026-30823) | HIGH | Flowise has IDOR leading to Account Takeover and Enterprise Feature Bypass via SSO Configuration | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-06 |
| [GHSA-mq4r-h2gh-qv7x](https://github.com/advisories/GHSA-mq4r-h2gh-qv7x) (CVE-2026-30822) | HIGH | Flowise Allows Mass Assignment in \`/api/v1/leads\` Endpoint | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-06 |
| [GHSA-j8g8-j7fc-43v6](https://github.com/advisories/GHSA-j8g8-j7fc-43v6) (CVE-2026-30821) | HIGH | Flowise has Arbitrary File Upload via MIME Spoofing | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-06 |
| [GHSA-wvhq-wp8g-c7vq](https://github.com/advisories/GHSA-wvhq-wp8g-c7vq) (CVE-2026-30820) | HIGH | Flowise has Authorization Bypass via Spoofed x-request-from Header | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-06 |
| [GHSA-jc5m-wrp2-qq38](https://github.com/advisories/GHSA-jc5m-wrp2-qq38) | MODERATE | Flowise Vulnerable to PII Disclosure on Unauthenticated Forgot Password Endpoint | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-05 |
| [GHSA-x2g5-fvc2-gqvp](https://github.com/advisories/GHSA-x2g5-fvc2-gqvp) (CVE-2026-56272) | MODERATE | Flowise has Insufficient Password Salt Rounds | introduced 0, fixed 3.0.13 | 3.0.13 | 2026-03-05 |
| [GHSA-v5w9-prxf-w882](https://github.com/advisories/GHSA-v5w9-prxf-w882) | HIGH | Flowise has Authentication Bypass Using Unprotected Registration Endpoint (/register) | versions 3.0.1 |  | 2025-11-17 |
| [GHSA-x7rp-qj2h-ghgw](https://github.com/advisories/GHSA-x7rp-qj2h-ghgw) | HIGH | Flowise Fails to Invalidate Existing Sessions After Password Changes | introduced 0, fixed 3.0.10 | 3.0.10 | 2025-11-14 |
| [GHSA-3g4j-r53p-22wx](https://github.com/advisories/GHSA-3g4j-r53p-22wx) (withdrawn) | CRITICAL | Duplicate Advisory: FlowiseAI Pre-Auth Arbitrary Code Execution | introduced 3.0.5, fixed 3.0.6; versions 3.0.5 | 3.0.6 | 2025-10-17 |
| [GHSA-r4hh-pcgx-j5r2](https://github.com/advisories/GHSA-r4hh-pcgx-j5r2) (CVE-2025-34267) | HIGH | Flowise: Authenticated Command Execution and Sandbox Bypass via Puppeteer and Playwright Packages | introduced 3.0.1, fixed 3.0.8 | 3.0.8 | 2025-10-14 |
| [GHSA-j44m-5v8f-gc9c](https://github.com/advisories/GHSA-j44m-5v8f-gc9c) | HIGH | Flowise is vulnerable to arbitrary file exposure through its ReadFileTool | introduced 0, fixed 3.0.8 | 3.0.8 | 2025-10-10 |
| [GHSA-jv9m-vf54-chjj](https://github.com/advisories/GHSA-jv9m-vf54-chjj) (CVE-2025-61913) | CRITICAL | Flowise is vulnerable to arbitrary file write through its WriteFileTool | introduced 0, fixed 3.0.8 | 3.0.8 | 2025-10-09 |
| [GHSA-35g6-rrw3-v6xc](https://github.com/advisories/GHSA-35g6-rrw3-v6xc) (CVE-2025-61687) | HIGH | FlowiseAI/Flosise has File Upload vulnerability | introduced 3.0.7, fixed 3.0.8; versions 3.0.7 | 3.0.8 | 2025-10-08 |
| [GHSA-hmgh-466j-fx4c](https://github.com/advisories/GHSA-hmgh-466j-fx4c) (CVE-2025-55346) | CRITICAL | Flowise vulnerable to RCE via Dynamic function constructor injection | introduced 0, last_affected 2.2.7-patch.1 |  | 2025-10-06 |
| [GHSA-7rgr-72hp-9wp3](https://github.com/advisories/GHSA-7rgr-72hp-9wp3) (withdrawn) | HIGH | Duplicate Advisory: Flowise is vulnerable to stored XSS via "View Messages" allows credential theft in FlowiseAI admin panel | introduced 0, fixed 3.0.5 | 3.0.5 | 2025-10-06 |
| [GHSA-wq95-wr7m-26h4](https://github.com/advisories/GHSA-wq95-wr7m-26h4) (withdrawn) | HIGH | Duplicate Advisory: Flowise Stored XSS vulnerability through logs in chatbot | introduced 0, fixed 3.0.5 | 3.0.5 | 2025-10-06 |
| [GHSA-7r4h-vmj9-wg42](https://github.com/advisories/GHSA-7r4h-vmj9-wg42) (CVE-2025-29192) | MODERATE | Flowise Stored XSS vulnerability through logs in chatbot | introduced 0, fixed 3.0.5 | 3.0.5 | 2025-10-03 |
| [GHSA-964p-j4gg-mhwc](https://github.com/advisories/GHSA-964p-j4gg-mhwc) (CVE-2025-50538) | CRITICAL | Flowise is vulnerable to stored XSS via "View Messages" allows credential theft in FlowiseAI admin panel | introduced 0, fixed 3.0.8 | 3.0.8 | 2025-10-03 |
| [GHSA-4fr9-3x69-36wv](https://github.com/advisories/GHSA-4fr9-3x69-36wv) | MODERATE | Flowise vulnerable to XSS | introduced 0, fixed 3.0.8 | 3.0.8 | 2025-10-03 |
| [GHSA-6933-jpx5-q87q](https://github.com/advisories/GHSA-6933-jpx5-q87q) (CVE-2025-71336) | CRITICAL | Flowise has unsandboxed remote code execution via Custom MCP | introduced 2.2.7-patch.1, fixed 3.0.6 | 3.0.6 | 2025-09-15 |
| [GHSA-q67q-549q-p849](https://github.com/advisories/GHSA-q67q-549q-p849) (CVE-2025-71334) | CRITICAL | Flowise has arbitrary file access due to missing chat flow id validation | introduced 2.2.8, fixed 3.0.6 | 3.0.6 | 2025-09-15 |
| [GHSA-99pg-hqvx-r4gf](https://github.com/advisories/GHSA-99pg-hqvx-r4gf) | CRITICAL | Flowise has an Arbitrary File Read | introduced 3.0.5, fixed 3.0.6; versions 3.0.5 | 3.0.6 | 2025-09-15 |
| [GHSA-3gcm-f6qx-ff7p](https://github.com/advisories/GHSA-3gcm-f6qx-ff7p) (CVE-2025-59528) | CRITICAL | Flowise has Remote Code Execution vulnerability | introduced 3.0.5, fixed 3.0.6; versions 3.0.5 | 3.0.6 | 2025-09-15 |
| [GHSA-hr92-4q35-4j3m](https://github.com/advisories/GHSA-hr92-4q35-4j3m) (CVE-2025-59527) | HIGH | FlowiseAI/Flowise has Server-Side Request Forgery (SSRF) vulnerability | introduced 3.0.5, fixed 3.0.6; versions 3.0.5 | 3.0.6 | 2025-09-15 |
| [GHSA-7944-7c6r-55vv](https://github.com/advisories/GHSA-7944-7c6r-55vv) (CVE-2025-57164) | CRITICAL | FlowiseAI Pre-Auth Arbitrary Code Execution | introduced 3.0.5, fixed 3.0.6; versions 3.0.5 | 3.0.6 | 2025-09-15 |
| [GHSA-wgpv-6j63-x5ph](https://github.com/advisories/GHSA-wgpv-6j63-x5ph) (CVE-2025-58434) | CRITICAL | Flowise Cloud and Local Deployments have Unauthenticated Password Reset Token Disclosure that Leads to Account Takeover | introduced 0, fixed 3.0.6 | 3.0.6 | 2025-09-12 |
| [GHSA-2vv2-3x8x-4gv7](https://github.com/advisories/GHSA-2vv2-3x8x-4gv7) (CVE-2025-8943) | CRITICAL | Flowise OS command remote code execution | introduced 0, last_affected 3.0.5 |  | 2025-08-14 |
| [GHSA-q4xx-mc3q-23x8](https://github.com/advisories/GHSA-q4xx-mc3q-23x8) (withdrawn) | CRITICAL | Duplicate Advisory: Flowise vulnerable to RCE via Dynamic function constructor injection | introduced 0, last_affected 3.0.5 |  | 2025-08-14 |
| [GHSA-9c4c-g95m-c8cp](https://github.com/advisories/GHSA-9c4c-g95m-c8cp) (CVE-2025-71332) | HIGH | FlowiseDB vulnerable to SQL Injection by authenticated users | introduced 0, last_affected 2.2.7 |  | 2025-04-07 |
| [GHSA-8vvx-qvq9-5948](https://github.com/advisories/GHSA-8vvx-qvq9-5948) (CVE-2025-71338) | CRITICAL | Flowise allows arbitrary file write to RCE | introduced 0, last_affected 2.2.7 |  | 2025-03-14 |
| [GHSA-h42x-xx2q-6v6g](https://github.com/advisories/GHSA-h42x-xx2q-6v6g) | CRITICAL | Flowise Pre-auth Arbitrary File Upload | introduced 0, last_affected 2.2.7 |  | 2025-03-13 |
| [GHSA-69jq-qr7w-j7qh](https://github.com/advisories/GHSA-69jq-qr7w-j7qh) (CVE-2025-26319) | HIGH | FlowiseAI Flowise arbitrary file upload vulnerability | introduced 0, last_affected 2.2.6 |  | 2025-03-05 |
| [GHSA-5cph-wvm9-45gj](https://github.com/advisories/GHSA-5cph-wvm9-45gj) (CVE-2024-58351) | HIGH | Flowise OverrideConfig security vulnerability | introduced 0, fixed 2.1.4 | 2.1.4 | 2024-11-21 |
| [GHSA-m5p9-xvxj-64c8](https://github.com/advisories/GHSA-m5p9-xvxj-64c8) (CVE-2024-9148) | MODERATE | Flowise and Flowise Chat Embed vulnerable to Stored Cross-site Scripting | introduced 0, fixed 2.1.1 | 2.1.1 | 2024-09-25 |
| [GHSA-48x4-mx8f-gr4h](https://github.com/advisories/GHSA-48x4-mx8f-gr4h) (CVE-2024-8182) | HIGH | Flowise Unauthenticated Denial of Service (DoS) vulnerability | introduced 0, last_affected 1.8.2 |  | 2024-08-27 |
| [GHSA-2q4w-x8h2-2fvh](https://github.com/advisories/GHSA-2q4w-x8h2-2fvh) (CVE-2024-8181) | HIGH | Flowise Authentication Bypass vulnerability | introduced 0, last_affected 1.8.2 |  | 2024-08-27 |
| [GHSA-2jch-qc96-9f5g](https://github.com/advisories/GHSA-2jch-qc96-9f5g) (CVE-2024-36422) | MODERATE | Flowise Cross-site Scripting in api/v1/chatflows/id | introduced 0, last_affected 1.4.3 |  | 2024-08-05 |
| [GHSA-858c-qxvx-rg9v](https://github.com/advisories/GHSA-858c-qxvx-rg9v) (CVE-2024-37145) | MODERATE | Flowise Cross-site Scripting in /api/v1/chatflows-streaming/id | introduced 0, last_affected 1.4.3 |  | 2024-08-05 |
| [GHSA-fccx-2pwj-hrq7](https://github.com/advisories/GHSA-fccx-2pwj-hrq7) (CVE-2024-36423) | MODERATE | Flowise Cross-site Scripting in /api/v1/public-chatflows/id | introduced 0, last_affected 1.4.3 |  | 2024-08-05 |
| [GHSA-wxm4-9f8p-gggv](https://github.com/advisories/GHSA-wxm4-9f8p-gggv) (CVE-2024-37146) | MODERATE | Flowise Cross-site Scripting in/api/v1/credentials/id | introduced 0, last_affected 1.4.3 |  | 2024-08-05 |
| [GHSA-66f2-xxgm-f6xp](https://github.com/advisories/GHSA-66f2-xxgm-f6xp) (CVE-2024-36421) | HIGH | Flowise Cors Misconfiguration in packages/server/src/index.ts | introduced 0, last_affected 1.4.3 |  | 2024-08-05 |
| [GHSA-h997-3fxj-p5j8](https://github.com/advisories/GHSA-h997-3fxj-p5j8) (CVE-2024-36420) | HIGH | Flowise Path Injection at /api/v1/openai-assistants-file | introduced 0, last_affected 1.4.3 |  | 2024-08-05 |
| [GHSA-6wp6-22x5-rr3w](https://github.com/advisories/GHSA-6wp6-22x5-rr3w) (CVE-2024-31621) | HIGH | Flowise vulnerable to code injection via api/v1 | introduced 0, fixed 1.8.1 | 1.8.1 | 2024-04-29 |
