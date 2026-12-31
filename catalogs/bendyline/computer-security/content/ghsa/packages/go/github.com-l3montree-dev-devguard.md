---
id: "ghsa-package-go-github.com-l3montree-dev-devguard"
title: "github.com/l3montree-dev/devguard"
aliases:
  - "Go/github.com/l3montree-dev/devguard"
  - "github.com/l3montree-dev/devguard (Go)"
  - "pkg:golang/github.com/l3montree-dev/devguard"
  - "devguard"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/l3montree-dev/devguard"
  advisories: 9
  low: 1
  moderate: 4
  high: 3
  critical: 1
  latest: "2026-12-22"
---

# github.com/l3montree-dev/devguard

Security advisories reviewed by GitHub for the Go package github.com/l3montree-dev/devguard: 9 advisories (1 critical, 3 high, 4 moderate, 1 low), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fl3montree-dev%2Fdevguard>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-m62h-gqp7-9jrw](https://github.com/advisories/GHSA-m62h-gqp7-9jrw) (CVE-2026-77565) | LOW | DevGuard may allow adding arbitrary users to an organization without their consent | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-12-22 |
| [GHSA-rc2h-3q45-5h55](https://github.com/advisories/GHSA-rc2h-3q45-5h55) (CVE-2026-63479) | MODERATE | DevGuard: Broken Object-Level Authorization on GET endpoints leaks dependency-vulnerability details and release SBOMs/VEX across tenants (including private assets) | introduced 0, fixed 1.8.0 | 1.8.0 | 2026-12-22 |
| [GHSA-gxhm-8569-26mq](../../2026/12/GHSA-gxhm-8569-26mq.md) (CVE-2026-77566) | HIGH | DevGuard: Cross-tenant webhook hijacking and deletion: missing organization-ownership check on webhook update/delete | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-12-11 |
| [GHSA-pr5r-qq8m-ppjq](https://github.com/advisories/GHSA-pr5r-qq8m-ppjq) (CVE-2026-77563) | MODERATE | DevGuard: Remote Code Execution via config files (checkov) | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-12-11 |
| [GHSA-479r-gv45-rqj9](https://github.com/advisories/GHSA-479r-gv45-rqj9) (CVE-2026-77527) | MODERATE | DevGuard: Missing server-side validation of dependency-proxy "Minimum release age" allows silently disabling the cooldown supply-chain protection | introduced 0, fixed 1.9.1 | 1.9.1 | 2026-12-11 |
| [GHSA-2r59-v6hw-47v8](https://github.com/advisories/GHSA-2r59-v6hw-47v8) (CVE-2026-77562) | MODERATE | DevGuard: Cross-tenant write to vulnerability events: missing object-level authorization on dependency-vuln event creation | introduced 0, fixed 1.8.0 | 1.8.0 | 2026-12-11 |
| [GHSA-55x7-cxhh-m8j3](../../2026/12/GHSA-55x7-cxhh-m8j3.md) (CVE-2026-63480) | HIGH | DevGuard: Path traversal in in-toto supply-chain link upload allows authenticated project members to write arbitrary files on the DevGuard server | introduced 0, fixed 1.8.0 | 1.8.0 | 2026-12-11 |
| [GHSA-6p54-fw2f-q7gf](https://github.com/advisories/GHSA-6p54-fw2f-q7gf) (CVE-2026-48089) | HIGH | DevGuard has improper authorization on public assets | introduced 0, fixed 1.4.2 | 1.4.2 | 2026-06-11 |
| [GHSA-2g9v-7mr5-fgjg](https://github.com/advisories/GHSA-2g9v-7mr5-fgjg) (CVE-2026-42300) | CRITICAL | DevGuard has an unauthenticated identity assertion via \`X-Admin-Token\` header | introduced 0, fixed 1.2.2 | 1.2.2 | 2026-05-05 |
