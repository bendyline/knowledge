---
id: "ghsa-package-go-github.com-xuri-excelize-v2"
title: "github.com/xuri/excelize/v2"
aliases:
  - "Go/github.com/xuri/excelize/v2"
  - "github.com/xuri/excelize/v2 (Go)"
  - "pkg:golang/github.com/xuri/excelize/v2"
  - "excelize"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/xuri/excelize/v2"
  advisories: 18
  high: 11
  moderate: 7
  latest: "2026-10-08"
---

# github.com/xuri/excelize/v2

Security advisories reviewed by GitHub for the Go package github.com/xuri/excelize/v2: 18 advisories (11 high, 7 moderate), most recently published 2026-10-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fxuri%2Fexcelize%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-mx22-3794-2vpv](../../2026/10/GHSA-mx22-3794-2vpv.md) (CVE-2026-107211) | HIGH | Excelize: Unchecked pivot-cache field index in extractPivotTableFields causes unrecoverable panic | introduced 2.8.1, fixed 2.11.1-0.20261003002531-6258dcebc4e2 | 2.11.1-0.20261003002531-6258dcebc4e2 | 2026-10-08 |
| [GHSA-jw42-f3rr-4cc3](../../2026/10/GHSA-jw42-f3rr-4cc3.md) (CVE-2026-107212) | HIGH | Excelize: Unbounded row number in Rows.Columns makes GetRows and the Rows iterator loop for days | introduced 2.1.0, fixed 2.11.1-0.20260930021559-01a9ff32fb3c | 2.11.1-0.20260930021559-01a9ff32fb3c | 2026-10-08 |
| [GHSA-r7x5-4969-99p7](../../2026/10/GHSA-r7x5-4969-99p7.md) (CVE-2026-107213) | HIGH | Excelize: Nil-pointer dereference in GetSlicers when a worksheet has extLst present but no drawing element | introduced 2.9.0, fixed 2.11.1-0.20260929015830-8ffeb07ec9a3 | 2.11.1-0.20260929015830-8ffeb07ec9a3 | 2026-10-08 |
| [GHSA-2j4c-ffch-9f23](../../2026/10/GHSA-2j4c-ffch-9f23.md) (CVE-2026-107214) | HIGH | Excelize Decrypt: unrecoverable panics on malformed OLE/CFB encrypted workbooks | introduced 2.3.1, fixed 2.11.1-0.20260915055537-22f76f9acb94 | 2.11.1-0.20260915055537-22f76f9acb94 | 2026-10-08 |
| [GHSA-x2q3-8cjh-766f](../../2026/10/GHSA-x2q3-8cjh-766f.md) (CVE-2026-107215) | HIGH | Excelize: extractPart allocates attacker-controlled, unbounded and negative-sized buffers from CFB directory entries: remote panic / OOM DoS | introduced 2.3.1, fixed 2.11.1-0.20260912113515-5f636f9dcde5 | 2.11.1-0.20260912113515-5f636f9dcde5 | 2026-10-08 |
| [GHSA-wp2g-vpjj-g53r](../../2026/10/GHSA-wp2g-vpjj-g53r.md) (CVE-2026-107216) | HIGH | Excelize ANCHORARRAY: mutually-referencing array formulas recurse unboundedly via re-entrant CalcCellValue, causing a fatal stack overflow | introduced 2.8.1, fixed 2.11.1-0.20260911060113-ea12859e43c6 | 2.11.1-0.20260911060113-ea12859e43c6 | 2026-10-08 |
| [GHSA-c85p-xxjj-2r75](../../2026/10/GHSA-c85p-xxjj-2r75.md) (CVE-2026-107217) | HIGH | Excelize ColumnNameToNumber: int64 overflow yields an out-of-domain coordinate with nil error, causing negative slice index panic on r="0" rows | introduced 2.0.0, fixed 2.11.1-0.20260910071107-696050fbf14e | 2.11.1-0.20260910071107-696050fbf14e | 2026-10-07 |
| [GHSA-8jjq-8j9w-m2v6](https://github.com/advisories/GHSA-8jjq-8j9w-m2v6) (CVE-2026-107218) | MODERATE | Excelize: RIGHT() on supplementary-plane text slices with a negative index and panics | introduced 2.10.1, fixed 2.11.1-0.20260908032718-ecd99d761fe0 | 2.11.1-0.20260908032718-ecd99d761fe0 | 2026-10-07 |
| [GHSA-jrfj-fhj2-jjvm](../../2026/10/GHSA-jrfj-fhj2-jjvm.md) (CVE-2026-107219) | HIGH | Excelize: Unbounded spinCount in agile decryption burns CPU during OpenFile | introduced 2.3.1, fixed 2.11.1-0.20260906004932-2badfcd5841d | 2.11.1-0.20260906004932-2badfcd5841d | 2026-10-07 |
| [GHSA-g27h-8qhm-6pff](https://github.com/advisories/GHSA-g27h-8qhm-6pff) (CVE-2026-107220) | MODERATE | Excelize: Panic in cellInRange on a worksheet with an empty mergeCell ref | introduced 2.7.1, fixed 2.11.1-0.20260820023833-99903a3240e5 | 2.11.1-0.20260820023833-99903a3240e5 | 2026-10-07 |
| [GHSA-8mcq-6wmr-jrjv](https://github.com/advisories/GHSA-8mcq-6wmr-jrjv) (CVE-2026-107221) | MODERATE | Excelize: a row whose earlier cell has a higher column reference than its last cell panics index out of range on almost every worksheet read API | introduced 2.0.0, fixed 2.11.1-0.20260816084418-46a5eb289448 | 2.11.1-0.20260816084418-46a5eb289448 | 2026-10-07 |
| [GHSA-rxcj-4pj5-74gr](https://github.com/advisories/GHSA-rxcj-4pj5-74gr) (CVE-2026-107222) | MODERATE | Excelize: GetConditionalFormats indexes conditional-formatting rule sub-elements with no length or nil check | introduced 2.7.0, fixed 2.11.1-0.20260812075026-be7a16390fa6 | 2.11.1-0.20260812075026-be7a16390fa6 | 2026-10-07 |
| [GHSA-fq3v-74gv-27gm](../../2026/10/GHSA-fq3v-74gv-27gm.md) (CVE-2026-107223) | HIGH | Excelize: Unbounded \<col max\> attribute is loaded with no MaxColumns check and expanded per-column by flatCols(), so any column mutator hangs or OOMs the process | introduced 2.1.0, fixed 2.11.1 | 2.11.1 | 2026-10-07 |
| [GHSA-fw94-4wwp-w8pw](https://github.com/advisories/GHSA-fw94-4wwp-w8pw) (CVE-2026-107224) | MODERATE | Excelize: A Zip64 uncompressed-size of 2^63 panics OpenFile/OpenReader | introduced 2.1.0, fixed 2.11.1-0.20260805032953-db93f8d89de7 | 2.11.1-0.20260805032953-db93f8d89de7 | 2026-10-07 |
| [GHSA-5h23-36rv-pm65](https://github.com/advisories/GHSA-5h23-36rv-pm65) (CVE-2026-107225) | MODERATE | Excelize: GetStyle panics on a negative fillId, borderId or fontId in styles.xml | introduced 2.8.0, fixed 2.11.1-0.20260731010303-ae2113b410e5 | 2.11.1-0.20260731010303-ae2113b410e5 | 2026-10-07 |
| [GHSA-q5j5-6p94-4gwc](https://github.com/advisories/GHSA-q5j5-6p94-4gwc) (CVE-2026-59161) | HIGH | Excelize: Streaming GetRows row-bound bypass causes attacker-controlled allocation | introduced 0, fixed 2.11.0 | 2.11.0 | 2026-09-10 |
| [GHSA-fx5j-qcqg-grpf](https://github.com/advisories/GHSA-fx5j-qcqg-grpf) (CVE-2026-59162) | MODERATE | Excelize: Negative shared-string index causes panic in GetCellValue and GetRows | introduced 0, fixed 2.11.0 | 2.11.0 | 2026-09-10 |
| [GHSA-h69g-9hx6-f3v4](https://github.com/advisories/GHSA-h69g-9hx6-f3v4) (CVE-2026-54063) | HIGH | Excelize: Unbounded Row Index Allocation in Worksheet Parser (checkSheet OOM/Panic DoS) | introduced 0, fixed 2.11.0 | 2.11.0 | 2026-07-10 |
