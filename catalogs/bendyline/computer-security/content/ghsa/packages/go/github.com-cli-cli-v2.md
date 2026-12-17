---
id: "ghsa-package-go-github.com-cli-cli-v2"
title: "github.com/cli/cli/v2"
aliases:
  - "Go/github.com/cli/cli/v2"
  - "github.com/cli/cli/v2 (Go)"
  - "pkg:golang/github.com/cli/cli/v2"
  - "cli"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cli/cli/v2"
  advisories: 10
  moderate: 4
  low: 4
  high: 2
  latest: "2026-11-24"
---

# github.com/cli/cli/v2

Security advisories reviewed by GitHub for the Go package github.com/cli/cli/v2: 10 advisories (2 high, 4 moderate, 4 low), most recently published 2026-11-24. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcli%2Fcli%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8cg3-r6g9-fpg2](https://github.com/advisories/GHSA-8cg3-r6g9-fpg2) (CVE-2026-59831) | MODERATE | GitHub CLI gh codespace jupyter may allow code execution via unvalidated URLs from malicious Codespaces | introduced 2.10.0, fixed 2.96.0 | 2.96.0 | 2026-11-24 |
| [GHSA-mm27-mwq9-fr5g](https://github.com/advisories/GHSA-mm27-mwq9-fr5g) (CVE-2026-64655) | LOW | GitHub CLI allows attestation verification bypass through unescaped regex metacharacters | introduced 0, fixed 2.97.0 | 2.97.0 | 2026-10-15 |
| [GHSA-4fjg-2h4q-fwg3](https://github.com/advisories/GHSA-4fjg-2h4q-fwg3) (CVE-2026-64653) | LOW | GitHub CLI allows path traversal through unescaped request URL components | introduced 0, fixed 2.97.0 | 2.97.0 | 2026-10-15 |
| [GHSA-cg6r-mpgc-h9mm](https://github.com/advisories/GHSA-cg6r-mpgc-h9mm) (CVE-2026-64652) | LOW | GitHub CLI partially discloses authentication tokens in \`gh auth status\` output | introduced 0, fixed 2.97.0 | 2.97.0 | 2026-10-15 |
| [GHSA-8xvp-7hj6-mcj9](https://github.com/advisories/GHSA-8xvp-7hj6-mcj9) (CVE-2026-48501) | HIGH | GitHub CLI has an incorrect authorization header in API requests to TUF repository mirrors via \`gh attestation\`, \`gh release verify\`, and \`gh release verify-asset\` commands | introduced 0, fixed 2.93.0 | 2.93.0 | 2026-05-29 |
| [GHSA-crc3-h8v6-qh57](https://github.com/advisories/GHSA-crc3-h8v6-qh57) (CVE-2026-45803) | LOW | GitHub CLI: GitHub Actions log output in \`gh run view\` allows terminal escape sequence injection | introduced 0, fixed 2.92.0 | 2.92.0 | 2026-05-19 |
| [GHSA-fgw4-v983-mgp8](https://github.com/advisories/GHSA-fgw4-v983-mgp8) (CVE-2025-25204) | MODERATE | \`gh attestation verify\` returns incorrect exit code during verification if no attestations are present | introduced 2.49.0, fixed 2.67.0 | 2.67.0 | 2025-02-14 |
| [GHSA-2m9h-r57g-45pj](https://github.com/advisories/GHSA-2m9h-r57g-45pj) (CVE-2024-54132) | MODERATE | Downloading malicious GitHub Actions workflow artifact results in path traversal vulnerability | introduced 0, fixed 2.63.1 | 2.63.1 | 2024-12-04 |
| [GHSA-jwcm-9g39-pmcw](https://github.com/advisories/GHSA-jwcm-9g39-pmcw) (CVE-2024-53858) | MODERATE | Recursive repository cloning can leak authentication tokens to non-GitHub submodule hosts | introduced 0, fixed 2.63.0 | 2.63.0 | 2024-11-27 |
| [GHSA-p2h2-3vg9-4p87](https://github.com/advisories/GHSA-p2h2-3vg9-4p87) (CVE-2024-52308) | HIGH | Connecting to a malicious Codespaces via GH CLI could allow command execution on the user's computer | introduced 0, fixed 2.62.0 | 2.62.0 | 2024-11-14 |
