---
id: "ghsa-package-npm-better-auth"
title: "better-auth"
aliases:
  - "npm/better-auth"
  - "better-auth (npm)"
  - "pkg:npm/better-auth"
ghsaPackage:
  ecosystem: "npm"
  name: "better-auth"
  advisories: 33
  high: 21
  moderate: 4
  low: 4
  critical: 4
  latest: "2026-12-22"
---

# better-auth

Security advisories reviewed by GitHub for the npm package better-auth: 33 advisories (4 critical, 21 high, 4 moderate, 4 low), most recently published 2026-12-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=better-auth>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q747-mqgr-4gh7](../../2026/12/GHSA-q747-mqgr-4gh7.md) (CVE-2026-141323) | HIGH | better-auth: Phone numbers can be claimed before they are verified | introduced 0.4.12-beta.7, fixed 1.7.16 | 1.7.16 | 2026-12-22 |
| [GHSA-q747-mqgr-4gh7](../../2026/12/GHSA-q747-mqgr-4gh7.md) (CVE-2026-141323) | HIGH | better-auth: Phone numbers can be claimed before they are verified | introduced 1.8.0-beta.0, fixed 1.8.0-beta.5 | 1.8.0-beta.5 | 2026-12-22 |
| [GHSA-vr8j-hjfq-3p96](https://github.com/advisories/GHSA-vr8j-hjfq-3p96) (withdrawn) | MODERATE | Duplicate Advisory: better-auth: Phone numbers can be claimed before they are verified | introduced 0.4.12-beta.7 |  | 2026-12-01 |
| [GHSA-44jh-23m7-hpcf](https://github.com/advisories/GHSA-44jh-23m7-hpcf) | LOW | @better-auth/drizzle-adapter: Concurrent requests can exceed rate limits on PostgreSQL | introduced 1.6.17, fixed 1.7.7 | 1.7.7 | 2026-10-27 |
| [GHSA-r4xp-prcw-77qf](../../2026/10/GHSA-r4xp-prcw-77qf.md) | HIGH | better-auth: OAuth Proxy lets an attacker sign in as another user | introduced 1.5.0-beta.12, fixed 1.7.7 | 1.7.7 | 2026-10-27 |
| [GHSA-965c-763c-88jm](../../2026/10/GHSA-965c-763c-88jm.md) (CVE-2026-114607) | CRITICAL | better-auth: OAuth state can be used as a Magic Link to sign in as another user | introduced 1.4.0-beta.18, fixed 1.7.7 | 1.7.7 | 2026-10-27 |
| [GHSA-q84f-53jg-9ppm](../../2026/10/GHSA-q84f-53jg-9ppm.md) | HIGH | better-auth: Device login approval does not show the requesting client or permissions | introduced 1.3.8-beta.3, fixed 1.7.0-rc.3 | 1.7.0-rc.3 | 2026-10-27 |
| [GHSA-3q45-2fh7-66cj](https://github.com/advisories/GHSA-3q45-2fh7-66cj) (withdrawn) | CRITICAL | Duplicate Advisory: better-auth has an external request basePath modification DoS | introduced 0, fixed 1.4.2 | 1.4.2 | 2026-08-02 |
| [GHSA-qq9h-g4jm-xgf3](https://github.com/advisories/GHSA-qq9h-g4jm-xgf3) | HIGH | Better Auth: Account takeover via pre-account hijacking on magic-link and email-OTP sign-in | introduced 1.1.3, fixed 1.6.22 | 1.6.22 | 2026-07-24 |
| [GHSA-qq9h-g4jm-xgf3](https://github.com/advisories/GHSA-qq9h-g4jm-xgf3) | HIGH | Better Auth: Account takeover via pre-account hijacking on magic-link and email-OTP sign-in | introduced 1.7.0-beta.0, fixed 1.7.0-beta.10 | 1.7.0-beta.10 | 2026-07-24 |
| [GHSA-2vg6-77g8-24mp](https://github.com/advisories/GHSA-2vg6-77g8-24mp) | LOW | Better Auth: Stale sessions persist after user deletion across admin, anonymous, and SCIM flows | introduced 0.3.4, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-7w99-5wm4-3g79](https://github.com/advisories/GHSA-7w99-5wm4-3g79) (CVE-2026-53518) | HIGH | @better-auth/oauth-provider's OAuth authorization-code grant allows concurrent redemption when two token requests race the find-then-delete primitive | introduced 0, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-392p-2q2v-4372](https://github.com/advisories/GHSA-392p-2q2v-4372) (CVE-2026-53517) | HIGH | Better Auth: OAuth refresh-token rotation forks the token family on concurrent redemption | introduced 1.4.8-beta.7, fixed 1.6.0 | 1.6.0 | 2026-07-07 |
| [GHSA-9h47-pqcx-hjr4](https://github.com/advisories/GHSA-9h47-pqcx-hjr4) | HIGH | Better Auth has insecure cryptographic defaults in oidcProvider: alg=none advertised and plain PKCE accepted by default | introduced 0, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-86j7-9j95-vpqj](https://github.com/advisories/GHSA-86j7-9j95-vpqj) | HIGH | Better Auth has stored XSS in the auth-server origin via javascript: redirect_uri in oidc-provider and mcp | introduced 0, fixed 1.6.13 | 1.6.13 | 2026-07-07 |
| [GHSA-86j7-9j95-vpqj](https://github.com/advisories/GHSA-86j7-9j95-vpqj) | HIGH | Better Auth has stored XSS in the auth-server origin via javascript: redirect_uri in oidc-provider and mcp | introduced 1.7.0-beta.0, fixed 1.7.0-beta.4 | 1.7.0-beta.4 | 2026-07-07 |
| [GHSA-g38m-r43w-p2q7](https://github.com/advisories/GHSA-g38m-r43w-p2q7) (CVE-2026-53516) | HIGH | Better Auth has an account takeover issue via OAuth auto-link to unverified pre-registered email | introduced 0, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-fmh4-wcc4-5jm3](https://github.com/advisories/GHSA-fmh4-wcc4-5jm3) (CVE-2026-53514) | HIGH | Better Auth vulnerable to unauthorized invitation acceptance via unverified email match in organization plugin | introduced 0, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-pw9m-5jxm-xr6h](https://github.com/advisories/GHSA-pw9m-5jxm-xr6h) (CVE-2026-53512) | CRITICAL | Better Auth: OAuth refresh-token replay via missing client authentication on oidc-provider and mcp plugins | introduced 0, fixed 1.6.11 | 1.6.11 | 2026-07-07 |
| [GHSA-cq3f-vc6p-68fh](https://github.com/advisories/GHSA-cq3f-vc6p-68fh) (CVE-2026-45337) | HIGH | Better Auth: Device authorization approve and deny accept any authenticated session while the user code is pending | introduced 1.6.0, fixed 1.6.11 | 1.6.11 | 2026-06-04 |
| [GHSA-p6v2-xcpg-h6xw](https://github.com/advisories/GHSA-p6v2-xcpg-h6xw) (CVE-2026-45364) | HIGH | Better Auth: Rate limiter keys IPv6 addresses individually and is bypassable via prefix rotation | introduced 0, fixed 1.4.17 | 1.4.17 | 2026-05-15 |
| [GHSA-p6v2-xcpg-h6xw](https://github.com/advisories/GHSA-p6v2-xcpg-h6xw) (CVE-2026-45364) | HIGH | Better Auth: Rate limiter keys IPv6 addresses individually and is bypassable via prefix rotation | introduced 1.5.0-beta.1, fixed 1.5.0-beta.9 | 1.5.0-beta.9 | 2026-05-15 |
| [GHSA-wxw3-q3m9-c3jr](https://github.com/advisories/GHSA-wxw3-q3m9-c3jr) | MODERATE | Better Auth: OAuth callback accepts mismatched \`state\` when cookie-backed state storage is used without PKCE | introduced 0, fixed 1.6.2 | 1.6.2 | 2026-05-15 |
| [GHSA-xg6x-h9c9-2m83](https://github.com/advisories/GHSA-xg6x-h9c9-2m83) | CRITICAL | Better Auth Has Two-Factor Authentication Bypass via Premature Session Caching (session.cookieCache) | introduced 0, fixed 1.4.9 | 1.4.9 | 2026-04-03 |
| [GHSA-x732-6j76-qmhm](https://github.com/advisories/GHSA-x732-6j76-qmhm) | HIGH | Better Auth's rou3 Dependency has Double-Slash Path Normalization which can Bypass disabledPaths Config and Rate Limits | introduced 0, fixed 1.4.5 | 1.4.5 | 2025-12-16 |
| [GHSA-569q-mpph-wgww](https://github.com/advisories/GHSA-569q-mpph-wgww) (CVE-2025-71401) | HIGH | Better Auth affected by external request basePath modification DoS | introduced 0, fixed 1.4.2 | 1.4.2 | 2025-12-01 |
| [GHSA-wmjr-v86c-m9jj](https://github.com/advisories/GHSA-wmjr-v86c-m9jj) | LOW | Better Auth's multi-session sign-out hook allows forged cookies to revoke arbitrary sessions | introduced 1.3.34, fixed 1.4.0 | 1.4.0 | 2025-11-26 |
| [GHSA-99h5-pjcv-gr6v](https://github.com/advisories/GHSA-99h5-pjcv-gr6v) (CVE-2025-61928) | HIGH | Better Auth: Unauthenticated API key creation through api-key plugin | introduced 0, fixed 1.3.26 | 1.3.26 | 2025-10-09 |
| [GHSA-36rg-gfq2-3h56](https://github.com/advisories/GHSA-36rg-gfq2-3h56) (CVE-2025-53535) | LOW | Better Auth Open Redirect Vulnerability in originCheck Middleware Affects Multiple Routes | introduced 0, fixed 1.2.10 | 1.2.10 | 2025-07-07 |
| [GHSA-vp58-j275-797x](https://github.com/advisories/GHSA-vp58-j275-797x) | HIGH | Better Auth allows bypassing the trustedOrigins Protection which leads to ATO | introduced 0, fixed 1.1.21 | 1.1.21 | 2025-02-24 |
| [GHSA-hjpm-7mrm-26w8](https://github.com/advisories/GHSA-hjpm-7mrm-26w8) (CVE-2025-27143) | MODERATE | Beter Auth has an Open Redirect via Scheme-Less Callback Parameter | introduced 0, fixed 1.1.20 | 1.1.20 | 2025-02-24 |
| [GHSA-9x4v-xfq5-m8x5](https://github.com/advisories/GHSA-9x4v-xfq5-m8x5) | MODERATE | Better Auth URL parameter HTML Injection (Reflected Cross-Site scripting) | introduced 0.0.2, fixed 1.1.16 | 1.1.16 | 2025-02-05 |
| [GHSA-8jhw-6pjj-8723](https://github.com/advisories/GHSA-8jhw-6pjj-8723) (CVE-2024-56734) | HIGH | Better Auth has an Open Redirect Vulnerability in Verify Email Endpoint | introduced 0, fixed 1.1.6 | 1.1.6 | 2024-12-30 |
