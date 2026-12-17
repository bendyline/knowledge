---
id: "ghsa-package-github-actions-tmatens-compose-lint"
title: "tmatens/compose-lint"
aliases:
  - "GitHub Actions/tmatens/compose-lint"
  - "tmatens/compose-lint (GitHub Actions)"
  - "pkg:github/tmatens/compose-lint"
  - "compose-lint"
ghsaPackage:
  ecosystem: "GitHub Actions"
  name: "tmatens/compose-lint"
  advisories: 7
  low: 6
  moderate: 1
  latest: "2026-11-10"
---

# tmatens/compose-lint

Security advisories reviewed by GitHub for the GitHub Actions package tmatens/compose-lint: 7 advisories (1 moderate, 6 low), most recently published 2026-11-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=GitHub%20Actions&q=tmatens%2Fcompose-lint>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xcf7-88g6-7xr8](https://github.com/advisories/GHSA-xcf7-88g6-7xr8) (CVE-2026-125125) | LOW | compose-lint: Workflow command injection through SARIF-directory errors triggered by pull request symlinks | introduced 0.30.0, fixed 0.32.0 | 0.32.0 | 2026-11-10 |
| [GHSA-rm8w-w798-g545](https://github.com/advisories/GHSA-rm8w-w798-g545) (CVE-2026-123796) | LOW | compose-lint: Incomplete fix for GHSA-jf3h-8jvx-vcrg: a run stopped at the finding limit quotes a secret from a CI-generated \`.env\` | introduced 0.32.0, fixed 0.33.0; versions 0.32.0 | 0.33.0 | 2026-11-10 |
| [GHSA-whr6-fgpq-fpv9](https://github.com/advisories/GHSA-whr6-fgpq-fpv9) (CVE-2026-123373) | LOW | compose-lint: A committed symlink makes compose-lint quote a file from outside the project into its output | introduced 0.2.0, fixed 0.25.0 | 0.25.0 | 2026-11-10 |
| [GHSA-88f4-frh5-gmcr](https://github.com/advisories/GHSA-88f4-frh5-gmcr) (CVE-2026-123371) | LOW | compose-lint: A \`.compose-lint.yml\` symlinked outside the project is read, and a parse error quotes part of the target | introduced 0.2.0, fixed 0.32.0 | 0.32.0 | 2026-11-10 |
| [GHSA-jf3h-8jvx-vcrg](https://github.com/advisories/GHSA-jf3h-8jvx-vcrg) (CVE-2026-123372) | LOW | compose-lint: A pull request can make compose-lint quote a secret from a CI-generated \`.env\` into its findings | introduced 0.22.0, fixed 0.32.0 | 0.32.0 | 2026-11-10 |
| [GHSA-6f4g-xm8v-pgv6](https://github.com/advisories/GHSA-6f4g-xm8v-pgv6) (CVE-2026-123369) | MODERATE | compose-lint: Compose file text can issue GitHub Actions workflow commands through the compose-lint Action | introduced 0.2.0, fixed 0.31.0 | 0.31.0 | 2026-11-10 |
| [GHSA-6wcv-rj3c-mhv3](https://github.com/advisories/GHSA-6wcv-rj3c-mhv3) (CVE-2026-123368) | LOW | compose-lint: .env read through a symlink outside the project can expose the CI job's environment | introduced 0.22.0, fixed 0.31.0 | 0.31.0 | 2026-11-10 |
