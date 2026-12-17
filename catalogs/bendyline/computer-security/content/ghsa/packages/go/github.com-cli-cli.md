---
id: "ghsa-package-go-github.com-cli-cli"
title: "github.com/cli/cli"
aliases:
  - "Go/github.com/cli/cli"
  - "github.com/cli/cli (Go)"
  - "pkg:golang/github.com/cli/cli"
  - "cli"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cli/cli"
  advisories: 4
  low: 1
  moderate: 2
  high: 1
  latest: "2026-05-19"
---

# github.com/cli/cli

Security advisories reviewed by GitHub for the Go package github.com/cli/cli: 4 advisories (1 high, 2 moderate, 1 low), most recently published 2026-05-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcli%2Fcli>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-crc3-h8v6-qh57](https://github.com/advisories/GHSA-crc3-h8v6-qh57) (CVE-2026-45803) | LOW | GitHub CLI: GitHub Actions log output in \`gh run view\` allows terminal escape sequence injection | introduced 1.6.0, last_affected 1.14.0 |  | 2026-05-19 |
| [GHSA-2m9h-r57g-45pj](https://github.com/advisories/GHSA-2m9h-r57g-45pj) (CVE-2024-54132) | MODERATE | Downloading malicious GitHub Actions workflow artifact results in path traversal vulnerability | introduced 0, last_affected 1.14.0 |  | 2024-12-04 |
| [GHSA-p2h2-3vg9-4p87](https://github.com/advisories/GHSA-p2h2-3vg9-4p87) (CVE-2024-52308) | HIGH | Connecting to a malicious Codespaces via GH CLI could allow command execution on the user's computer | introduced 0, fixed 2.62.0 | 2.62.0 | 2024-11-14 |
| [GHSA-fqfh-778m-2v32](https://github.com/advisories/GHSA-fqfh-778m-2v32) | MODERATE | GitHub CLI can execute a git binary from the current directory | introduced 0, fixed 1.2.1 | 1.2.1 | 2022-02-11 |
