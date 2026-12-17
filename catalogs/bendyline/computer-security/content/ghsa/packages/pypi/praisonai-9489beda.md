---
id: "ghsa-package-pypi-praisonai-9489beda"
title: "PraisonAI"
aliases:
  - "PyPI/PraisonAI"
  - "PraisonAI (PyPI)"
  - "pkg:pypi/PraisonAI"
ghsaPackage:
  ecosystem: "PyPI"
  name: "PraisonAI"
  advisories: 55
  high: 29
  critical: 14
  moderate: 12
  latest: "2026-10-07"
---

# PraisonAI

Security advisories reviewed by GitHub for the PyPI package PraisonAI: 55 advisories (14 critical, 29 high, 12 moderate), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=PraisonAI>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-fj8f-m44g-c479](../../2026/10/GHSA-fj8f-m44g-c479.md) (CVE-2026-61439) | HIGH | PraisonAI: Prompt Injection Defense Bypassed for HIGH-Level Threats | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-07 |
| [GHSA-g6j7-pffp-8whg](../../2026/10/GHSA-g6j7-pffp-8whg.md) (CVE-2026-62176) | CRITICAL | PraisonAI: Code Injection via f-string Interpolation in Deploy API Server Generation | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-07 |
| [GHSA-6g6r-q6gw-w8fg](https://github.com/advisories/GHSA-6g6r-q6gw-w8fg) (CVE-2026-55536) | CRITICAL | PraisonAI has a Browser Server WebSocket origin validation bypass via unanchored regex (patch bypass of CVE-2026-40289 / GHSA-8x8f-54wf-vv92) | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-pvph-5j39-v8qc](https://github.com/advisories/GHSA-pvph-5j39-v8qc) (CVE-2026-55532) | HIGH | PraisonAI: Origin-validation bypass (startswith prefix match) enables unauthenticated cross-site request forgery against the PraisonAI MCP HTTP server | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-gfq8-hmph-9gjv](https://github.com/advisories/GHSA-gfq8-hmph-9gjv) (CVE-2026-55533) | HIGH | PraisonAI: Authentication fail-open in Recipe server allows unauthenticated access when API key or JWT auth is configured without a secret | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-2jgc-f764-c5r2](https://github.com/advisories/GHSA-2jgc-f764-c5r2) (CVE-2026-55539) | HIGH | PraisonAI: \[Auth Bypass\] PraisonAI async Jobs API (\`/api/v1/runs\`) has no authentication — unauthenticated job execution, result theft, cancel and delete | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-pvxx-r596-f5qj](https://github.com/advisories/GHSA-pvxx-r596-f5qj) (CVE-2026-55541) | HIGH | PraisonAI: \`--api-key\` flag on \`praisonai serve\` is not properly enforced | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-hmfx-4v44-9qw9](https://github.com/advisories/GHSA-hmfx-4v44-9qw9) (CVE-2026-55535) | MODERATE | PraisonAI vulnerable to Server-Side Request Forgery via DNS rebinding bypass in webhook_url validation | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-rg5q-pp8p-f7jm](https://github.com/advisories/GHSA-rg5q-pp8p-f7jm) (CVE-2026-55537) | HIGH | PraisonAI: Webhook SSRF via DNS fail-open in \`JobSubmitRequest.validate_webhook_url()\` — bypass of CVE-2026-40114 | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-r7v3-x45f-g7hp](https://github.com/advisories/GHSA-r7v3-x45f-g7hp) (CVE-2026-55538) | HIGH | PraisonAI: \[Auth Bypass\] \`praisonai serve agents --api-key\` is silently ignored — agent-invocation routes (\`POST /agents\`, \`POST /agents/\{agent_name\}\`) run unauthenticated | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-ch89-h4r2-c8f8](https://github.com/advisories/GHSA-ch89-h4r2-c8f8) (CVE-2026-55540) | HIGH | PraisonAI: \[Path Traversal\] agent tools escape the configured workspace via symlinks | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-7ww9-85pg-cv4x](https://github.com/advisories/GHSA-7ww9-85pg-cv4x) (CVE-2026-55534) | HIGH | PraisonAI serve agents --api-key is ignored, allowing unauthenticated remote agent execution | introduced 4.6.34, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-wv94-5qcp-6m36](https://github.com/advisories/GHSA-wv94-5qcp-6m36) (CVE-2026-55531) | MODERATE | PraisonAI MCP HTTP server has unauthenticated unbounded session accumulation (memory exhaustion; session TTL never enforced) | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-wj6g-v78p-6fx3](https://github.com/advisories/GHSA-wj6g-v78p-6fx3) (CVE-2026-55529) | MODERATE | PraisonAI has an origin validation bypass in MCP HTTP Stream transport that allows browser-mediated unauthenticated tool execution on local MCP server | introduced 0, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-hxmv-c4g6-5fqc](https://github.com/advisories/GHSA-hxmv-c4g6-5fqc) (CVE-2026-55522) | HIGH | PraisonAI workflow include bypasses tools.py autoload opt-in and executes included recipe code | introduced 3.9.26, fixed 4.6.58 | 4.6.58 | 2026-08-25 |
| [GHSA-qh3g-555w-f82q](https://github.com/advisories/GHSA-qh3g-555w-f82q) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI vulnerable to Remote Code Execution via Broken AST Sandbox | introduced 0 |  | 2026-07-15 |
| [GHSA-65c8-r727-2mpj](https://github.com/advisories/GHSA-65c8-r727-2mpj) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: SecurityPolicy command/path/import restrictions are completely unenforced by the default SubprocessSandbox backend | introduced 0, last_affected 4.6.77 |  | 2026-07-15 |
| [GHSA-wrw8-384c-cg76](https://github.com/advisories/GHSA-wrw8-384c-cg76) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Shell command allowlist bypass via find -exec built-in action | introduced 0, last_affected 4.6.77 |  | 2026-07-10 |
| [GHSA-hvhp-v2gc-268q](https://github.com/advisories/GHSA-hvhp-v2gc-268q) (CVE-2026-47397) | HIGH | PraisonAI has an Arbitrary File Write in Python API | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-vg22-4gmj-prxw](https://github.com/advisories/GHSA-vg22-4gmj-prxw) (CVE-2026-47391) | CRITICAL | PraisonAI's unauthenticated A2A official example can reach real LLM-driven \`eval()\` tool execution | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-9cr9-25q5-8prj](https://github.com/advisories/GHSA-9cr9-25q5-8prj) (CVE-2026-47394) | HIGH | PraisonAI vulnerable to unauthenticated arbitrary file read via MCP workflow.show, workflow.validate, deploy.validate | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-4mr5-g6f9-cfrh](https://github.com/advisories/GHSA-4mr5-g6f9-cfrh) (CVE-2026-47392) | CRITICAL | PraisonAI vulnerable to sandbox escape via \`print.\_\_self\_\_\` builtins module leak in \`execute_code\` (subprocess mode) | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-5cxw-77wg-jrf3](https://github.com/advisories/GHSA-5cxw-77wg-jrf3) (CVE-2026-47395) | MODERATE | PraisonAI CLI automatically resolves @url mentions in prompt text and can read loopback URLs into model context | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-8444-4fhq-fxpq](https://github.com/advisories/GHSA-8444-4fhq-fxpq) (CVE-2026-47393) | CRITICAL | PraisonAI \`deploy --type api\` emits a Flask server with authentication disabled by default | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-86qc-r5v2-v6x6](https://github.com/advisories/GHSA-86qc-r5v2-v6x6) (CVE-2026-47396) | CRITICAL | PraisonAI call server exposes unauthenticated agent listing, invocation, and deletion when CALL_SERVER_TOKEN is unset | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-5c6w-wwfq-7qqm](https://github.com/advisories/GHSA-5c6w-wwfq-7qqm) (CVE-2026-47390) | MODERATE | PraisonAI spider_tools SSRF protection bypass via alternate loopback host encodings | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-78r8-wwqv-r299](https://github.com/advisories/GHSA-78r8-wwqv-r299) (CVE-2026-47398) | HIGH | PraisonAI: Arbitrary code execution via unguarded \`spec.loader.exec_module\` in \`agents_generator.py\` - sibling of CVE-2026-44334 | introduced 0, fixed 4.6.40 | 4.6.40 | 2026-05-29 |
| [GHSA-9q28-ghcr-c4x3](https://github.com/advisories/GHSA-9q28-ghcr-c4x3) (CVE-2026-44340) | HIGH | PraisonAI's symlink-extraction bypass of \`\_safe_extractall\` writes outside \`dest_dir\` | introduced 0, fixed 4.6.37 | 4.6.37 | 2026-05-11 |
| [GHSA-gmjg-hv98-qggq](https://github.com/advisories/GHSA-gmjg-hv98-qggq) (CVE-2026-44339) | HIGH | PraisonAI has unsafe tool resolution in \`ToolExecutionMixin.execute_tool\`: undeclared \`\_\_main\_\_\` callables execute | introduced 0, fixed 4.6.37 | 4.6.37 | 2026-05-11 |
| [GHSA-9mqq-jqxf-grvw](https://github.com/advisories/GHSA-9mqq-jqxf-grvw) (CVE-2026-44336) | CRITICAL | PraisonAI MCP \`tools/call\` path-traversal =\> RCE via Python \`.pth\` injection | introduced 0, fixed 4.6.34 | 4.6.34 | 2026-05-11 |
| [GHSA-3643-7v76-5cj2](https://github.com/advisories/GHSA-3643-7v76-5cj2) (CVE-2026-44337) | MODERATE | PraisonAI knowledge-store backends interpolate unvalidated collection names into SQL and CQL queries | introduced 2.4.1, fixed 4.6.34 | 4.6.34 | 2026-05-11 |
| [GHSA-6rmh-7xcm-cpxj](https://github.com/advisories/GHSA-6rmh-7xcm-cpxj) (CVE-2026-44338) | HIGH | PraisonAI ships and generates a legacy API server with authentication disabled by default, allowing unauthenticated workflow execution | introduced 2.5.6, fixed 4.6.34 | 4.6.34 | 2026-05-11 |
| [GHSA-8x8f-54wf-vv92](https://github.com/advisories/GHSA-8x8f-54wf-vv92) (CVE-2026-40289) | CRITICAL | PraisonAI Browser Server allows unauthenticated WebSocket clients to hijack connected extension sessions | introduced 0, fixed 4.5.139 | 4.5.139 | 2026-04-10 |
| [GHSA-vc46-vw85-3wvm](https://github.com/advisories/GHSA-vc46-vw85-3wvm) (CVE-2026-40288) | CRITICAL | PraisonAI has critical RCE via \`type: job\` workflow YAML | introduced 0, fixed 4.5.139 | 4.5.139 | 2026-04-10 |
| [GHSA-g985-wjh9-qxxc](https://github.com/advisories/GHSA-g985-wjh9-qxxc) (CVE-2026-40287) | HIGH | PraisonAI Vulnerable to RCE via Automatic tools.py Import | introduced 0, fixed 4.5.139 | 4.5.139 | 2026-04-10 |
| [GHSA-x783-xp3g-mqhp](https://github.com/advisories/GHSA-x783-xp3g-mqhp) (CVE-2026-40315) | MODERATE | PraisonAI: SQLiteConversationStore didn't validate table_prefix when constructing SQL queries | introduced 0, fixed 4.5.133 | 4.5.133 | 2026-04-10 |
| [GHSA-8frj-8q3m-xhgm](https://github.com/advisories/GHSA-8frj-8q3m-xhgm) (CVE-2026-40114) | HIGH | PraisonAI Vulnerable to Server-Side Request Forgery via Unvalidated webhook_url in Jobs API | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-pj2r-f9mw-vrcq](https://github.com/advisories/GHSA-pj2r-f9mw-vrcq) (CVE-2026-40159) | MODERATE | PraisonAI Vulnerable to Sensitive Environment Variable Exposure via Untrusted MCP Subprocess Execution | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-99g3-w8gr-x37c](https://github.com/advisories/GHSA-99g3-w8gr-x37c) (CVE-2026-40157) | CRITICAL | PraisonAI vulnerable to arbitrary file write via path traversal in \`praisonai recipe unpack\` | introduced 2.7.2, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-f2h6-7xfr-xm8w](https://github.com/advisories/GHSA-f2h6-7xfr-xm8w) (CVE-2026-40148) | MODERATE | PraisonAI Vulnerable to Decompression Bomb DoS via Recipe Bundle Extraction Without Size Limits | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-pv9q-275h-rh7x](https://github.com/advisories/GHSA-pv9q-275h-rh7x) (CVE-2026-40154) | CRITICAL | PraisonAI Vulnerable Untrusted Remote Template Code Execution | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-qwgj-rrpj-75xm](https://github.com/advisories/GHSA-qwgj-rrpj-75xm) | HIGH | PraisonAI: Hardcoded \`approval_mode="auto"\` in Chainlit UI Overrides Administrator Configuration, Enabling Unapproved Shell Command Execution | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-3c4r-6p77-xwr7](https://github.com/advisories/GHSA-3c4r-6p77-xwr7) (CVE-2026-40158) | HIGH | PraisonAI Vulnerable to Code Injection and Protection Mechanism Failure | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-pm96-6xpr-978x](https://github.com/advisories/GHSA-pm96-6xpr-978x) (CVE-2026-40151) | MODERATE | PraisonAI: Unauthenticated Information Disclosure of Agent Instructions via /api/agents in AgentOS | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-4wr3-f4p3-5wjh](https://github.com/advisories/GHSA-4wr3-f4p3-5wjh) (CVE-2026-40149) | HIGH | PraisonAI: Unauthenticated Allow-List Manipulation Bypasses Agent Tool Approval Safety Controls | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-2xgv-5cv2-47vv](https://github.com/advisories/GHSA-2xgv-5cv2-47vv) (CVE-2026-40115) | MODERATE | PraisonAI has Unrestricted Upload Size in WSGI Recipe Registry Server that Enables Memory Exhaustion DoS | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-q5r4-47m9-5mc7](https://github.com/advisories/GHSA-q5r4-47m9-5mc7) (CVE-2026-40116) | HIGH | PraisonAI: Unauthenticated WebSocket Endpoint Proxies to Paid OpenAI Realtime API Without Rate Limits | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-fvxx-ggmx-3cjg](https://github.com/advisories/GHSA-fvxx-ggmx-3cjg) (CVE-2026-40113) | HIGH | PraisonAI Vulnerable to Argument Injection into Cloud Run Environment Variables via Unsanitized Comma in gcloud --set-env-vars | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-cfg2-mxfj-j6pw](https://github.com/advisories/GHSA-cfg2-mxfj-j6pw) (CVE-2026-40112) | MODERATE | PraisonAI Vulnerable to Stored XSS via Unsanitized Agent Output in HTML Rendering (nh3 Not a Required Dependency) | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-2763-cj5r-c79m](https://github.com/advisories/GHSA-2763-cj5r-c79m) (CVE-2026-40088) | CRITICAL | PraisonAI Vulnerable to OS Command Injection | introduced 0, fixed 4.5.121 | 4.5.121 | 2026-04-08 |
| [GHSA-693f-pf34-72c5](https://github.com/advisories/GHSA-693f-pf34-72c5) (CVE-2026-35615) | CRITICAL | PraisonAI Has Path Traversal in FileTools | introduced 0, fixed 1.5.113 | 1.5.113 | 2026-04-06 |
| [GHSA-r9x3-wx45-2v7f](https://github.com/advisories/GHSA-r9x3-wx45-2v7f) (CVE-2026-39308) | HIGH | PraisonAI recipe registry publish path traversal allows out-of-root file write | introduced 0, fixed 4.5.113 | 4.5.113 | 2026-04-06 |
| [GHSA-4rx4-4r3x-6534](https://github.com/advisories/GHSA-4rx4-4r3x-6534) (CVE-2026-39306) | HIGH | PraisonAI recipe registry pull path traversal writes files outside the chosen output directory | introduced 0, fixed 4.5.113 | 4.5.113 | 2026-04-06 |
| [GHSA-jfxc-v5g9-38xr](https://github.com/advisories/GHSA-jfxc-v5g9-38xr) (CVE-2026-39305) | CRITICAL | PraisonAI Vulnerable to Arbitrary File Write / Path Traversal in Action Orchestrator | introduced 0, fixed 4.5.113 | 4.5.113 | 2026-04-06 |
| [GHSA-4ph2-f6pf-79wv](https://github.com/advisories/GHSA-4ph2-f6pf-79wv) (CVE-2026-39307) | HIGH | PraisonAI Has Arbitrary File Write (Zip Slip) in Templates Extraction | introduced 0, fixed 4.5.113 | 4.5.113 | 2026-04-06 |
