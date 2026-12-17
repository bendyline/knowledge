---
id: "ghsa-package-npm-better-auth-oauth-provider"
title: "@better-auth/oauth-provider"
aliases:
  - "npm/@better-auth/oauth-provider"
  - "@better-auth/oauth-provider (npm)"
  - "pkg:npm/@better-auth/oauth-provider"
ghsaPackage:
  ecosystem: "npm"
  name: "@better-auth/oauth-provider"
  advisories: 5
  high: 4
  moderate: 1
  latest: "2026-07-07"
---

# @better-auth/oauth-provider

Security advisories reviewed by GitHub for the npm package @better-auth/oauth-provider: 5 advisories (4 high, 1 moderate), most recently published 2026-07-07. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40better-auth%2Foauth-provider>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7w99-5wm4-3g79](https://github.com/advisories/GHSA-7w99-5wm4-3g79) (CVE-2026-53518) | HIGH | @better-auth/oauth-provider's OAuth authorization-code grant allows concurrent redemption when two token requests race the find-then-delete primitive | introduced 1.6.0, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-392p-2q2v-4372](https://github.com/advisories/GHSA-392p-2q2v-4372) (CVE-2026-53517) | HIGH | Better Auth: OAuth refresh-token rotation forks the token family on concurrent redemption | introduced 1.6.0, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-p2fr-6hmx-4528](https://github.com/advisories/GHSA-p2fr-6hmx-4528) | MODERATE | @better-auth/oauth-provider may provide access tokens for unauthorized audiences via unbound resource indicators | introduced 1.4.8, fixed 1.7.0-beta.4 | 1.7.0-beta.4 | 2026-07-07 |
| [GHSA-xr8f-h2gw-9xh6](https://github.com/advisories/GHSA-xr8f-h2gw-9xh6) (CVE-2026-41427) | HIGH | OAuth 2.1 Provider: Unprivileged users can register OAuth clients | introduced 1.4.8-beta.7, fixed 1.6.5 | 1.6.5 | 2026-04-16 |
| [GHSA-xr8f-h2gw-9xh6](https://github.com/advisories/GHSA-xr8f-h2gw-9xh6) (CVE-2026-41427) | HIGH | OAuth 2.1 Provider: Unprivileged users can register OAuth clients | introduced 1.7.0-beta.0, last_affected 1.7.0-beta.1 |  | 2026-04-16 |
