---
id: "ghsa-package-go-github.com-gruntwork-io-terragrunt"
title: "github.com/gruntwork-io/terragrunt"
aliases:
  - "Go/github.com/gruntwork-io/terragrunt"
  - "github.com/gruntwork-io/terragrunt (Go)"
  - "pkg:golang/github.com/gruntwork-io/terragrunt"
  - "terragrunt"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/gruntwork-io/terragrunt"
  advisories: 5
  moderate: 3
  high: 1
  low: 1
  latest: "2026-12-08"
---

# github.com/gruntwork-io/terragrunt

Security advisories reviewed by GitHub for the Go package github.com/gruntwork-io/terragrunt: 5 advisories (1 high, 3 moderate, 1 low), most recently published 2026-12-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgruntwork-io%2Fterragrunt>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-qchr-fph4-5x9f](https://github.com/advisories/GHSA-qchr-fph4-5x9f) (CVE-2026-64673) | MODERATE | Terragrunt: Engine ZIP archive extraction has no size or file-count limits, enabling decompression bomb DoS | introduced 0, fixed 1.1.1 | 1.1.1 | 2026-12-08 |
| [GHSA-mgh6-c957-m897](../../2026/12/GHSA-mgh6-c957-m897.md) (CVE-2026-104193) | HIGH | Terragrunt: CAS Git source \`ref\` values can execute local commands through \`git fetch\` | introduced 0, fixed 1.1.1 | 1.1.1 | 2026-12-08 |
| [GHSA-hcvx-6gpv-2x44](https://github.com/advisories/GHSA-hcvx-6gpv-2x44) (CVE-2026-115761) | LOW | Terragrunt: Provider-cache server /downloads route bypasses bearer-token auth and injects registry credentials into attacker-directed requests (confused deputy / SSRF) | introduced 0, fixed 1.1.2 | 1.1.2 | 2026-12-08 |
| [GHSA-wv6g-x823-wx9m](https://github.com/advisories/GHSA-wv6g-x823-wx9m) (CVE-2026-64672) | MODERATE | Terragrunt catalog predictable temp symlink clobber | introduced 0, fixed 1.1.1 | 1.1.1 | 2026-10-15 |
| [GHSA-8394-6f8r-whxg](https://github.com/advisories/GHSA-8394-6f8r-whxg) (CVE-2026-45099) | MODERATE | Terragrunt: Arbitrary File Deletion via Malicious Module Manifest | introduced 0, fixed 1.0.4 | 1.0.4 | 2026-08-17 |
