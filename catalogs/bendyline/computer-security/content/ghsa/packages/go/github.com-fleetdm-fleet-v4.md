---
id: "ghsa-package-go-github.com-fleetdm-fleet-v4"
title: "github.com/fleetdm/fleet/v4"
aliases:
  - "Go/github.com/fleetdm/fleet/v4"
  - "github.com/fleetdm/fleet/v4 (Go)"
  - "pkg:golang/github.com/fleetdm/fleet/v4"
  - "fleet"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/fleetdm/fleet/v4"
  advisories: 34
  low: 1
  moderate: 20
  high: 8
  critical: 5
  latest: "2026-08-20"
---

# github.com/fleetdm/fleet/v4

Security advisories reviewed by GitHub for the Go package github.com/fleetdm/fleet/v4: 34 advisories (5 critical, 8 high, 20 moderate, 1 low), most recently published 2026-08-20. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Ffleetdm%2Ffleet%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rxhg-vcww-2mpw](https://github.com/advisories/GHSA-rxhg-vcww-2mpw) | LOW | Fleet: ORDER BY column injection on activity list endpoints | introduced 0, fixed 4.89.0 | 4.89.0 | 2026-08-20 |
| [GHSA-q9c5-pp7m-fm2g](https://github.com/advisories/GHSA-q9c5-pp7m-fm2g) | MODERATE | Fleet: Unauthenticated download of in-house iOS app binaries via predictable URLs | introduced 0, fixed 4.87.0 | 4.87.0 | 2026-08-20 |
| [GHSA-88p2-jj8w-j8qg](https://github.com/advisories/GHSA-88p2-jj8w-j8qg) (CVE-2026-48786) | MODERATE | Fleet: Observer-class users can view team enroll secrets and credential-bearing configuration via target search endpoint | introduced 0, fixed 4.87.0 | 4.87.0 | 2026-08-12 |
| [GHSA-gm7f-v959-fr2g](https://github.com/advisories/GHSA-gm7f-v959-fr2g) (CVE-2026-41262) | MODERATE | Fleet DM Vulnerable to Cross-Team Policy Data Exposure via Global Policy Read Endpoint | introduced 0, fixed 4.85.0 | 4.85.0 | 2026-06-26 |
| [GHSA-x4qr-qw6h-wvxq](https://github.com/advisories/GHSA-x4qr-qw6h-wvxq) (CVE-2026-46371) | MODERATE | Fleet: Observer-level enrollment secret extraction via ORDER BY oracle on Apple MDM commands endpoint | introduced 0, fixed 4.84.2 | 4.84.2 | 2026-06-12 |
| [GHSA-vxm7-9x8v-8gm4](https://github.com/advisories/GHSA-vxm7-9x8v-8gm4) (CVE-2026-46370) | MODERATE | Fleet has observer-level enrollment secret extraction via ORDER BY oracle on labels host-listing endpoint | introduced 0, fixed 4.84.2 | 4.84.2 | 2026-06-12 |
| [GHSA-mxmp-wr3w-rvqx](https://github.com/advisories/GHSA-mxmp-wr3w-rvqx) (CVE-2026-46356) | MODERATE | Fleet: IP spoofing allows bypassing API rate limiting | introduced 0, fixed 4.80.1 | 4.80.1 | 2026-05-14 |
| [GHSA-9vcr-g537-3w5v](https://github.com/advisories/GHSA-9vcr-g537-3w5v) (CVE-2026-26191) | MODERATE | Fleet vulnerable to OS command injection in software packages | introduced 0, fixed 4.81.1 | 4.81.1 | 2026-05-14 |
| [GHSA-x67p-9m2r-fxqv](https://github.com/advisories/GHSA-x67p-9m2r-fxqv) (CVE-2026-26062) | HIGH | Fleet server may terminate unexpectedly when handling certain gRPC requests | introduced 0, fixed 4.81.0 | 4.81.0 | 2026-05-14 |
| [GHSA-ffg9-j72f-j6xm](https://github.com/advisories/GHSA-ffg9-j72f-j6xm) (CVE-2026-24899) | HIGH | Fleet Windows MDM Azure AD JWT Authentication Bypass | introduced 0, fixed 4.82.0 | 4.82.0 | 2026-05-14 |
| [GHSA-j8h8-75h3-jg53](https://github.com/advisories/GHSA-j8h8-75h3-jg53) (CVE-2026-24000) | MODERATE | Fleet has a rate limiting bypass via untrusted client IP headers | introduced 0, fixed 4.80.1 | 4.80.1 | 2026-05-14 |
| [GHSA-2rc4-7jc6-qffh](https://github.com/advisories/GHSA-2rc4-7jc6-qffh) (CVE-2026-23998) | HIGH | Fleet has a Windows MDM management endpoint authentication bypass | introduced 0, fixed 4.81.0 | 4.81.0 | 2026-05-14 |
| [GHSA-rphv-h674-5hp2](https://github.com/advisories/GHSA-rphv-h674-5hp2) (CVE-2026-27806) | HIGH | Fleet Affected by Local Privilege Escalation via Tcl Command Injection in Orbit | introduced 0, fixed 4.81.1 | 4.81.1 | 2026-04-08 |
| [GHSA-4f9r-x588-pp2h](https://github.com/advisories/GHSA-4f9r-x588-pp2h) (CVE-2026-34389) | MODERATE | Fleet's user account creation via invite does not enforce invited email address | introduced 0, fixed 4.81.0 | 4.81.0 | 2026-03-30 |
| [GHSA-w254-4hp5-7cvv](https://github.com/advisories/GHSA-w254-4hp5-7cvv) (CVE-2026-34388) | MODERATE | Fleet vulnerable to Denial of Service via unhandled gRPC log type in launcher endpoint | introduced 0, fixed 4.81.0 | 4.81.0 | 2026-03-30 |
| [GHSA-9p23-p2m4-2r4m](https://github.com/advisories/GHSA-9p23-p2m4-2r4m) (CVE-2026-34386) | MODERATE | Fleet vulnerable to SQL Injection in MDM bootstrap package by authenticated team or global admin | introduced 0, fixed 4.81.0 | 4.81.0 | 2026-03-30 |
| [GHSA-v895-833r-8c45](https://github.com/advisories/GHSA-v895-833r-8c45) (CVE-2026-34385) | MODERATE | Fleet's Apple MDM profile delivery has second-order SQL Injection that can compromise the database | introduced 0, fixed 4.81.0 | 4.81.0 | 2026-03-30 |
| [GHSA-m2h6-4xpq-qw3m](https://github.com/advisories/GHSA-m2h6-4xpq-qw3m) (CVE-2026-29180) | MODERATE | A Fleet team maintainer can transfer hosts from any team via missing source team authorization | introduced 0, fixed 4.81.1 | 4.81.1 | 2026-03-27 |
| [GHSA-99hj-44vg-hfcp](https://github.com/advisories/GHSA-99hj-44vg-hfcp) (CVE-2026-26061) | HIGH | Fleet's unbounded request body read allows remote Denial of Service | introduced 0, fixed 4.43.5-0.20260113202849-bbc1aef2987d | 4.43.5-0.20260113202849-bbc1aef2987d | 2026-03-27 |
| [GHSA-3458-r943-hmx4](https://github.com/advisories/GHSA-3458-r943-hmx4) (CVE-2026-26060) | MODERATE | Fleet: Password reset tokens remain valid after password change for 24 hours | introduced 0, fixed 4.43.5-0.20260113202849-bbc1aef2987d | 4.43.5-0.20260113202849-bbc1aef2987d | 2026-03-27 |
| [GHSA-2v6m-6xw3-6467](https://github.com/advisories/GHSA-2v6m-6xw3-6467) (CVE-2026-27465) | HIGH | Fleet: Sensitive Google Calendar credentials disclosed to low-privileged users | introduced 0, fixed 4.80.1 | 4.80.1 | 2026-02-26 |
| [GHSA-5jvp-m9h4-253h](https://github.com/advisories/GHSA-5jvp-m9h4-253h) (CVE-2026-25963) | MODERATE | Fleet: Authorization Bypass in certificate template batch deletion for team administrators | introduced 0, fixed 4.80.1 | 4.80.1 | 2026-02-26 |
| [GHSA-9pm7-6g36-6j78](https://github.com/advisories/GHSA-9pm7-6g36-6j78) (CVE-2026-24004) | MODERATE | Fleet: Unauthenticated Android device disenrollment vulnerability via Pub/Sub endpoint | introduced 0, fixed 4.80.1 | 4.80.1 | 2026-02-26 |
| [GHSA-ppwx-5jq7-px2w](https://github.com/advisories/GHSA-ppwx-5jq7-px2w) (CVE-2026-23999) | MODERATE | Fleet: Device lock PIN can be predicted if lock time is known | introduced 0, fixed 4.80.1 | 4.80.1 | 2026-02-26 |
| [GHSA-49xw-vfc4-7p43](https://github.com/advisories/GHSA-49xw-vfc4-7p43) (CVE-2026-26186) | MODERATE | Fleet has an SQL Injection vulnerability via backtick escape in ORDER BY parameter | introduced 0, fixed 4.80.1 | 4.80.1 | 2026-02-26 |
| [GHSA-4r5r-ccr6-q6f6](https://github.com/advisories/GHSA-4r5r-ccr6-q6f6) (CVE-2026-23517) | HIGH | Fleet has an Access Control vulnerability in debug/pprof endpoints | introduced 0, fixed 4.78.3-0.20260112221730-5c030e32a3a9 | 4.78.3-0.20260112221730-5c030e32a3a9 | 2026-01-20 |
| [GHSA-gfpw-jgvr-cw4j](https://github.com/advisories/GHSA-gfpw-jgvr-cw4j) (CVE-2026-22808) | MODERATE | Fleet Windows MDM endpoint has a Cross-site Scripting vulnerability | introduced 0, fixed 4.43.5-0.20260111020427-0e6c790803d1 | 4.43.5-0.20260111020427-0e6c790803d1 | 2026-01-20 |
| [GHSA-52jx-g6m5-h735](https://github.com/advisories/GHSA-52jx-g6m5-h735) (CVE-2025-27509) | CRITICAL | Fleet has SAML authentication vulnerability due to improper SAML response validation | introduced 4.64.0, fixed 4.64.2 | 4.64.2 | 2025-03-06 |
| [GHSA-52jx-g6m5-h735](https://github.com/advisories/GHSA-52jx-g6m5-h735) (CVE-2025-27509) | CRITICAL | Fleet has SAML authentication vulnerability due to improper SAML response validation | introduced 4.63.0, fixed 4.63.2 | 4.63.2 | 2025-03-06 |
| [GHSA-52jx-g6m5-h735](https://github.com/advisories/GHSA-52jx-g6m5-h735) (CVE-2025-27509) | CRITICAL | Fleet has SAML authentication vulnerability due to improper SAML response validation | introduced 4.62.0, fixed 4.62.4 | 4.62.4 | 2025-03-06 |
| [GHSA-52jx-g6m5-h735](https://github.com/advisories/GHSA-52jx-g6m5-h735) (CVE-2025-27509) | CRITICAL | Fleet has SAML authentication vulnerability due to improper SAML response validation | introduced 4.54.0, fixed 4.58.1 | 4.58.1 | 2025-03-06 |
| [GHSA-52jx-g6m5-h735](https://github.com/advisories/GHSA-52jx-g6m5-h735) (CVE-2025-27509) | CRITICAL | Fleet has SAML authentication vulnerability due to improper SAML response validation | introduced 0, fixed 4.53.2 | 4.53.2 | 2025-03-06 |
| [GHSA-w3wf-cfx3-6gcx](https://github.com/advisories/GHSA-w3wf-cfx3-6gcx) (CVE-2020-26276) | HIGH | SAML authentication vulnerability due to stdlib XML parsing | introduced 0, fixed 3.5.1 | 3.5.1 | 2022-02-11 |
| [GHSA-ch68-7cf4-35vr](https://github.com/advisories/GHSA-ch68-7cf4-35vr) (CVE-2022-23600) | MODERATE | Limited ability to spoof SAML authentication with missing audience verification in Fleet | introduced 0, fixed 4.9.1 | 4.9.1 | 2022-02-07 |
