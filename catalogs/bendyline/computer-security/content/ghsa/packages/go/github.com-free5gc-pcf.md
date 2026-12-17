---
id: "ghsa-package-go-github.com-free5gc-pcf"
title: "github.com/free5gc/pcf"
aliases:
  - "Go/github.com/free5gc/pcf"
  - "github.com/free5gc/pcf (Go)"
  - "pkg:golang/github.com/free5gc/pcf"
  - "pcf"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/free5gc/pcf"
  advisories: 5
  moderate: 2
  high: 3
  latest: "2026-05-08"
---

# github.com/free5gc/pcf

Security advisories reviewed by GitHub for the Go package github.com/free5gc/pcf: 5 advisories (3 high, 2 moderate), most recently published 2026-05-08. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffree5gc%2Fpcf>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wwqh-7jm5-gj7w](https://github.com/advisories/GHSA-wwqh-7jm5-gj7w) (CVE-2026-44317) | MODERATE | free5GC's PCF npcf-policyauthorization POST /app-sessions panics on suppFeat=1 with missing AfRoutReq via nil pointer dereference | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-05-08 |
| [GHSA-wr8j-6chw-gm6p](https://github.com/advisories/GHSA-wr8j-6chw-gm6p) (CVE-2026-44316) | HIGH | free5GC's PCF npcf-smpolicycontrol POST /sm-policies panics on downstream UDR/OpenAPI 404 via nil pointer dereference | introduced 0, fixed 1.4.2 | 1.4.2 | 2026-05-08 |
| [GHSA-6rgm-gr97-x3j5](https://github.com/advisories/GHSA-6rgm-gr97-x3j5) (CVE-2026-42083) | HIGH | Free5GC PCF: Missing authentication middleware in Npcf_SMPolicyControl allows access to SM policy handlers and disclosure of subscriber SUPI | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-05-07 |
| [GHSA-98cp-84m9-q3qp](https://github.com/advisories/GHSA-98cp-84m9-q3qp) (CVE-2026-41135) | HIGH | free5GC PCF: Memory Leak via CORS Middleware Registration in HTTP Handler Leads to Denial of Service | introduced 0, fixed 1.4.3 | 1.4.3 | 2026-04-22 |
| [GHSA-vgq7-9r5r-j9v3](https://github.com/advisories/GHSA-vgq7-9r5r-j9v3) (CVE-2025-60632) | MODERATE | Free5GC is vulnerable to DoS through its Npcf_BDTPolicyControl POST API | introduced 0, fixed 1.4.0 | 1.4.0 | 2025-11-24 |
