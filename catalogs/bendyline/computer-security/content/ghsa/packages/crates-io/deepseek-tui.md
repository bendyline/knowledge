---
id: "ghsa-package-crates-io-deepseek-tui"
title: "deepseek-tui"
aliases:
  - "crates.io/deepseek-tui"
  - "deepseek-tui (crates.io)"
  - "pkg:cargo/deepseek-tui"
ghsaPackage:
  ecosystem: "crates.io"
  name: "deepseek-tui"
  advisories: 13
  high: 10
  critical: 3
  latest: "2026-09-04"
---

# deepseek-tui

Security advisories reviewed by GitHub for the crates.io package deepseek-tui: 13 advisories (3 critical, 10 high), most recently published 2026-09-04. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=crates.io&q=deepseek-tui>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gx45-xrj5-g6c4](https://github.com/advisories/GHSA-gx45-xrj5-g6c4) (CVE-2026-75911) | HIGH | CodeWhale: Project config \`allow_shell\` override enables arbitrary shell command execution via cloned repository | introduced 0.8.6, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-wrj3-vj8c-784f](https://github.com/advisories/GHSA-wrj3-vj8c-784f) (CVE-2026-75858) | HIGH | CodeWhale: rlm_eval auto-approves arbitrary Python execution, bypassing the user's approval policy (RCE) | introduced 0.8.33, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-c6mw-8xh8-gpq6](https://github.com/advisories/GHSA-c6mw-8xh8-gpq6) (CVE-2026-75912) | HIGH | CodeWhale: Argument Injection in \`git_blame\` Tool Allows Arbitrary File Read Without Approval | introduced 0.3.27, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-6v2g-fpxh-pmmh](https://github.com/advisories/GHSA-6v2g-fpxh-pmmh) (CVE-2026-75856) | CRITICAL | CodeWhale: SSRF‌ bypass - TOCTOU on DNS failure for DNS pinning | introduced 0.8.5, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-h539-c7r8-3xq4](https://github.com/advisories/GHSA-h539-c7r8-3xq4) (CVE-2026-75915) | HIGH | CodeWhale: js_execution leaks parent environment to model context via missing env scrub | introduced 0.8.32, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-7j5w-7r7x-9v27](https://github.com/advisories/GHSA-7j5w-7r7x-9v27) (CVE-2026-75913) | HIGH | CodeWhale: Argument Injection in \`git_show\` Tool Allows Arbitrary File Write Without Approval | introduced 0.3.27, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-g29h-pfmp-qp9r](https://github.com/advisories/GHSA-g29h-pfmp-qp9r) (CVE-2026-75857) | HIGH | CodeWhale: exec_shell_interact sends LLM-controlled input to a running shell without an approval prompt (privilege escalation) | introduced 0.3.10, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-62f5-cp2p-vq95](https://github.com/advisories/GHSA-62f5-cp2p-vq95) (CVE-2026-75859) | HIGH | CodeWhale: Project config \`instructions\` override enables arbitrary file read into AI system prompt via cloned repository | introduced 0.8.8 |  | 2026-09-04 |
| [GHSA-w7wx-5q49-r59w](https://github.com/advisories/GHSA-w7wx-5q49-r59w) (CVE-2026-75914) | HIGH | CodeWhale: image_analyze follows workspace symlinks, leaking external file bytes | introduced 0.8.32, last_affected 0.8.41 |  | 2026-09-04 |
| [GHSA-72w5-pf8h-xfp4](https://github.com/advisories/GHSA-72w5-pf8h-xfp4) (CVE-2026-45374) | CRITICAL | DeepSeek TUI: task_create Insecure Defaults Enable RCE via Prompt Injection in Project Files | introduced 0, fixed 0.8.26 | 0.8.26 | 2026-05-14 |
| [GHSA-88gh-2526-gfrr](https://github.com/advisories/GHSA-88gh-2526-gfrr) (CVE-2026-45373) | HIGH | DeepSeek TUI has SSRF‌ IPV6 bypass | introduced 0, fixed 0.8.26 | 0.8.26 | 2026-05-14 |
| [GHSA-wx44-2q6h-j6p8](https://github.com/advisories/GHSA-wx44-2q6h-j6p8) (CVE-2026-45311) | CRITICAL | DeepSeek TUI: run_tests Tool Enables RCE via Malicious Repository Without Approval | introduced 0.3.0, fixed 0.8.23 | 0.8.23 | 2026-05-14 |
| [GHSA-96ff-gc8g-wpvg](https://github.com/advisories/GHSA-96ff-gc8g-wpvg) (CVE-2026-45310) | HIGH | DeepSeek TUI has SSRF via HTTP Redirect Bypass in fetch_url Tool | introduced 0, fixed 0.8.22 | 0.8.22 | 2026-05-14 |
