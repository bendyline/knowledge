---
id: "ghsa-package-pypi-praisonai"
title: "praisonai"
aliases:
  - "PyPI/praisonai"
  - "praisonai (PyPI)"
  - "pkg:pypi/praisonai"
ghsaPackage:
  ecosystem: "PyPI"
  name: "praisonai"
  advisories: 68
  high: 40
  critical: 16
  moderate: 12
  latest: "2026-10-29"
---

# praisonai

Security advisories reviewed by GitHub for the PyPI package praisonai: 68 advisories (16 critical, 40 high, 12 moderate), most recently published 2026-10-29. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=praisonai>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-26mh-57q7-jfvr](../../2026/10/GHSA-26mh-57q7-jfvr.md) (CVE-2026-61438) | HIGH | PraisonAI vulnerable to Remote Code Execution via Broken AST Sandbox | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-29 |
| [GHSA-cv3g-hj65-pcfh](../../2026/10/GHSA-cv3g-hj65-pcfh.md) (CVE-2026-61434) | HIGH | PraisonAI: Shell command allowlist bypass via find -exec built-in action | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-9mp3-24cc-77mg](../../2026/10/GHSA-9mp3-24cc-77mg.md) (CVE-2026-61445) | CRITICAL | PraisonAI: AICoder Arbitrary File Write and Command Execution via LLM Tool Calls | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-hc5v-gxvj-58wh](../../2026/10/GHSA-hc5v-gxvj-58wh.md) (CVE-2026-61427) | HIGH | PraisonAI: MCP HTTP-stream transport is unauthenticated by default, exposing tool enumeration and an unvalidated tool-call surface | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-5r6c-gj4g-r697](../../2026/10/GHSA-5r6c-gj4g-r697.md) (CVE-2026-60085) | HIGH | PraisonAI: SecurityPolicy command/path/import restrictions are completely unenforced by the default SubprocessSandbox backend | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-4w49-gwv8-fpjg](../../2026/10/GHSA-4w49-gwv8-fpjg.md) (CVE-2026-60091) | HIGH | PraisonAI: Jobs API is unauthenticated by default and allows attacker-controlled webhook SSRF | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-4r3p-w3mc-5v34](https://github.com/advisories/GHSA-4r3p-w3mc-5v34) (CVE-2026-60086) | MODERATE | PraisonAI: Prompt-injection defense blocks only when 3+ detector families fire simultaneously; realistic single-vector injections pass through unblocked | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-79fv-7hq9-w7xg](../../2026/10/GHSA-79fv-7hq9-w7xg.md) (CVE-2026-61433) | HIGH | PraisonAI: API deploy code generator embeds unescaped YAML fields into Python source | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-2gpf-2492-q9jh](../../2026/10/GHSA-2gpf-2492-q9jh.md) (CVE-2026-61435) | HIGH | PraisonAI: Call API localhost-only authentication bypass via spoofed Host header | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-q7m5-3jmv-vm48](https://github.com/advisories/GHSA-q7m5-3jmv-vm48) (CVE-2026-61431) | MODERATE | PraisonAI: ContextGatherer include resolution permits absolute and traversal reads outside the workspace | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-xpx6-x8c2-mw5w](https://github.com/advisories/GHSA-xpx6-x8c2-mw5w) (CVE-2026-60088) | MODERATE | PraisonAI: Project custom command templates can read outside-workspace files into model prompts | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-wf65-4jjx-q444](https://github.com/advisories/GHSA-wf65-4jjx-q444) (CVE-2026-60090) | MODERATE | PraisonAI: PGVector and Cassandra knowledge stores interpolate vector dimensions into DDL | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-08 |
| [GHSA-7c92-x8vg-4258](../../2026/10/GHSA-7c92-x8vg-4258.md) (CVE-2026-61436) | HIGH | PraisonAI: AgentMail webhook mode accepts forged unsigned message.received events and invokes agents | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-07 |
| [GHSA-qj9c-59p6-8cgx](../../2026/10/GHSA-qj9c-59p6-8cgx.md) (CVE-2026-61428) | HIGH | PraisonAI: AgentMail webhook lacks signature verification, allowing unauthenticated message injection and sender spoofing | introduced 0, fixed 4.6.78 | 4.6.78 | 2026-10-07 |
| [GHSA-5866-9272-qcfv](https://github.com/advisories/GHSA-5866-9272-qcfv) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: MCP HTTP-stream transport is unauthenticated by default, exposing tool enumeration and an unvalidated tool-call surface | introduced 0, last_affected 4.6.77 |  | 2026-07-15 |
| [GHSA-gp65-m7q3-4vjw](https://github.com/advisories/GHSA-gp65-m7q3-4vjw) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Call API localhost-only authentication bypass via spoofed Host header | introduced 0, last_affected 4.6.77 |  | 2026-07-15 |
| [GHSA-m64w-vfg6-36ph](https://github.com/advisories/GHSA-m64w-vfg6-36ph) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: AgentMail webhook mode accepts forged unsigned message.received events and invokes agents | introduced 0, last_affected 4.6.77 |  | 2026-07-15 |
| [GHSA-qpq9-hwx9-cwgc](https://github.com/advisories/GHSA-qpq9-hwx9-cwgc) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: API deploy code generator embeds unescaped YAML fields into Python source | introduced 0, last_affected 4.6.77 |  | 2026-07-15 |
| [GHSA-4mp6-8448-9vgv](https://github.com/advisories/GHSA-4mp6-8448-9vgv) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: AgentMail webhook lacks signature verification, allowing unauthenticated message injection and sender spoofing | introduced 0, last_affected 4.6.77 |  | 2026-07-11 |
| [GHSA-5r2q-3wg3-57m2](https://github.com/advisories/GHSA-5r2q-3wg3-57m2) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Prompt Injection Defense Bypassed for HIGH-Level Threats | introduced 0, last_affected 4.6.77 |  | 2026-07-11 |
| [GHSA-mhgx-w3w5-2rvc](https://github.com/advisories/GHSA-mhgx-w3w5-2rvc) (withdrawn) | CRITICAL | Duplicate Advisory: PraisonAI: CodeAgent Executes LLM-Generated Code Without Sandboxing and Leaks All Environment Secrets | introduced 0, last_affected 1.6.77 |  | 2026-07-11 |
| [GHSA-q65p-7p84-495c](https://github.com/advisories/GHSA-q65p-7p84-495c) (withdrawn) | CRITICAL | Duplicate Advisory: PraisonAI: PGVector and Cassandra knowledge stores interpolate vector dimensions into DDL | introduced 0, last_affected 4.6.77 |  | 2026-07-11 |
| [GHSA-wgvq-3jxh-4qg7](https://github.com/advisories/GHSA-wgvq-3jxh-4qg7) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: Project custom command templates can read outside-workspace files into model prompts | introduced 0, last_affected 4.6.77 |  | 2026-07-11 |
| [GHSA-wj29-gm8v-33x8](https://github.com/advisories/GHSA-wj29-gm8v-33x8) (withdrawn) | CRITICAL | Duplicate Advisory: PraisonAI: AICoder Arbitrary File Write and Command Execution via LLM Tool Calls | introduced 0, last_affected 4.6.77 |  | 2026-07-11 |
| [GHSA-3wrm-pm5v-8vq8](https://github.com/advisories/GHSA-3wrm-pm5v-8vq8) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: Jobs API is unauthenticated by default and allows attacker-controlled webhook SSRF | introduced 0, last_affected 4.6.77 |  | 2026-07-10 |
| [GHSA-5c3v-h6hw-4gx7](https://github.com/advisories/GHSA-5c3v-h6hw-4gx7) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: Prompt-injection defense blocks only when 3+ detector families fire simultaneously; realistic single-vector injections pass through unblocked | introduced 0, last_affected 4.6.77 |  | 2026-07-10 |
| [GHSA-w37c-cq55-frjp](https://github.com/advisories/GHSA-w37c-cq55-frjp) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: ContextGatherer include resolution permits absolute and traversal reads outside the workspace | introduced 0, last_affected 4.6.77 |  | 2026-07-10 |
| [GHSA-fwh2-95jw-g4j6](https://github.com/advisories/GHSA-fwh2-95jw-g4j6) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI has Memory State Leakage and Path Traversal in MultiAgent Context Handling | introduced 0, last_affected 1.5.114 |  | 2026-06-19 |
| [GHSA-x44p-gg67-52fc](https://github.com/advisories/GHSA-x44p-gg67-52fc) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: Coarse-Grained Tool Approval Cache Bypasses Per-Invocation Consent for Shell Commands | introduced 0 |  | 2026-06-19 |
| [GHSA-6jcq-6546-qrrw](https://github.com/advisories/GHSA-6jcq-6546-qrrw) (CVE-2026-57144) | HIGH | PraisonAI SandlockSandbox falls back to unrestricted subprocess execution when Landlock is unavailable | introduced 4.5.110, fixed 4.6.61 | 4.6.61 | 2026-06-18 |
| [GHSA-8ccj-p46r-jwqq](https://github.com/advisories/GHSA-8ccj-p46r-jwqq) (CVE-2026-57132) | HIGH | PraisonAI: PRAISONAI_CALL_AUTH=disabled environment variable unconditionally disables authentication | introduced 0, fixed 4.6.61 | 4.6.61 | 2026-06-18 |
| [GHSA-29w3-p9w9-wc47](https://github.com/advisories/GHSA-29w3-p9w9-wc47) (CVE-2026-57145) | CRITICAL | PraisonAI: Arbitrary File Read/Write via \`multiedit\` Tool Without Path Validation | introduced 0, fixed 4.6.61 | 4.6.61 | 2026-06-18 |
| [GHSA-jxcw-qp4h-6jfq](https://github.com/advisories/GHSA-jxcw-qp4h-6jfq) (CVE-2026-57146) | HIGH | PraisonAI A2U incomplete authentication fix leaves current serve command unauthenticated by default | introduced 4.5.115, fixed 4.6.61 | 4.6.61 | 2026-06-18 |
| [GHSA-7qw2-w5rc-37x2](https://github.com/advisories/GHSA-7qw2-w5rc-37x2) (CVE-2026-57142) | HIGH | PraisonAI recipe workflow policy can be bypassed by declaring and YAML-approving dangerous tools outside TEMPLATE.yaml | introduced 4.5.87, fixed 4.6.61 | 4.6.61 | 2026-06-18 |
| [GHSA-f44v-7qgw-9gh9](https://github.com/advisories/GHSA-f44v-7qgw-9gh9) (CVE-2026-57113) | HIGH | PraisonAI GitHub template cache path traversal allows outside-cache file write and directory deletion | introduced 2.6.0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-gcq3-mfvh-3x25](https://github.com/advisories/GHSA-gcq3-mfvh-3x25) (CVE-2026-56839) | HIGH | PraisonAI Code agent tools fail open without a workspace boundary | introduced 0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-p75f-6fp4-p57w](https://github.com/advisories/GHSA-p75f-6fp4-p57w) (CVE-2026-57124) | CRITICAL | PraisonAI: Missing Authentication for Critical Function and Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection') in praisonai | introduced 0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-x92v-rpx6-p6cw](https://github.com/advisories/GHSA-x92v-rpx6-p6cw) (CVE-2026-57122) | HIGH | PraisonAI: Webhook signature verification skipped (fail-open) when secret unset, allowing forged inbound webhooks (WhatsApp & Linear bots) | introduced 0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-892r-p3jq-jp24](https://github.com/advisories/GHSA-892r-p3jq-jp24) (CVE-2026-57116) | CRITICAL | PraisonAI: AgentOS remains unauthenticated after incomplete fix version and allows remote agent invocation | introduced 4.2.1, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-rjvw-7vvw-549v](https://github.com/advisories/GHSA-rjvw-7vvw-549v) (CVE-2026-57114) | HIGH | PraisonAI: Jobs webhook SSRF protection bypass via DNS rebinding | introduced 4.5.126, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-fq2m-6wqh-x44g](https://github.com/advisories/GHSA-fq2m-6wqh-x44g) (CVE-2026-57131) | CRITICAL | PraisonAI: Jobs API exposes agent-execution endpoints with no authentication | introduced 0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-j4hj-7hfh-g2f4](https://github.com/advisories/GHSA-j4hj-7hfh-g2f4) (CVE-2026-57127) | CRITICAL | praisonai: recipe serve auth middleware silently disables itself when no secret is set | introduced 0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-4869-x4pr-q22x](https://github.com/advisories/GHSA-4869-x4pr-q22x) (CVE-2026-57125) | CRITICAL | PraisonAI: Unauthenticated RCE via Jobs API + Approval Bypass | introduced 0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-p4pj-vh7h-6cqh](https://github.com/advisories/GHSA-p4pj-vh7h-6cqh) (CVE-2026-57119) | HIGH | PraisonAI: Unauthenticated Local File Inclusion via agent_file path in PraisonAI Jobs API | introduced 0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-w6h2-fr4q-xvxv](https://github.com/advisories/GHSA-w6h2-fr4q-xvxv) (CVE-2026-57117) | HIGH | PraisonAI: Compute-bridged file tools allow shell command injection | introduced 4.6.10, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-v847-hxxw-3pxg](https://github.com/advisories/GHSA-v847-hxxw-3pxg) (CVE-2026-56838) | HIGH | PraisonAI recipe.run_stream skips dangerous-tool policy enforcement | introduced 4.5.87, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-63v4-w882-g4x2](https://github.com/advisories/GHSA-63v4-w882-g4x2) (CVE-2026-56840) | HIGH | PraisonAI: HTTPApproval dashboard renders tool arguments as raw HTML, allowing approval-page XSS to approve dangerous tools | introduced 4.5.2, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-fc26-m9pf-v56q](https://github.com/advisories/GHSA-fc26-m9pf-v56q) (CVE-2026-56837) | HIGH | PraisonAI LinearBot processes unsigned webhooks when LINEAR_WEBHOOK_SECRET is missing | introduced 4.6.56, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-j7qx-p75m-wp7g](https://github.com/advisories/GHSA-j7qx-p75m-wp7g) (CVE-2026-56834) | HIGH | PraisonAI dynamic-context artifact tools read arbitrary host files outside artifact storage | introduced 3.8.1, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-qvpf-j64c-jmhr](https://github.com/advisories/GHSA-qvpf-j64c-jmhr) (CVE-2026-56835) | HIGH | PraisonAI Slack app_mention bypasses configured user/channel authorization | introduced 3.11.0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-5qw8-f2g9-ff29](https://github.com/advisories/GHSA-5qw8-f2g9-ff29) (CVE-2026-56836) | HIGH | PraisonAI recipe serve Typer command bypasses the non-localhost authentication guard | introduced 4.5.112, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-vmf9-xx9w-86wx](https://github.com/advisories/GHSA-vmf9-xx9w-86wx) (CVE-2026-57112) | HIGH | PraisonAI ToolsMCPServer legacy SSE transport accepts attacker Host/Origin and exposes registered tools | introduced 3.10.0, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-22cj-m4wf-fv2c](https://github.com/advisories/GHSA-22cj-m4wf-fv2c) (CVE-2026-56833) | HIGH | PraisonAI Dynamic Context history and terminal tools read files outside configured storage via path traversal | introduced 3.8.1, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-8579-rgg5-ph2m](https://github.com/advisories/GHSA-8579-rgg5-ph2m) (CVE-2026-56832) | HIGH | PraisonAI DiscordApproval accepts unrelated channel messages as dangerous-tool approvals | introduced 4.5.2, fixed 4.6.59 | 4.6.59 | 2026-06-18 |
| [GHSA-xcmw-grxf-wjhj](https://github.com/advisories/GHSA-xcmw-grxf-wjhj) (CVE-2026-44334) | HIGH | PraisonAI has unauthenticated RCE via \`tool_override.py\` (CVE-2026-40287 patch bypass) | introduced 4.5.139, fixed 4.6.32 | 4.6.32 | 2026-05-06 |
| [GHSA-rg3h-x3jw-7jm5](https://github.com/advisories/GHSA-rg3h-x3jw-7jm5) (CVE-2026-41496) | HIGH | PraisonAI: SQL Injection via unvalidated \`table_prefix\` in 9 conversation store backends (incomplete fix for CVE-2026-40315) | introduced 0, fixed 4.5.149 | 4.5.149 | 2026-04-17 |
| [GHSA-9qhq-v63v-fv3j](https://github.com/advisories/GHSA-9qhq-v63v-fv3j) (CVE-2026-41497) | CRITICAL | PraisonAI has an incomplete fix for CVE-2026-34935 - OS Command Injection | introduced 0, fixed 4.5.149 | 4.5.149 | 2026-04-17 |
| [GHSA-2g3w-cpc4-chr4](https://github.com/advisories/GHSA-2g3w-cpc4-chr4) (CVE-2026-40156) | HIGH | PraisonAI Vulnerable to Implicit Execution of Arbitrary Code via Automatic \`tools.py\` Loading | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-hwg5-x759-7wjg](https://github.com/advisories/GHSA-hwg5-x759-7wjg) (CVE-2026-39891) | HIGH | PraisonAI has Template Injection in Agent Tool Definitions | introduced 0, fixed 4.5.115 | 4.5.115 | 2026-04-08 |
| [GHSA-f292-66h9-fpmf](https://github.com/advisories/GHSA-f292-66h9-fpmf) (CVE-2026-39889) | HIGH | PraisonAI Has Unauthenticated SSE Event Stream that Exposes All Agent Activity in A2U Server | introduced 0, fixed 4.5.115 | 4.5.115 | 2026-04-08 |
| [GHSA-32vr-5gcf-3pw2](https://github.com/advisories/GHSA-32vr-5gcf-3pw2) (CVE-2026-39890) | CRITICAL | PraisonAI Vulnerable to Remote Code Execution via YAML Deserialization in Agent Definition Loading | introduced 0, fixed 4.5.115 | 4.5.115 | 2026-04-08 |
| [GHSA-98f9-fqg5-hvq5](https://github.com/advisories/GHSA-98f9-fqg5-hvq5) (CVE-2026-34953) | CRITICAL | PraisonAI Has Authentication Bypass via OAuthManager.validate_token() | introduced 0, fixed 4.5.97 | 4.5.97 | 2026-04-01 |
| [GHSA-cfh6-vr3j-qc3g](https://github.com/advisories/GHSA-cfh6-vr3j-qc3g) (CVE-2026-34952) | CRITICAL | PraisonAI Has Missing Authentication in WebSocket Gateway | introduced 0, fixed 4.5.97 | 4.5.97 | 2026-04-01 |
| [GHSA-r4f2-3m54-pp7q](https://github.com/advisories/GHSA-r4f2-3m54-pp7q) (CVE-2026-34955) | HIGH | PraisonAI Has Sandbox Escape via shell=True and Bypassable Blocklist in SubprocessSandbox | introduced 0, fixed 4.5.97 | 4.5.97 | 2026-04-01 |
| [GHSA-x6m9-gxvr-7jpv](https://github.com/advisories/GHSA-x6m9-gxvr-7jpv) (CVE-2026-34936) | HIGH | PraisonAI: SSRF via Unvalidated api_base in passthrough() Fallback | introduced 0, fixed 4.5.90 | 4.5.90 | 2026-04-01 |
| [GHSA-8w9j-hc3g-3g7f](https://github.com/advisories/GHSA-8w9j-hc3g-3g7f) (CVE-2026-34939) | MODERATE | PraisonAI Has ReDoS via Unvalidated User-Controlled Regex in MCPToolIndex.search_tools() | introduced 0, fixed 4.5.90 | 4.5.90 | 2026-04-01 |
| [GHSA-9cq8-3v94-434g](https://github.com/advisories/GHSA-9cq8-3v94-434g) (CVE-2026-34934) | CRITICAL | PraisonAI Has Second-Order SQL Injection in \`get_all_user_threads\` | introduced 0, fixed 4.5.90 | 4.5.90 | 2026-04-01 |
| [GHSA-9gm9-c8mq-vq7m](https://github.com/advisories/GHSA-9gm9-c8mq-vq7m) (CVE-2026-34935) | CRITICAL | PraisonAI: OS Command Injection in MCPHandler.parse_mcp_command() | introduced 4.5.15, fixed 4.5.69 | 4.5.69 | 2026-04-01 |
