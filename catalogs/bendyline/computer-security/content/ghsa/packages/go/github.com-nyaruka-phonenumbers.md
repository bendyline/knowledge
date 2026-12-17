---
id: "ghsa-package-go-github.com-nyaruka-phonenumbers"
title: "github.com/nyaruka/phonenumbers"
aliases:
  - "Go/github.com/nyaruka/phonenumbers"
  - "github.com/nyaruka/phonenumbers (Go)"
  - "pkg:golang/github.com/nyaruka/phonenumbers"
  - "phonenumbers"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/nyaruka/phonenumbers"
  advisories: 3
  moderate: 2
  high: 1
  latest: "2026-12-07"
---

# github.com/nyaruka/phonenumbers

Security advisories reviewed by GitHub for the Go package github.com/nyaruka/phonenumbers: 3 advisories (1 high, 2 moderate), most recently published 2026-12-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fnyaruka%2Fphonenumbers>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4h7c-rcfg-mqmw](https://github.com/advisories/GHSA-4h7c-rcfg-mqmw) (CVE-2026-81492) | MODERATE | phonenumbers: Unbounded allocation in Format()/IsValidNumber() via untrusted PhoneNumber.NumberOfLeadingZeros | introduced 0, fixed 1.8.1 | 1.8.1 | 2026-12-07 |
| [GHSA-374v-j3m9-frpm](../../2026/12/GHSA-374v-j3m9-frpm.md) (CVE-2026-81193) | HIGH | phonenumbers: Remote panic in Parse() via crafted RFC3966 input with \`tel:\` after \`;phone-context=\` | introduced 0, fixed 1.8.1 | 1.8.1 | 2026-12-07 |
| [GHSA-fmjh-f678-cv3x](https://github.com/advisories/GHSA-fmjh-f678-cv3x) (CVE-2025-10954) | MODERATE | github.com/nyaruka/phonenumbers Vulnerable to Improper Validation of Syntactic Correctness of Input | introduced 0, fixed 1.2.2 | 1.2.2 | 2025-09-27 |
