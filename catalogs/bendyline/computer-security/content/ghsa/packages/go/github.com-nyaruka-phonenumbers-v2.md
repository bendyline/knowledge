---
id: "ghsa-package-go-github.com-nyaruka-phonenumbers-v2"
title: "github.com/nyaruka/phonenumbers/v2"
aliases:
  - "Go/github.com/nyaruka/phonenumbers/v2"
  - "github.com/nyaruka/phonenumbers/v2 (Go)"
  - "pkg:golang/github.com/nyaruka/phonenumbers/v2"
  - "phonenumbers"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/nyaruka/phonenumbers/v2"
  advisories: 2
  moderate: 1
  high: 1
  latest: "2026-12-07"
---

# github.com/nyaruka/phonenumbers/v2

Security advisories reviewed by GitHub for the Go package github.com/nyaruka/phonenumbers/v2: 2 advisories (1 high, 1 moderate), most recently published 2026-12-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fnyaruka%2Fphonenumbers%2Fv2>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-4h7c-rcfg-mqmw](https://github.com/advisories/GHSA-4h7c-rcfg-mqmw) (CVE-2026-81492) | MODERATE | phonenumbers: Unbounded allocation in Format()/IsValidNumber() via untrusted PhoneNumber.NumberOfLeadingZeros | introduced 2.0.0, fixed 2.0.4 | 2.0.4 | 2026-12-07 |
| [GHSA-374v-j3m9-frpm](../../2026/12/GHSA-374v-j3m9-frpm.md) (CVE-2026-81193) | HIGH | phonenumbers: Remote panic in Parse() via crafted RFC3966 input with \`tel:\` after \`;phone-context=\` | introduced 2.0.0, fixed 2.0.4 | 2.0.4 | 2026-12-07 |
