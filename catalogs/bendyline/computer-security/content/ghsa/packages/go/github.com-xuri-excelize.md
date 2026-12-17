---
id: "ghsa-package-go-github.com-xuri-excelize"
title: "github.com/xuri/excelize"
aliases:
  - "Go/github.com/xuri/excelize"
  - "github.com/xuri/excelize (Go)"
  - "pkg:golang/github.com/xuri/excelize"
  - "excelize"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/xuri/excelize"
  advisories: 3
  high: 2
  moderate: 1
  latest: "2026-10-07"
---

# github.com/xuri/excelize

Security advisories reviewed by GitHub for the Go package github.com/xuri/excelize: 3 advisories (2 high, 1 moderate), most recently published 2026-10-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fxuri%2Fexcelize>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-c85p-xxjj-2r75](../../2026/10/GHSA-c85p-xxjj-2r75.md) (CVE-2026-107217) | HIGH | Excelize ColumnNameToNumber: int64 overflow yields an out-of-domain coordinate with nil error, causing negative slice index panic on r="0" rows | introduced 1.1.0, last_affected 1.4.1 |  | 2026-10-07 |
| [GHSA-q5j5-6p94-4gwc](https://github.com/advisories/GHSA-q5j5-6p94-4gwc) (CVE-2026-59161) | HIGH | Excelize: Streaming GetRows row-bound bypass causes attacker-controlled allocation | introduced 0, last_affected 1.4.0 |  | 2026-09-10 |
| [GHSA-fx5j-qcqg-grpf](https://github.com/advisories/GHSA-fx5j-qcqg-grpf) (CVE-2026-59162) | MODERATE | Excelize: Negative shared-string index causes panic in GetCellValue and GetRows | introduced 0, last_affected 1.4.0 |  | 2026-09-10 |
