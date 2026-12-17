---
id: "ghsa-package-pypi-praisonaiagents"
title: "praisonaiagents"
aliases:
  - "PyPI/praisonaiagents"
  - "praisonaiagents (PyPI)"
  - "pkg:pypi/praisonaiagents"
ghsaPackage:
  ecosystem: "PyPI"
  name: "praisonaiagents"
  advisories: 58
  high: 32
  moderate: 16
  critical: 10
  latest: "2026-10-08"
---

# praisonaiagents

Security advisories reviewed by GitHub for the PyPI package praisonaiagents: 58 advisories (10 critical, 32 high, 16 moderate), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=PyPI&q=praisonaiagents>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c44f-37qr-gw3f](../../2026/10/GHSA-c44f-37qr-gw3f.md) (CVE-2026-61443) | HIGH | PraisonAI: SkillTools Executes Scripts Without Path Containment Validation | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-4gfv-wg42-7jw5](../../2026/10/GHSA-4gfv-wg42-7jw5.md) (CVE-2026-61437) | HIGH | PraisonAI: Unsafe Dynamic Module Loading Leads to Arbitrary Code Execution via tools.py in AgentFlow | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-4xxv-6wmf-xf45](https://github.com/advisories/GHSA-4xxv-6wmf-xf45) (CVE-2026-61432) | MODERATE | PraisonAI: FastContext path resolution permits absolute and traversal reads outside the workspace | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-m6wp-h223-4c8g](../../2026/10/GHSA-m6wp-h223-4c8g.md) (CVE-2026-61446) | HIGH | PraisonAI: Plugin Auto-Discovery Executes Arbitrary Python Files Without Verification | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-2xv2-w8cq-5gxw](../../2026/10/GHSA-2xv2-w8cq-5gxw.md) (CVE-2026-61447) | CRITICAL | PraisonAI: CodeAgent Executes LLM-Generated Code Without Sandboxing and Leaks All Environment Secrets | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-29r9-67vg-qj56](https://github.com/advisories/GHSA-29r9-67vg-qj56) (CVE-2026-60087) | MODERATE | PraisonAI: Human-in-the-loop tool approval is cached by tool name and silently reused for all subsequent calls with arbitrary arguments | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-qg25-6gc4-48mg](../../2026/10/GHSA-qg25-6gc4-48mg.md) (CVE-2026-61430) | HIGH | PraisonAI: DNS rebinding bypass in \`web_crawl\` SSRF protection allows internal response disclosure | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-qjw5-xwrp-xwpq](https://github.com/advisories/GHSA-qjw5-xwrp-xwpq) (CVE-2026-60089) | MODERATE | PraisonAI: Project config can auto-save agent output outside the project root | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-08 |
| [GHSA-6g59-gm2v-qhvq](../../2026/10/GHSA-6g59-gm2v-qhvq.md) (CVE-2026-61429) | HIGH | PraisonAI: Crawl4AI/Chromium backend is also affected by the \`web_crawl\` SSRF validation bypass | introduced 0, fixed 1.6.78 | 1.6.78 | 2026-10-07 |
| [GHSA-gxmw-5f7x-6g22](https://github.com/advisories/GHSA-gxmw-5f7x-6g22) (CVE-2026-55527) | HIGH | praisonaiagents vulnerable to arbitrary file write via unsanitized \`user_id\` in \`FileMemory.\_\_init\_\_()\` — path traversal to any writable location | introduced 0, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-cfxv-8fw8-rwpv](https://github.com/advisories/GHSA-cfxv-8fw8-rwpv) (CVE-2026-55530) | MODERATE | praisonaiagents: ast_grep_rewrite rewrites arbitrary files without the @require_approval gate enforced on every sibling mutation tool | introduced 0, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-vg6p-v9vm-6fgj](https://github.com/advisories/GHSA-vg6p-v9vm-6fgj) (CVE-2026-55524) | HIGH | praisonaiagents vulnerable to SSRF in web_crawl tool via redirect-following and DNS rebinding (validate-then-fetch gap) | introduced 0, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-x44h-65qv-cw74](https://github.com/advisories/GHSA-x44h-65qv-cw74) (CVE-2026-55526) | HIGH | praisonaiagents has an SSRF protection bypass in \`spider_tools.\_host_is_blocked()\` via DNS-resolved hostnames (\`127.0.0.1.nip.io\`) | introduced 0, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-7g3p-92qq-8wvh](https://github.com/advisories/GHSA-7g3p-92qq-8wvh) (CVE-2026-55528) | HIGH | praisonaiagents: AgentServer declares auth_token but never enforces it on any route | introduced 0, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-8hjw-25cg-g52h](https://github.com/advisories/GHSA-8hjw-25cg-g52h) (CVE-2026-55523) | HIGH | praisonaiagents has a \`web_crawl\` SSRF protection bypass via unchecked redirect targets | introduced 1.5.128, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-hxmv-c4g6-5fqc](https://github.com/advisories/GHSA-hxmv-c4g6-5fqc) (CVE-2026-55522) | HIGH | PraisonAI workflow include bypasses tools.py autoload opt-in and executes included recipe code | introduced 0.12.12, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-5r34-2g38-6569](https://github.com/advisories/GHSA-5r34-2g38-6569) (CVE-2026-55525) | HIGH | praisonaiagents web_crawl vulnerable to SSRF via redirect-following | introduced 0, fixed 1.6.58 | 1.6.58 | 2026-08-25 |
| [GHSA-f352-4x87-wmjh](https://github.com/advisories/GHSA-f352-4x87-wmjh) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: SkillTools Executes Scripts Without Path Containment Validation | introduced 0, last_affected 1.6.77 |  | 2026-07-15 |
| [GHSA-q359-rmv4-56fg](https://github.com/advisories/GHSA-q359-rmv4-56fg) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Plugin Auto-Discovery Executes Arbitrary Python Files Without Verification | introduced 0, last_affected 1.6.77 |  | 2026-07-15 |
| [GHSA-92x2-g374-gcvx](https://github.com/advisories/GHSA-92x2-g374-gcvx) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: DNS rebinding bypass in \`web_crawl\` SSRF protection allows internal response disclosure | introduced 0, last_affected 1.6.77 |  | 2026-07-15 |
| [GHSA-r3xw-gcpr-rf26](https://github.com/advisories/GHSA-r3xw-gcpr-rf26) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: Human-in-the-loop tool approval is cached by tool name and silently reused for all subsequent calls with arbitrary arguments | introduced 0, last_affected 1.6.77 |  | 2026-07-15 |
| [GHSA-rc3q-9pxg-3jhr](https://github.com/advisories/GHSA-rc3q-9pxg-3jhr) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Crawl4AI/Chromium backend is also affected by the \`web_crawl\` SSRF validation bypass | introduced 0, last_affected 1.6.77 |  | 2026-07-11 |
| [GHSA-c6pq-cprj-62fw](https://github.com/advisories/GHSA-c6pq-cprj-62fw) (withdrawn) | HIGH | Duplicate Advisory: PraisonAI: Unsafe Dynamic Module Loading Leads to Arbitrary Code Execution via tools.py in AgentFlow | introduced 0, last_affected 1.6.77 |  | 2026-07-10 |
| [GHSA-3f4v-mp44-x4x2](https://github.com/advisories/GHSA-3f4v-mp44-x4x2) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: FastContext path resolution permits absolute and traversal reads outside the workspace | introduced 0, last_affected 1.6.77 |  | 2026-07-10 |
| [GHSA-rrqj-82cc-g6h4](https://github.com/advisories/GHSA-rrqj-82cc-g6h4) (withdrawn) | MODERATE | Duplicate Advisory: PraisonAI: Project config can auto-save agent output outside the project root | introduced 0, last_affected 1.6.77 |  | 2026-07-10 |
| [GHSA-4pcv-mg8v-vrgf](https://github.com/advisories/GHSA-4pcv-mg8v-vrgf) (CVE-2026-57143) | HIGH | PraisonAI: Server-Side Request Forgery (SSRF) in SearxNG / search_web tools via attacker-controlled searxng_url parameter | introduced 0, fixed 1.6.61 | 1.6.61 | 2026-06-18 |
| [GHSA-c969-5x3p-vq3v](https://github.com/advisories/GHSA-c969-5x3p-vq3v) (CVE-2026-57130) | HIGH | PraisonAI: IMAP Command Injection via Unsanitized Email Search Parameters | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-x8cv-xmq7-p8xp](https://github.com/advisories/GHSA-x8cv-xmq7-p8xp) (CVE-2026-57118) | CRITICAL | PraisonAI AgentTeam.launch exposes unauthenticated remote agent listing and invocation endpoints | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-2rcg-mm5h-xchx](https://github.com/advisories/GHSA-2rcg-mm5h-xchx) (CVE-2026-57129) | HIGH | PraisonAI: Arbitrary File Read via \`@file:\` Mention Path Traversal | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-vxgj-xg5c-p4h7](https://github.com/advisories/GHSA-vxgj-xg5c-p4h7) (CVE-2026-57126) | HIGH | praisonaiagents: SSRF guard validates literal IPs only and never resolves DNS | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-4869-x4pr-q22x](https://github.com/advisories/GHSA-4869-x4pr-q22x) (CVE-2026-57125) | CRITICAL | PraisonAI: Unauthenticated RCE via Jobs API + Approval Bypass | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-x227-pf99-vffg](https://github.com/advisories/GHSA-x227-pf99-vffg) (CVE-2026-57123) | CRITICAL | PraisonAI: MCP SSE transport binds 0.0.0.0 with no authentication and no Origin validation; bundled SecurityConfig is never wired in | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-pv2j-rghr-v5r9](https://github.com/advisories/GHSA-pv2j-rghr-v5r9) (CVE-2026-57120) | MODERATE | PraisonAI: execute_code sandbox bypass: str.format C-level attribute access reads every blocklisted dunder | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-6h9p-93hq-q7h6](https://github.com/advisories/GHSA-6h9p-93hq-q7h6) (CVE-2026-57115) | MODERATE | PraisonAI: SpiderTools redirect-target SSRF protection bypass | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-vmf9-xx9w-86wx](https://github.com/advisories/GHSA-vmf9-xx9w-86wx) (CVE-2026-57112) | HIGH | PraisonAI ToolsMCPServer legacy SSE transport accepts attacker Host/Origin and exposes registered tools | introduced 0.6.0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-35w5-pcw4-jx94](https://github.com/advisories/GHSA-35w5-pcw4-jx94) (CVE-2026-57128) | MODERATE | PraisonAI: Unauthenticated Event Injection via SSE \`/publish\` Endpoint | introduced 0, fixed 1.6.59 | 1.6.59 | 2026-06-18 |
| [GHSA-4mr5-g6f9-cfrh](https://github.com/advisories/GHSA-4mr5-g6f9-cfrh) (CVE-2026-47392) | CRITICAL | PraisonAI vulnerable to sandbox escape via \`print.\_\_self\_\_\` builtins module leak in \`execute_code\` (subprocess mode) | introduced 0, fixed 1.6.40 | 1.6.40 | 2026-05-29 |
| [GHSA-5cxw-77wg-jrf3](https://github.com/advisories/GHSA-5cxw-77wg-jrf3) (CVE-2026-47395) | MODERATE | PraisonAI CLI automatically resolves @url mentions in prompt text and can read loopback URLs into model context | introduced 0, fixed 1.6.40 | 1.6.40 | 2026-05-29 |
| [GHSA-5c6w-wwfq-7qqm](https://github.com/advisories/GHSA-5c6w-wwfq-7qqm) (CVE-2026-47390) | MODERATE | PraisonAI spider_tools SSRF protection bypass via alternate loopback host encodings | introduced 0, fixed 1.6.40 | 1.6.40 | 2026-05-29 |
| [GHSA-gmjg-hv98-qggq](https://github.com/advisories/GHSA-gmjg-hv98-qggq) (CVE-2026-44339) | HIGH | PraisonAI has unsafe tool resolution in \`ToolExecutionMixin.execute_tool\`: undeclared \`\_\_main\_\_\` callables execute | introduced 0, fixed 1.6.37 | 1.6.37 | 2026-05-11 |
| [GHSA-q9pw-vmhh-384g](https://github.com/advisories/GHSA-q9pw-vmhh-384g) (CVE-2026-44335) | HIGH | PraisonAI has an SSRF bypass | introduced 0, fixed 1.6.32 | 1.6.32 | 2026-05-06 |
| [GHSA-rg3h-x3jw-7jm5](https://github.com/advisories/GHSA-rg3h-x3jw-7jm5) (CVE-2026-41496) | HIGH | PraisonAI: SQL Injection via unvalidated \`table_prefix\` in 9 conversation store backends (incomplete fix for CVE-2026-40315) | introduced 0, fixed 1.6.8 | 1.6.8 | 2026-04-17 |
| [GHSA-8x8f-54wf-vv92](https://github.com/advisories/GHSA-8x8f-54wf-vv92) (CVE-2026-40289) | CRITICAL | PraisonAI Browser Server allows unauthenticated WebSocket clients to hijack connected extension sessions | introduced 0, fixed 1.5.140 | 1.5.140 | 2026-04-10 |
| [GHSA-vc46-vw85-3wvm](https://github.com/advisories/GHSA-vc46-vw85-3wvm) (CVE-2026-40288) | CRITICAL | PraisonAI has critical RCE via \`type: job\` workflow YAML | introduced 0, fixed 1.5.140 | 1.5.140 | 2026-04-10 |
| [GHSA-g985-wjh9-qxxc](https://github.com/advisories/GHSA-g985-wjh9-qxxc) (CVE-2026-40287) | HIGH | PraisonAI Vulnerable to RCE via Automatic tools.py Import | introduced 0, fixed 1.5.140 | 1.5.140 | 2026-04-10 |
| [GHSA-ffp3-3562-8cv3](https://github.com/advisories/GHSA-ffp3-3562-8cv3) (CVE-2026-56074) | MODERATE | PraisonAI: Coarse-Grained Tool Approval Cache Bypasses Per-Invocation Consent for Shell Commands | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-qq9r-63f6-v542](https://github.com/advisories/GHSA-qq9r-63f6-v542) (CVE-2026-40160) | HIGH | PraisonAIAgents: SSRF via unvalidated URL in \`web_crawl\` httpx fallback | introduced 0.13.23, fixed 1.5.128 | 1.5.128 | 2026-04-10 |
| [GHSA-x462-jjpc-q4q4](https://github.com/advisories/GHSA-x462-jjpc-q4q4) | HIGH | PraisonAI: Cross-Origin Agent Execution via Hardcoded Wildcard CORS and Missing Authentication on AGUI Endpoint | introduced 0, fixed 4.5.128 | 4.5.128 | 2026-04-10 |
| [GHSA-7j2f-xc8p-fjmq](https://github.com/advisories/GHSA-7j2f-xc8p-fjmq) (CVE-2026-40152) | MODERATE | PraisonAIAgents: Path Traversal via Unvalidated Glob Pattern in list_files Bypasses Workspace Boundary | introduced 0, fixed 1.5.128 | 1.5.128 | 2026-04-10 |
| [GHSA-v8g7-9q6v-p3x8](https://github.com/advisories/GHSA-v8g7-9q6v-p3x8) (CVE-2026-40153) | HIGH | PraisonAIAgents: Environment Variable Secret Exfiltration via os.path.expandvars() Bypassing shell=False in Shell Tool | introduced 0, fixed 1.5.128 | 1.5.128 | 2026-04-10 |
| [GHSA-8f4v-xfm9-3244](https://github.com/advisories/GHSA-8f4v-xfm9-3244) (CVE-2026-40150) | HIGH | PraisonAIAgents has SSRF and Local File Read via Unvalidated URLs in web_crawl Tool | introduced 0, fixed 1.5.128 | 1.5.128 | 2026-04-10 |
| [GHSA-grrg-5cg9-58pf](https://github.com/advisories/GHSA-grrg-5cg9-58pf) (CVE-2026-40117) | MODERATE | PraisonAIAgents: Arbitrary File Read via read_skill_file Missing Workspace Boundary and Approval Gate | introduced 0, fixed 1.5.128 | 1.5.128 | 2026-04-10 |
| [GHSA-v7px-3835-7gjx](https://github.com/advisories/GHSA-v7px-3835-7gjx) (CVE-2026-40111) | CRITICAL | PraisonAIAgents has an OS Command Injection via shell=True in Memory Hooks Executor (memory/hooks.py) | introduced 0, fixed 1.5.128 | 1.5.128 | 2026-04-10 |
| [GHSA-766v-q9x3-g744](https://github.com/advisories/GHSA-766v-q9x3-g744) (CVE-2026-56078) | MODERATE | PraisonAI has Memory State Leakage and Path Traversal in MultiAgent Context Handling | introduced 0, fixed 1.5.115 | 1.5.115 | 2026-04-08 |
| [GHSA-qf73-2hrx-xprp](https://github.com/advisories/GHSA-qf73-2hrx-xprp) (CVE-2026-39888) | CRITICAL | PraisonAI has sandbox escape via exception frame traversal in \`execute_code\` (subprocess mode) | introduced 0, fixed 1.5.115 | 1.5.115 | 2026-04-08 |
| [GHSA-44c2-3rw4-5gvh](https://github.com/advisories/GHSA-44c2-3rw4-5gvh) (CVE-2026-34954) | HIGH | PraisonAI Has SSRF in FileTools.download_file() via Unvalidated URL | introduced 0, fixed 1.5.95 | 1.5.95 | 2026-04-01 |
| [GHSA-w37c-qqfp-c67f](https://github.com/advisories/GHSA-w37c-qqfp-c67f) (CVE-2026-34937) | HIGH | PraisonAI: Shell Injection in run_python() via Unescaped \$() Substitution | introduced 0, fixed 1.5.90 | 1.5.90 | 2026-04-01 |
| [GHSA-6vh2-h83c-9294](https://github.com/advisories/GHSA-6vh2-h83c-9294) (CVE-2026-34938) | CRITICAL | PraisonAI: Python Sandbox Escape via str Subclass startswith() Override in execute_code | introduced 0, fixed 1.5.90 | 1.5.90 | 2026-04-01 |
