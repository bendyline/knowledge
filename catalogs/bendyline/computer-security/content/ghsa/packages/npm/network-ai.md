---
id: "ghsa-package-npm-network-ai"
title: "network-ai"
aliases:
  - "npm/network-ai"
  - "network-ai (npm)"
  - "pkg:npm/network-ai"
ghsaPackage:
  ecosystem: "npm"
  name: "network-ai"
  advisories: 11
  high: 4
  moderate: 5
  critical: 2
  latest: "2026-12-15"
---

# network-ai

Security advisories reviewed by GitHub for the npm package network-ai: 11 advisories (2 critical, 4 high, 5 moderate), most recently published 2026-12-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=network-ai>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3jf7-33vc-hgf4](../../2026/12/GHSA-3jf7-33vc-hgf4.md) | HIGH | network-ai: APSAdapter fail-open signature verification enables privilege escalation | introduced 0, fixed 5.13.4 | 5.13.4 | 2026-12-15 |
| [GHSA-m4jg-6w3q-gm86](https://github.com/advisories/GHSA-m4jg-6w3q-gm86) | MODERATE | Network AI: ApprovalInbox read endpoints expose queued action details despite configured authentication | introduced 5.12.2, fixed 5.13.4 | 5.13.4 | 2026-12-15 |
| [GHSA-48x2-6pr9-2jjf](https://github.com/advisories/GHSA-48x2-6pr9-2jjf) | MODERATE | Network-AI: EnvironmentManager.restore() backup ID path traversal copies arbitrary directories into environment data | introduced 0, fixed 5.12.2 | 5.12.2 | 2026-06-19 |
| [GHSA-6x2m-p4xp-wg22](https://github.com/advisories/GHSA-6x2m-p4xp-wg22) | MODERATE | Network-AI: EnvironmentManager.backup() follows symlinked directories and copies files outside the environment root into backups | introduced 0, fixed 5.12.2 | 5.12.2 | 2026-06-19 |
| [GHSA-mxjx-28vx-xjjj](https://github.com/advisories/GHSA-mxjx-28vx-xjjj) | MODERATE | Network-AI: ApprovalInbox HTTP server has no authentication — anyone can approve pending agent actions | introduced 5.0.0, fixed 5.12.2 | 5.12.2 | 2026-06-19 |
| [GHSA-jvcm-f35g-w78p](https://github.com/advisories/GHSA-jvcm-f35g-w78p) | MODERATE | Network-AI: AgentRuntime sandbox path-prefix checks allow file access outside the configured base directory | introduced 0, fixed 5.12.2 | 5.12.2 | 2026-06-19 |
| [GHSA-2fmp-9rvw-hc96](https://github.com/advisories/GHSA-2fmp-9rvw-hc96) | HIGH | Network-AI: Poisoned environment backup manifest allows arbitrary recursive deletion during backup pruning | introduced 0, fixed 5.12.2 | 5.12.2 | 2026-06-19 |
| [GHSA-qw6v-5fcf-5666](https://github.com/advisories/GHSA-qw6v-5fcf-5666) (CVE-2026-54051) | CRITICAL | Network-AI: Improper Neutralization of Special Elements used in an OS Command | introduced 0, fixed 5.9.1 | 5.9.1 | 2026-06-19 |
| [GHSA-r78r-rwrf-rjwp](https://github.com/advisories/GHSA-r78r-rwrf-rjwp) (CVE-2026-48814) | CRITICAL | Network-AI: CVE-2026-46701 fix incomplete — empty default secret still authorizes all requests | introduced 0, fixed 5.7.2 | 5.7.2 | 2026-06-19 |
| [GHSA-j3vx-cx2r-pvg8](https://github.com/advisories/GHSA-j3vx-cx2r-pvg8) (CVE-2026-46701) | HIGH | Network-AI: Unauthenticated Cross-Origin MCP Tool Invocation via Empty Default Secret | introduced 0, fixed 5.4.5 | 5.4.5 | 2026-05-21 |
| [GHSA-fj4g-2p96-q6m3](https://github.com/advisories/GHSA-fj4g-2p96-q6m3) (CVE-2026-42856) | HIGH | Network-AI missing authentication on MCP HTTP endpoint, which allows unauthenticated privileged tool calls | introduced 0, fixed 5.1.3 | 5.1.3 | 2026-05-05 |
