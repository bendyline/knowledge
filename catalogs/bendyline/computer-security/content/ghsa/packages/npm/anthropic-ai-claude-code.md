---
id: "ghsa-package-npm-anthropic-ai-claude-code"
title: "@anthropic-ai/claude-code"
aliases:
  - "npm/@anthropic-ai/claude-code"
  - "@anthropic-ai/claude-code (npm)"
  - "pkg:npm/@anthropic-ai/claude-code"
ghsaPackage:
  ecosystem: "npm"
  name: "@anthropic-ai/claude-code"
  advisories: 30
  high: 24
  moderate: 4
  low: 2
  latest: "2026-11-09"
---

# @anthropic-ai/claude-code

Security advisories reviewed by GitHub for the npm package @anthropic-ai/claude-code: 30 advisories (24 high, 4 moderate, 2 low), most recently published 2026-11-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40anthropic-ai%2Fclaude-code>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5xjx-9qx6-jcrv](../../2026/11/GHSA-5xjx-9qx6-jcrv.md) (CVE-2026-88968) | HIGH | Claude Code: TOCTOU Race in Edit Tool Allows File Writes Outside the Workspace | introduced 0, fixed 2.1.251 | 2.1.251 | 2026-11-09 |
| [GHSA-pq7j-f95f-qfcv](../../2026/10/GHSA-pq7j-f95f-qfcv.md) (CVE-2026-86063) | HIGH | Claude Code: Plugin Hash Pin Bypass Allows Bypass of Hash Pinning | introduced 0, fixed 2.1.179 | 2.1.179 | 2026-10-15 |
| [GHSA-7835-87q9-rgvv](https://github.com/advisories/GHSA-7835-87q9-rgvv) (CVE-2026-55607) | HIGH | Claude Code: Sandbox Escape via Git Worktree Path Confusion Allows Unsandboxed Code Execution | introduced 2.1.38, fixed 2.1.163 | 2.1.163 | 2026-07-24 |
| [GHSA-4vp2-6q8c-pvq2](https://github.com/advisories/GHSA-4vp2-6q8c-pvq2) (CVE-2026-46406) | MODERATE | @anthropic-ai/claude-code has an Insecure Temporary File in /copy Command that Enables Response Disclosure and Symlink-Based File Write | introduced 2.1.59, fixed 2.1.128 | 2.1.128 | 2026-06-25 |
| [GHSA-fg94-h982-f3mm](https://github.com/advisories/GHSA-fg94-h982-f3mm) (CVE-2026-54316) | MODERATE | Claude Code: Out-of-Band Data Exfiltration via Pre-Approved HuggingFace Domain in WebFetch | introduced 0.2.54, fixed 2.1.163 | 2.1.163 | 2026-06-17 |
| [GHSA-q5hj-mxqh-vv77](https://github.com/advisories/GHSA-q5hj-mxqh-vv77) (CVE-2026-40068) | HIGH | Claude Code: Trust Dialog Bypass via Git Worktree Spoofing Allows Arbitrary Code Execution | introduced 2.1.63, fixed 2.1.84 | 2.1.84 | 2026-04-24 |
| [GHSA-vp62-r36r-9xqp](https://github.com/advisories/GHSA-vp62-r36r-9xqp) (CVE-2026-39861) | HIGH | Claude Code: Sandbox Escape via Symlink Following Allows Arbitrary File Write Outside Workspace | introduced 0, fixed 2.1.64 | 2.1.64 | 2026-04-21 |
| [GHSA-5cwg-9f6j-9jvx](https://github.com/advisories/GHSA-5cwg-9f6j-9jvx) (CVE-2026-35603) | MODERATE | Claude Code: Insecure System-Wide Configuration Loading Enables Local Privilege Escalation on Windows | introduced 0, fixed 2.1.75 | 2.1.75 | 2026-04-17 |
| [GHSA-mmgp-wc2j-qcv7](https://github.com/advisories/GHSA-mmgp-wc2j-qcv7) (CVE-2026-33068) | HIGH | Claude Code has a Workspace Trust Dialog Bypass via Repo-Controlled Settings File | introduced 0, fixed 2.1.53 | 2.1.53 | 2026-03-19 |
| [GHSA-ff64-7w26-62rf](https://github.com/advisories/GHSA-ff64-7w26-62rf) (CVE-2026-25725) | HIGH | Claude Code has Sandbox Escape via Persistent Configuration Injection in settings.json | introduced 0, fixed 2.1.2 | 2.1.2 | 2026-02-06 |
| [GHSA-4q92-rfm6-2cqx](https://github.com/advisories/GHSA-4q92-rfm6-2cqx) (CVE-2026-25724) | LOW | Claude Code has Permission Deny Bypass Through Symbolic Links | introduced 0, fixed 2.1.7 | 2.1.7 | 2026-02-06 |
| [GHSA-mhg7-666j-cqg4](https://github.com/advisories/GHSA-mhg7-666j-cqg4) (CVE-2026-25723) | HIGH | Claude Code Vulnerable to Command Injection via Piped sed Command Bypasses File Write Restrictions | introduced 0, fixed 2.0.55 | 2.0.55 | 2026-02-06 |
| [GHSA-66q4-vfjg-2qhh](https://github.com/advisories/GHSA-66q4-vfjg-2qhh) (CVE-2026-25722) | HIGH | Claude Code Vulnerable to Command Injection via Directory Change Bypasses Write Protection | introduced 0, fixed 2.0.57 | 2.0.57 | 2026-02-06 |
| [GHSA-qgqw-h4xq-7w8w](https://github.com/advisories/GHSA-qgqw-h4xq-7w8w) (CVE-2026-24887) | HIGH | Claude Code has a Command Injection in find Command Bypasses User Approval Prompt | introduced 0, fixed 2.0.72 | 2.0.72 | 2026-02-03 |
| [GHSA-q728-gf8j-w49r](https://github.com/advisories/GHSA-q728-gf8j-w49r) (CVE-2026-24053) | HIGH | Claude Code has a Path Restriction Bypass via ZSH Clobber which Allows Arbitrary File Writes | introduced 0, fixed 2.0.74 | 2.0.74 | 2026-02-03 |
| [GHSA-vhw5-3g5m-8ggf](https://github.com/advisories/GHSA-vhw5-3g5m-8ggf) (CVE-2026-24052) | HIGH | Claude Code has a Domain Validation Bypass which Allows Automatic Requests to Attacker-Controlled Domains | introduced 0, fixed 1.0.111 | 1.0.111 | 2026-02-03 |
| [GHSA-jh7p-qr78-84p7](https://github.com/advisories/GHSA-jh7p-qr78-84p7) (CVE-2026-21852) | MODERATE | Claude Code Leaks Data via Malicious Environment Configuration Before Trust Confirmation | introduced 0, fixed 2.0.65 | 2.0.65 | 2026-01-21 |
| [GHSA-xq4m-mc3c-vvg3](https://github.com/advisories/GHSA-xq4m-mc3c-vvg3) (CVE-2025-66032) | HIGH | Claude Code Command Validation Bypass Allows Arbitrary Code Execution | introduced 0, fixed 1.0.93 | 1.0.93 | 2025-12-03 |
| [GHSA-7mv8-j34q-vp7q](https://github.com/advisories/GHSA-7mv8-j34q-vp7q) (CVE-2025-64755) | HIGH | @anthropic-ai/claude-code has Sed Command Validation Bypass that Allows Arbitrary File Writes | introduced 0, fixed 2.0.31 | 2.0.31 | 2025-11-20 |
| [GHSA-5hhx-v7f6-x7gv](https://github.com/advisories/GHSA-5hhx-v7f6-x7gv) (CVE-2025-65099) | HIGH | Claude Code vulnerable to command execution prior to startup trust dialog | introduced 0, fixed 1.0.39 | 1.0.39 | 2025-11-19 |
| [GHSA-66m2-gx93-v996](https://github.com/advisories/GHSA-66m2-gx93-v996) (CVE-2025-59829) | LOW | Claude Code permission deny bypass through symlink | introduced 0, fixed 1.0.120 | 1.0.120 | 2025-10-03 |
| [GHSA-4fgq-fpq9-mr3g](https://github.com/advisories/GHSA-4fgq-fpq9-mr3g) (CVE-2025-59536) | HIGH | Claude Code can execute commands prior to the startup trust dialog | introduced 0, fixed 1.0.111 | 1.0.111 | 2025-10-03 |
| [GHSA-2jjv-qf24-vfm4](https://github.com/advisories/GHSA-2jjv-qf24-vfm4) (CVE-2025-59828) | HIGH | Claude Code Vulnerable to Arbitrary Code Execution via Plugin Autoloading with Specific Yarn Versions | introduced 0, fixed 1.0.39 | 1.0.39 | 2025-09-24 |
| [GHSA-j4h9-wv2m-wrf7](https://github.com/advisories/GHSA-j4h9-wv2m-wrf7) (CVE-2025-59041) | HIGH | Claude Code vulnerable to arbitrary code execution caused by maliciously configured git email | introduced 0, fixed 1.0.105 | 1.0.105 | 2025-09-10 |
| [GHSA-qxfv-fcpc-w36x](https://github.com/advisories/GHSA-qxfv-fcpc-w36x) (CVE-2025-58764) | HIGH | Claude Code rg vulnerability does not protect against approval prompt bypass | introduced 0, fixed 1.0.105 | 1.0.105 | 2025-09-10 |
| [GHSA-ph6w-f82w-28w6](https://github.com/advisories/GHSA-ph6w-f82w-28w6) | HIGH | Claude Code Vulnerable to Arbitrary Code Execution Due to Insufficient Startup Warning | introduced 0, fixed 1.0.87 | 1.0.87 | 2025-09-03 |
| [GHSA-x5gv-jw7f-j6xj](https://github.com/advisories/GHSA-x5gv-jw7f-j6xj) (CVE-2025-55284) | HIGH | Claude Code's Permissive Default Allowlist Enables Unauthorized File Read and Network Exfiltration in Claude Code | introduced 0, fixed 1.0.4 | 1.0.4 | 2025-08-18 |
| [GHSA-x56v-x2h6-7j34](https://github.com/advisories/GHSA-x56v-x2h6-7j34) (CVE-2025-54795) | HIGH | Claude Code echo command allowed bypass of user approval prompt for command execution | introduced 0, fixed 1.0.20 | 1.0.20 | 2025-08-04 |
| [GHSA-pmw4-pwvc-3hx2](https://github.com/advisories/GHSA-pmw4-pwvc-3hx2) (CVE-2025-54794) | HIGH | Claude Code Research Preview has a Path Restriction Bypass which could allow unauthorized file access | introduced 0, fixed 0.2.111 | 0.2.111 | 2025-08-04 |
| [GHSA-9f65-56v6-gxw7](https://github.com/advisories/GHSA-9f65-56v6-gxw7) (CVE-2025-52882) | HIGH | Claude Code Improper Authorization via websocket connections from arbitrary origins | introduced 0.2.116, fixed 1.0.24 | 1.0.24 | 2025-06-23 |
