---
id: "ghsa-package-npm-auth-core"
title: "@auth/core"
aliases:
  - "npm/@auth/core"
  - "@auth/core (npm)"
  - "pkg:npm/@auth/core"
ghsaPackage:
  ecosystem: "npm"
  name: "@auth/core"
  advisories: 3
  high: 1
  critical: 1
  moderate: 1
  latest: "2026-07-23"
---

# @auth/core

Security advisories reviewed by GitHub for the npm package @auth/core: 3 advisories (1 critical, 1 high, 1 moderate), most recently published 2026-07-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40auth%2Fcore>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-xmf8-cvqr-rfgj](https://github.com/advisories/GHSA-xmf8-cvqr-rfgj) (CVE-2026-73418) | HIGH | Auth.js: getToken() throws an uncaught exception on malformed Bearer authorization headers | introduced 0.1.0, fixed 0.41.3 | 0.41.3 | 2026-07-23 |
| [GHSA-7rqj-j65f-68wh](https://github.com/advisories/GHSA-7rqj-j65f-68wh) (CVE-2026-73420) | CRITICAL | Auth.js: Email normalizer validates the address before Unicode normalization, allowing a homoglyph @ bypass | introduced 0.1.0, fixed 0.41.3 | 0.41.3 | 2026-07-23 |
| [GHSA-x445-f3h2-j279](https://github.com/advisories/GHSA-x445-f3h2-j279) (CVE-2026-73419) | MODERATE | Auth.js: OAuth state, nonce, and PKCE check cookies are not bound to the provider that created them | introduced 0, fixed 0.41.3 | 0.41.3 | 2026-07-23 |
