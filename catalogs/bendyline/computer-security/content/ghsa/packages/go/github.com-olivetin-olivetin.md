---
id: "ghsa-package-go-github.com-olivetin-olivetin"
title: "github.com/OliveTin/OliveTin"
aliases:
  - "Go/github.com/OliveTin/OliveTin"
  - "github.com/OliveTin/OliveTin (Go)"
  - "pkg:golang/github.com/OliveTin/OliveTin"
  - "OliveTin"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/OliveTin/OliveTin"
  advisories: 20
  moderate: 9
  high: 9
  low: 1
  critical: 1
  latest: "2026-11-18"
---

# github.com/OliveTin/OliveTin

Security advisories reviewed by GitHub for the Go package github.com/OliveTin/OliveTin: 20 advisories (1 critical, 9 high, 9 moderate, 1 low), most recently published 2026-11-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2FOliveTin%2FOliveTin>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vc6p-m6vx-6cwq](https://github.com/advisories/GHSA-vc6p-m6vx-6cwq) (CVE-2026-75506) | MODERATE | OliveTin: Second-Order OS Command Injection via shellAfterCompleted | introduced 0, fixed 0.0.0-20260728155752-e5d29b68da66 | 0.0.0-20260728155752-e5d29b68da66 | 2026-11-18 |
| [GHSA-xc5w-4v5w-7x65](https://github.com/advisories/GHSA-xc5w-4v5w-7x65) (CVE-2026-67438) | MODERATE | OliveTin OS Command Injection via Custom regex: Argument Type Bypassing Shell Safety Check | introduced 0.0.0-20251025234746-ef5a67e7b8ea, fixed 0.0.0-20260708084548-995ff79736f2 | 0.0.0-20260708084548-995ff79736f2 | 2026-07-30 |
| [GHSA-jm28-2wcr-qf3h](https://github.com/advisories/GHSA-jm28-2wcr-qf3h) (CVE-2026-67439) | MODERATE | OliveTin: StartActionAndWait Endpoints Bypass \`logs\` Permission and Return Action Output | introduced 0, fixed 0.0.0-20260708085316-e421780c9885 | 0.0.0-20260708085316-e421780c9885 | 2026-07-30 |
| [GHSA-xpxj-f2fm-rqch](https://github.com/advisories/GHSA-xpxj-f2fm-rqch) (CVE-2026-67437) | HIGH | OliveTin: Unauthenticated DoS via OAuth2 State Memory Exhaustion (Unbounded Map Growth) | introduced 0.0.0-20251024001301-45f9c18bc3ee, fixed 0.0.0-20260708075951-ec114e95d297 | 0.0.0-20260708075951-ec114e95d297 | 2026-07-30 |
| [GHSA-prj9-97mp-mwh2](https://github.com/advisories/GHSA-prj9-97mp-mwh2) (CVE-2026-53541) | MODERATE | OliveTin has Unvalidated \`ot\_\`-prefixed Arguments that Bypass Input Filtering | introduced 0, fixed 0.0.0-20260531214440-ebffd9f040f7 | 0.0.0-20260531214440-ebffd9f040f7 | 2026-06-24 |
| [GHSA-f637-w7p2-m7fx](https://github.com/advisories/GHSA-f637-w7p2-m7fx) (CVE-2026-48709) | LOW | OliveTin: ValidateArgumentType API Endpoint's Missing Authentication Allows Action and Argument Enumeration | introduced 0, fixed 0.0.0-20260521230847-a3865704c854 | 0.0.0-20260521230847-a3865704c854 | 2026-06-24 |
| [GHSA-7fq5-7wr8-rjwj](https://github.com/advisories/GHSA-7fq5-7wr8-rjwj) (CVE-2026-48708) | HIGH | OliveTin has a Concurrent Template Parsing Race Condition which Leads to Cross-Request Command Contamination | introduced 0, fixed 0.0.0-20260521225117-d74da9314005 | 0.0.0-20260521225117-d74da9314005 | 2026-06-24 |
| [GHSA-xx6g-43w2-9g6g](https://github.com/advisories/GHSA-xx6g-43w2-9g6g) | MODERATE | OliveTin's email argument makes compliance harder, enables log injection | introduced 0, fixed 3000.11.3 | 3000.11.3 | 2026-03-12 |
| [GHSA-228v-wc5r-j8m7](https://github.com/advisories/GHSA-228v-wc5r-j8m7) (CVE-2026-32102) | HIGH | OliveTin Vulnerable to Unauthorized Action Output Disclosure via EventStream | introduced 0, fixed 3000.10.2 | 3000.10.2 | 2026-03-12 |
| [GHSA-364q-w7vh-vhpc](https://github.com/advisories/GHSA-364q-w7vh-vhpc) (CVE-2026-31817) | HIGH | OliveTin's unsafe parsing of UniqueTrackingId can be used to write files | introduced 0, fixed 0.0.0-20260309102040-b03af0e2eca3 | 0.0.0-20260309102040-b03af0e2eca3 | 2026-03-11 |
| [GHSA-jf73-858c-54pg](https://github.com/advisories/GHSA-jf73-858c-54pg) (CVE-2026-30233) | MODERATE | OliveTin doesn't check view permission when returning dashboards | introduced 0, fixed 0.0.0-20260305082002-d7962710e7c4 | 0.0.0-20260305082002-d7962710e7c4 | 2026-03-05 |
| [GHSA-fwhj-785h-43hh](https://github.com/advisories/GHSA-fwhj-785h-43hh) | MODERATE | OliveTin has crash on NPE by calling APIs with invalid bindings or log references | introduced 0, fixed 0.0.0-20260304225158-bb14c5da3e64 | 0.0.0-20260304225158-bb14c5da3e64 | 2026-03-05 |
| [GHSA-p443-p7w5-2f7f](https://github.com/advisories/GHSA-p443-p7w5-2f7f) (CVE-2026-30225) | MODERATE | OliveTin's RestartAction always runs actions as guest | introduced 0, fixed 0.0.0-20260305000458-cb46a597b246 | 0.0.0-20260305000458-cb46a597b246 | 2026-03-05 |
| [GHSA-gq2m-77hf-vwgh](https://github.com/advisories/GHSA-gq2m-77hf-vwgh) (CVE-2026-30224) | MODERATE | OliveTin Session Fixation: Logout Fails to Invalidate Server-Side Session | introduced 0, fixed 0.0.0-20260304233115-d6a0abc3755d15 | 0.0.0-20260304233115-d6a0abc3755d15 | 2026-03-05 |
| [GHSA-g962-2j28-3cg9](https://github.com/advisories/GHSA-g962-2j28-3cg9) (CVE-2026-30223) | HIGH | OliveTin has JWT Audience Validation Bypass in Local Key and HMAC Modes | introduced 0, fixed 0.0.0-20260304231339-e97d8ecbd8d6 | 0.0.0-20260304231339-e97d8ecbd8d6 | 2026-03-05 |
| [GHSA-4fqm-6fmh-82mq](https://github.com/advisories/GHSA-4fqm-6fmh-82mq) (CVE-2026-28790) | HIGH | OliveTin has Unauthenticated Action Termination via KillAction When Guests Must Login | introduced 0, fixed 0.0.0-20260302002902-d9804182eae4 | 0.0.0-20260302002902-d9804182eae4 | 2026-03-02 |
| [GHSA-45m3-398w-m2m9](https://github.com/advisories/GHSA-45m3-398w-m2m9) (CVE-2026-28789) | HIGH | OliveTin has unauthenticated DoS via concurrent map writes in OAuth2 state handling | introduced 0, fixed 0.0.0-20260301235225-f044d90d5525c | 0.0.0-20260301235225-f044d90d5525c | 2026-03-02 |
| [GHSA-pc8g-78pf-4xrp](https://github.com/advisories/GHSA-pc8g-78pf-4xrp) (CVE-2026-28342) | HIGH | OliveTin has Unauthenticated Denial of Service via Memory Exhaustion in PasswordHash API Endpoint | introduced 0, fixed 0.0.0-20260227002407-2eb5f0ba79d4 | 0.0.0-20260227002407-2eb5f0ba79d4 | 2026-03-02 |
| [GHSA-49gm-hh7w-wfvf](https://github.com/advisories/GHSA-49gm-hh7w-wfvf) (CVE-2026-27626) | CRITICAL | OliveTin: OS Command Injection via \`password\` argument type and webhook JSON extraction bypasses shell safety checks | introduced 0, fixed 0.0.0-20260222101908-4bbd2eab1532 | 0.0.0-20260222101908-4bbd2eab1532 | 2026-02-25 |
| [GHSA-p3qf-84rg-jxfc](https://github.com/advisories/GHSA-p3qf-84rg-jxfc) (CVE-2025-50946) | HIGH | OliveTin OS Command Injection vulnerability | introduced 0, last_affected 0.0.0-20250502155356-8c073bf45fca |  | 2025-08-13 |
