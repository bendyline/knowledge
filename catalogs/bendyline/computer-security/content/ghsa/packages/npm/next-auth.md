---
id: "ghsa-package-npm-next-auth"
title: "next-auth"
aliases:
  - "npm/next-auth"
  - "next-auth (npm)"
  - "pkg:npm/next-auth"
ghsaPackage:
  ecosystem: "npm"
  name: "next-auth"
  advisories: 24
  critical: 5
  high: 7
  moderate: 9
  low: 3
  latest: "2026-07-23"
---

# next-auth

Security advisories reviewed by GitHub for the npm package next-auth: 24 advisories (5 critical, 7 high, 9 moderate, 3 low), most recently published 2026-07-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=next-auth>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-8fpg-xm3f-6cx3](https://github.com/advisories/GHSA-8fpg-xm3f-6cx3) (CVE-2026-73421) | CRITICAL | Auth.js: Configuration errors can cause existence-based auth checks to fail open (auth object populated with an error) | introduced 5.0.0-beta.0, fixed 5.0.0-beta.32 | 5.0.0-beta.32 | 2026-07-23 |
| [GHSA-xmf8-cvqr-rfgj](https://github.com/advisories/GHSA-xmf8-cvqr-rfgj) (CVE-2026-73418) | HIGH | Auth.js: getToken() throws an uncaught exception on malformed Bearer authorization headers | introduced 5.0.0-beta.0, fixed 5.0.0-beta.32 | 5.0.0-beta.32 | 2026-07-23 |
| [GHSA-xmf8-cvqr-rfgj](https://github.com/advisories/GHSA-xmf8-cvqr-rfgj) (CVE-2026-73418) | HIGH | Auth.js: getToken() throws an uncaught exception on malformed Bearer authorization headers | introduced 4.0.6, fixed 4.24.15 | 4.24.15 | 2026-07-23 |
| [GHSA-7rqj-j65f-68wh](https://github.com/advisories/GHSA-7rqj-j65f-68wh) (CVE-2026-73420) | CRITICAL | Auth.js: Email normalizer validates the address before Unicode normalization, allowing a homoglyph @ bypass | introduced 4.10.3, fixed 4.24.15 | 4.24.15 | 2026-07-23 |
| [GHSA-7rqj-j65f-68wh](https://github.com/advisories/GHSA-7rqj-j65f-68wh) (CVE-2026-73420) | CRITICAL | Auth.js: Email normalizer validates the address before Unicode normalization, allowing a homoglyph @ bypass | introduced 5.0.0-beta.1, fixed 5.0.0-beta.32 | 5.0.0-beta.32 | 2026-07-23 |
| [GHSA-x445-f3h2-j279](https://github.com/advisories/GHSA-x445-f3h2-j279) (CVE-2026-73419) | MODERATE | Auth.js: OAuth state, nonce, and PKCE check cookies are not bound to the provider that created them | introduced 5.0.0-beta.1, fixed 5.0.0-beta.32 | 5.0.0-beta.32 | 2026-07-23 |
| [GHSA-x445-f3h2-j279](https://github.com/advisories/GHSA-x445-f3h2-j279) (CVE-2026-73419) | MODERATE | Auth.js: OAuth state, nonce, and PKCE check cookies are not bound to the provider that created them | introduced 0, fixed 4.24.15 | 4.24.15 | 2026-07-23 |
| [GHSA-5jpx-9hw9-2fx4](https://github.com/advisories/GHSA-5jpx-9hw9-2fx4) | MODERATE | NextAuthjs Email misdelivery Vulnerability | introduced 0, fixed 4.24.12 | 4.24.12 | 2025-10-29 |
| [GHSA-5jpx-9hw9-2fx4](https://github.com/advisories/GHSA-5jpx-9hw9-2fx4) | MODERATE | NextAuthjs Email misdelivery Vulnerability | introduced 5.0.0-beta.0, fixed 5.0.0-beta.30 | 5.0.0-beta.30 | 2025-10-29 |
| [GHSA-v64w-49xw-qq89](https://github.com/advisories/GHSA-v64w-49xw-qq89) (CVE-2023-48309) | MODERATE | Possible user mocking that bypasses basic authentication | introduced 0, fixed 4.24.5 | 4.24.5 | 2023-11-20 |
| [GHSA-7r7x-4c4q-c4qf](https://github.com/advisories/GHSA-7r7x-4c4q-c4qf) (CVE-2023-27490) | HIGH | Missing proper state, nonce and PKCE checks for OAuth authentication | introduced 0, fixed 4.20.1 | 4.20.1 | 2023-03-13 |
| [GHSA-p6mm-27gq-9v3p](https://github.com/advisories/GHSA-p6mm-27gq-9v3p) (CVE-2022-31186) | LOW | next-auth before v4.10.2 and v3.29.9 leaks excessive information into log | introduced 0, fixed 3.29.9 | 3.29.9 | 2022-08-06 |
| [GHSA-p6mm-27gq-9v3p](https://github.com/advisories/GHSA-p6mm-27gq-9v3p) (CVE-2022-31186) | LOW | next-auth before v4.10.2 and v3.29.9 leaks excessive information into log | introduced 4.0.0, fixed 4.10.2 | 4.10.2 | 2022-08-06 |
| [GHSA-xv97-c62v-4587](https://github.com/advisories/GHSA-xv97-c62v-4587) (CVE-2022-35924) | CRITICAL | NextAuth.js before 4.10.3 and 3.29.10 sending verification requests (magic link) to unwanted emails | introduced 4.0.0, fixed 4.10.3 | 4.10.3 | 2022-08-02 |
| [GHSA-xv97-c62v-4587](https://github.com/advisories/GHSA-xv97-c62v-4587) (CVE-2022-35924) | CRITICAL | NextAuth.js before 4.10.3 and 3.29.10 sending verification requests (magic link) to unwanted emails | introduced 0, fixed 3.29.10 | 3.29.10 | 2022-08-02 |
| [GHSA-pgjx-7f9g-9463](https://github.com/advisories/GHSA-pgjx-7f9g-9463) (CVE-2022-31127) | HIGH | Improper handling of email input | introduced 0, fixed 3.29.8 | 3.29.8 | 2022-07-06 |
| [GHSA-pgjx-7f9g-9463](https://github.com/advisories/GHSA-pgjx-7f9g-9463) (CVE-2022-31127) | HIGH | Improper handling of email input | introduced 4.0.0, fixed 4.9.0 | 4.9.0 | 2022-07-06 |
| [GHSA-g5fm-jp9v-2432](https://github.com/advisories/GHSA-g5fm-jp9v-2432) (CVE-2022-31093) | HIGH | Improper Handling of \`callbackUrl\` parameter in next-auth | introduced 0, fixed 3.29.5 | 3.29.5 | 2022-06-21 |
| [GHSA-g5fm-jp9v-2432](https://github.com/advisories/GHSA-g5fm-jp9v-2432) (CVE-2022-31093) | HIGH | Improper Handling of \`callbackUrl\` parameter in next-auth | introduced 4.0.0, fixed 4.5.0 | 4.5.0 | 2022-06-21 |
| [GHSA-q2mx-j4x2-2h74](https://github.com/advisories/GHSA-q2mx-j4x2-2h74) (CVE-2022-29214) | MODERATE | URL Redirection to Untrusted Site ('Open Redirect') in next-auth | introduced 0, fixed 3.29.3 | 3.29.3 | 2022-05-24 |
| [GHSA-q2mx-j4x2-2h74](https://github.com/advisories/GHSA-q2mx-j4x2-2h74) (CVE-2022-29214) | MODERATE | URL Redirection to Untrusted Site ('Open Redirect') in next-auth | introduced 4.0.0, fixed 4.3.3 | 4.3.3 | 2022-05-24 |
| [GHSA-f9wg-5f46-cjmw](https://github.com/advisories/GHSA-f9wg-5f46-cjmw) (CVE-2022-24858) | MODERATE | NextAuth.js default redirect callback vulnerable to open redirects | introduced 0, fixed 3.29.2 | 3.29.2 | 2022-04-22 |
| [GHSA-f9wg-5f46-cjmw](https://github.com/advisories/GHSA-f9wg-5f46-cjmw) (CVE-2022-24858) | MODERATE | NextAuth.js default redirect callback vulnerable to open redirects | introduced 4.0.0, fixed 4.3.2 | 4.3.2 | 2022-04-22 |
| [GHSA-pg53-56cg-4m8q](https://github.com/advisories/GHSA-pg53-56cg-4m8q) (CVE-2021-21310) | LOW | Token verification bug in next-auth | introduced 0, fixed 3.3.0 | 3.3.0 | 2021-02-11 |
