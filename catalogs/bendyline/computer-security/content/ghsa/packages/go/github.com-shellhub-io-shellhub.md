---
id: "ghsa-package-go-github.com-shellhub-io-shellhub"
title: "github.com/shellhub-io/shellhub"
aliases:
  - "Go/github.com/shellhub-io/shellhub"
  - "github.com/shellhub-io/shellhub (Go)"
  - "pkg:golang/github.com/shellhub-io/shellhub"
  - "shellhub"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/shellhub-io/shellhub"
  advisories: 5
  moderate: 5
  latest: "2026-12-21"
---

# github.com/shellhub-io/shellhub

Security advisories reviewed by GitHub for the Go package github.com/shellhub-io/shellhub: 5 advisories (5 moderate), most recently published 2026-12-21. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fshellhub-io%2Fshellhub>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-22pj-m7g6-rh43](https://github.com/advisories/GHSA-22pj-m7g6-rh43) (CVE-2026-59182) | MODERATE | ShellHub passes untrusted environment variables into SSH sessions | introduced 0, fixed 0.26.0-rc.1 | 0.26.0-rc.1 | 2026-12-21 |
| [GHSA-vwx9-7qcf-gg7f](https://github.com/advisories/GHSA-vwx9-7qcf-gg7f) (CVE-2026-44426) | MODERATE | ShellHub has cross-tenant IDOR in \`GET /api/namespaces/\:tenant\` via API Key bypasses membership check | introduced 0, fixed 0.24.2 | 0.24.2 | 2026-05-07 |
| [GHSA-47r2-v3x6-wff9](https://github.com/advisories/GHSA-47r2-v3x6-wff9) (CVE-2026-44425) | MODERATE | ShellHub has crash-DoS via field injection in filter and sort-by parameters | introduced 0, fixed 0.24.2 | 0.24.2 | 2026-05-06 |
| [GHSA-9w9c-9w8m-w89q](https://github.com/advisories/GHSA-9w9c-9w8m-w89q) (CVE-2026-44423) | MODERATE | ShellHub has cross-tenant IDOR in \`GET /api/sessions/\:uid\` that discloses SSH session data | introduced 0, fixed 0.24.2 | 0.24.2 | 2026-05-06 |
| [GHSA-j72x-xfwg-783f](https://github.com/advisories/GHSA-j72x-xfwg-783f) (CVE-2026-44424) | MODERATE | ShellHub has cross-tenant IDOR in \`GET /api/devices/\:uid\` that discloses device data of any namespace | introduced 0, fixed 0.24.2 | 0.24.2 | 2026-05-06 |
