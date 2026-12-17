---
id: "ghsa-package-go-github.com-ydb-platform-ydb-go-sdk-v3"
title: "github.com/ydb-platform/ydb-go-sdk/v3"
aliases:
  - "Go/github.com/ydb-platform/ydb-go-sdk/v3"
  - "github.com/ydb-platform/ydb-go-sdk/v3 (Go)"
  - "pkg:golang/github.com/ydb-platform/ydb-go-sdk/v3"
  - "ydb-go-sdk"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/ydb-platform/ydb-go-sdk/v3"
  advisories: 2
  low: 1
  moderate: 1
  latest: "2026-04-30"
---

# github.com/ydb-platform/ydb-go-sdk/v3

Security advisories reviewed by GitHub for the Go package github.com/ydb-platform/ydb-go-sdk/v3: 2 advisories (1 moderate, 1 low), most recently published 2026-04-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fydb-platform%2Fydb-go-sdk%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-28xx-pppm-vqff](https://github.com/advisories/GHSA-28xx-pppm-vqff) | LOW | ydb-go-sdk's transactions are not committed using the \`options.WithCommit()\` option on last call \`table.Transaction.Execute\` in transaction | introduced 3.104.6, fixed 3.134.2 | 3.134.2 | 2026-04-30 |
| [GHSA-q24m-6h38-5xj8](https://github.com/advisories/GHSA-q24m-6h38-5xj8) (CVE-2023-45825) | MODERATE | ydb-go-sdk token in custom credentials object can leak through logs | introduced 3.48.6, fixed 3.53.3 | 3.53.3 | 2023-10-19 |
