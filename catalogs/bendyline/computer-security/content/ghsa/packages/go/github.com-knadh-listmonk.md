---
id: "ghsa-package-go-github.com-knadh-listmonk"
title: "github.com/knadh/listmonk"
aliases:
  - "Go/github.com/knadh/listmonk"
  - "github.com/knadh/listmonk (Go)"
  - "pkg:golang/github.com/knadh/listmonk"
  - "listmonk"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/knadh/listmonk"
  advisories: 6
  moderate: 3
  high: 2
  critical: 1
  latest: "2026-11-06"
---

# github.com/knadh/listmonk

Security advisories reviewed by GitHub for the Go package github.com/knadh/listmonk: 6 advisories (1 critical, 2 high, 3 moderate), most recently published 2026-11-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fknadh%2Flistmonk>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xgjr-7j9q-2h4r](https://github.com/advisories/GHSA-xgjr-7j9q-2h4r) (CVE-2026-62361) | MODERATE | listmonk: SQL Injection in \`/api/subscribers/export\` bypasses table access control, leaking admin password hashes and SMTP credentials | introduced 0, fixed 1.1.1-0.20260619102436-c0a6525009a6 | 1.1.1-0.20260619102436-c0a6525009a6 | 2026-11-06 |
| [GHSA-h5j9-cvrw-v5qh](https://github.com/advisories/GHSA-h5j9-cvrw-v5qh) (CVE-2026-34828) | HIGH | listmonk's active sessions remain valid after password reset and password change | introduced 1.1.1-0.20241028090858-319053dd7a90, fixed 1.1.1-0.20260329113754-1b5e8d38c778 | 1.1.1-0.20260329113754-1b5e8d38c778 | 2026-04-01 |
| [GHSA-jmr4-p576-v565](https://github.com/advisories/GHSA-jmr4-p576-v565) (CVE-2026-21483) | MODERATE | listmonk Vulnerable to Stored XSS Leading to Admin Account Takeover | introduced 1.1.1, fixed 6.0.0 | 6.0.0 | 2026-01-02 |
| [GHSA-jmr4-p576-v565](https://github.com/advisories/GHSA-jmr4-p576-v565) (CVE-2026-21483) | MODERATE | listmonk Vulnerable to Stored XSS Leading to Admin Account Takeover | introduced 0, fixed 1.1.1-0.20251231125615-74dc5a01cfbb | 1.1.1-0.20251231125615-74dc5a01cfbb | 2026-01-02 |
| [GHSA-rf24-wg77-gq7w](https://github.com/advisories/GHSA-rf24-wg77-gq7w) (CVE-2025-58430) | HIGH | listmonk: CSRF to XSS Chain can Lead to Admin Account Takeover | introduced 0, last_affected 1.1.0 |  | 2025-09-09 |
| [GHSA-jc7g-x28f-3v3h](https://github.com/advisories/GHSA-jc7g-x28f-3v3h) (CVE-2025-49136) | CRITICAL | listmonk's Sprig template Injection vulnerability leads to reading of Environment Variable for low privilege user | introduced 4.0.0, fixed 5.0.2 | 5.0.2 | 2025-06-09 |
