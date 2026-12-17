---
id: "ghsa-package-go-github.com-free5gc-udr"
title: "github.com/free5gc/udr"
aliases:
  - "Go/github.com/free5gc/udr"
  - "github.com/free5gc/udr (Go)"
  - "pkg:golang/github.com/free5gc/udr"
  - "udr"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/free5gc/udr"
  advisories: 9
  moderate: 5
  high: 4
  latest: "2026-06-11"
---

# github.com/free5gc/udr

Security advisories reviewed by GitHub for the Go package github.com/free5gc/udr: 9 advisories (4 high, 5 moderate), most recently published 2026-06-11. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffree5gc%2Fudr>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-6gxq-gpr8-xgjp](https://github.com/advisories/GHSA-6gxq-gpr8-xgjp) (CVE-2026-47780) | MODERATE | free5GC UDR has improper \`ueId\` validation in EE subscription handlers that allows arbitrary identifier persistence | introduced 0, last_affected 1.4.3 |  | 2026-06-11 |
| [GHSA-jqfc-gwj5-3w63](https://github.com/advisories/GHSA-jqfc-gwj5-3w63) (CVE-2026-44324) | MODERATE | free5GC's UDR nudr-dr DELETE amf-subscriptions panics on missing UE state via nil interface type assertion (single authenticated request) | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-05-08 |
| [GHSA-4rqf-grm6-vf75](https://github.com/advisories/GHSA-4rqf-grm6-vf75) (CVE-2026-44323) | MODERATE | free5GC's UDR nudr-dr DELETE amf-subscriptions panics on missing subsId when UE state exists (nil pointer dereference) | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-05-08 |
| [GHSA-jwch-w7wh-gqjm](https://github.com/advisories/GHSA-jwch-w7wh-gqjm) (CVE-2026-40343) | MODERATE | free5GC UDR: Fail-open handling in PolicyDataSubsToNotifyPost allows unintended subscription creation | introduced 0, last_affected 1.4.2 |  | 2026-04-21 |
| [GHSA-gx38-8h33-pmxr](https://github.com/advisories/GHSA-gx38-8h33-pmxr) (CVE-2026-40249) | MODERATE | free5gc UDR fail-open request handling in PolicyDataSubsToNotifySubsIdPut may allow unintended subscription updates after input errors | introduced 0, last_affected 1.4.2 |  | 2026-04-14 |
| [GHSA-jgq2-qv8v-5cmj](https://github.com/advisories/GHSA-jgq2-qv8v-5cmj) (CVE-2026-40248) | HIGH | free5gc UDR improper path validation allows unauthenticated creation and modification of Traffic Influence Subscriptions | introduced 0, last_affected 1.4.2 |  | 2026-04-14 |
| [GHSA-x5r2-r74c-3w28](https://github.com/advisories/GHSA-x5r2-r74c-3w28) (CVE-2026-40247) | HIGH | free5gc UDR improper path validation allows unauthenticated access to Traffic Influence Subscriptions | introduced 0, last_affected 1.4.2 |  | 2026-04-14 |
| [GHSA-g9cw-qwhf-24jp](https://github.com/advisories/GHSA-g9cw-qwhf-24jp) (CVE-2026-40246) | HIGH | free5gc UDR improper path validation allows unauthenticated deletion of Traffic Influence Subscriptions | introduced 0, last_affected 1.4.2 |  | 2026-04-14 |
| [GHSA-wrwh-rpq4-87hf](https://github.com/advisories/GHSA-wrwh-rpq4-87hf) (CVE-2026-40245) | HIGH | free5gc UDR nudr-dr influenceData/subs-to-notify leaks SUPI in error response body without authentication | introduced 0, last_affected 1.4.2 |  | 2026-04-14 |
