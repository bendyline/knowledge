---
id: "ghsa-package-npm-paperclipai-server"
title: "@paperclipai/server"
aliases:
  - "npm/@paperclipai/server"
  - "@paperclipai/server (npm)"
  - "pkg:npm/@paperclipai/server"
ghsaPackage:
  ecosystem: "npm"
  name: "@paperclipai/server"
  advisories: 8
  critical: 4
  moderate: 1
  high: 3
  latest: "2026-04-16"
---

# @paperclipai/server

Security advisories reviewed by GitHub for the npm package @paperclipai/server: 8 advisories (4 critical, 3 high, 1 moderate), most recently published 2026-04-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40paperclipai%2Fserver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-3xx2-mqjm-hg9x](https://github.com/advisories/GHSA-3xx2-mqjm-hg9x) | CRITICAL | Paperclip: Cross-tenant agent API key IDOR in \`/agents/\:id/keys\` routes allows full victim-company compromise | introduced 0, fixed 2026.416.0 | 2026.416.0 | 2026-04-16 |
| [GHSA-p7mm-r948-4q3q](https://github.com/advisories/GHSA-p7mm-r948-4q3q) | MODERATE | Paperclip: Approval decision attribution spoofing via client-controlled \`decidedByUserId\` in paperclip server | introduced 0, fixed 2026.416.0 | 2026.416.0 | 2026-04-16 |
| [GHSA-47wq-cj9q-wpmp](https://github.com/advisories/GHSA-47wq-cj9q-wpmp) | CRITICAL | Paperclip: Cross-tenant agent API token minting via missing assertCompanyAccess on /api/agents/\:id/keys | introduced 0, fixed 2026.416.0 | 2026.416.0 | 2026-04-16 |
| [GHSA-vr7g-88fq-vhq3](https://github.com/advisories/GHSA-vr7g-88fq-vhq3) | CRITICAL | Paperclip: OS Command Injection via Execution Workspace cleanupCommand | introduced 0, fixed 2026.416.0 | 2026.416.0 | 2026-04-16 |
| [GHSA-xfqj-r5qw-8g4j](https://github.com/advisories/GHSA-xfqj-r5qw-8g4j) | HIGH | Paperclip: Unauthenticated Access to Multiple API Endpoints in Authenticated Mode | introduced 0, fixed 2026.416.0 | 2026.416.0 | 2026-04-16 |
| [GHSA-w8hx-hqjv-vjcq](https://github.com/advisories/GHSA-w8hx-hqjv-vjcq) | HIGH | Paperclip: Malicious skills able to exfiltrate and destroy all user data | introduced 0, fixed 2026.416.0 | 2026.416.0 | 2026-04-16 |
| [GHSA-265w-rf2w-cjh4](https://github.com/advisories/GHSA-265w-rf2w-cjh4) (CVE-2026-41208) | HIGH | Paperclip: Privilege Escalation via Agent-Controlled workspaceStrategy.provisionCommand Leading to OS Command Execution | introduced 0, fixed 2026.416.0 | 2026.416.0 | 2026-04-16 |
| [GHSA-68qg-g8mg-6pr7](https://github.com/advisories/GHSA-68qg-g8mg-6pr7) (CVE-2026-41679) | CRITICAL | paperclip Vulnerable to Unauthenticated Remote Code Execution via Import Authorization Bypass | introduced 0, fixed 2026.410.0 | 2026.410.0 | 2026-04-10 |
