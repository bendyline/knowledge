---
id: "ghsa-package-npm-budibase-backend-core"
title: "@budibase/backend-core"
aliases:
  - "npm/@budibase/backend-core"
  - "@budibase/backend-core (npm)"
  - "pkg:npm/@budibase/backend-core"
ghsaPackage:
  ecosystem: "npm"
  name: "@budibase/backend-core"
  advisories: 6
  high: 2
  moderate: 2
  critical: 2
  latest: "2026-06-22"
---

# @budibase/backend-core

Security advisories reviewed by GitHub for the npm package @budibase/backend-core: 6 advisories (2 critical, 2 high, 2 moderate), most recently published 2026-06-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=%40budibase%2Fbackend-core>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-gfq7-5x4g-3xhf](https://github.com/advisories/GHSA-gfq7-5x4g-3xhf) (CVE-2026-54353) | HIGH | @budibase/backend-core has potential SSRF DNS rebinding bypass in outbound fetch validation | introduced 0, fixed 3.39.9 | 3.39.9 | 2026-06-22 |
| [GHSA-wxq7-x3qp-vcr8](https://github.com/advisories/GHSA-wxq7-x3qp-vcr8) (CVE-2026-48147) | MODERATE | Budibase: Unanchored Regex in \`matchers.ts\` Allows CSRF Bypass via Query String Injection in Budibase Worker | introduced 0, fixed 3.35.4 | 3.35.4 | 2026-06-12 |
| [GHSA-6vp2-6r7m-2jvx](https://github.com/advisories/GHSA-6vp2-6r7m-2jvx) (CVE-2026-46424) | MODERATE | Budibase: Missing Cache Invalidation on Public API Role Unassignment Allows Revoked Users to Retain Privileges for Up to 1 Hour | introduced 0, fixed 3.38.2 | 3.38.2 | 2026-05-19 |
| [GHSA-4f9j-vr4p-642r](https://github.com/advisories/GHSA-4f9j-vr4p-642r) (CVE-2026-42239) | HIGH | Budibase auth session cookies are set with httpOnly\:false — any XSS can lead to full account takeover | introduced 0, fixed 3.35.10 | 3.35.10 | 2026-04-24 |
| [GHSA-8783-3wgf-jggf](https://github.com/advisories/GHSA-8783-3wgf-jggf) (CVE-2026-41428) | CRITICAL | Budibase: Authentication Bypass via Unanchored Regex in Public Endpoint Matcher — Unauthenticated Access to Protected Endpoints | introduced 0, last_affected 3.35.3 |  | 2026-04-16 |
| [GHSA-7r9j-r86q-7g45](https://github.com/advisories/GHSA-7r9j-r86q-7g45) (CVE-2026-31818) | CRITICAL | Budibase: Server-Side Request Forgery via REST Connector with Empty Default Blacklist | introduced 0, fixed 3.33.4 | 3.33.4 | 2026-04-03 |
