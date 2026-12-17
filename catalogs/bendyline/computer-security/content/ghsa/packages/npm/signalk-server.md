---
id: "ghsa-package-npm-signalk-server"
title: "signalk-server"
aliases:
  - "npm/signalk-server"
  - "signalk-server (npm)"
  - "pkg:npm/signalk-server"
ghsaPackage:
  ecosystem: "npm"
  name: "signalk-server"
  advisories: 17
  moderate: 8
  critical: 4
  high: 4
  low: 1
  latest: "2026-11-12"
---

# signalk-server

Security advisories reviewed by GitHub for the npm package signalk-server: 17 advisories (4 critical, 4 high, 8 moderate, 1 low), most recently published 2026-11-12. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=npm&q=signalk-server>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-7m8x-x364-m26j](https://github.com/advisories/GHSA-7m8x-x364-m26j) | MODERATE | Signal K Server: Buffered logs exposed to unauthenticated WebSocket clients | introduced 0, fixed 2.31.0-beta.1 | 2.31.0-beta.1 | 2026-11-12 |
| [GHSA-7wpf-ch8f-5f4x](https://github.com/advisories/GHSA-7wpf-ch8f-5f4x) | MODERATE | signalk-server has SSRF via absolute signalk.appIcon URL in the app store icon fetcher | introduced 2.28.0-beta.2, fixed 2.34.0 | 2.34.0 | 2026-10-30 |
| [GHSA-4xm8-rg9h-jhq2](../../2026/10/GHSA-4xm8-rg9h-jhq2.md) (CVE-2026-123807) | CRITICAL | Signal K resources API path traversal can disclose the JWT signing secret and enable remote code execution | introduced 2.0.0, fixed 2.34.0 | 2.34.0 | 2026-10-30 |
| [GHSA-q59x-jc9f-gfqf](https://github.com/advisories/GHSA-q59x-jc9f-gfqf) (CVE-2026-55591) | MODERATE | Signal K Server: Server-Side Request Forgery via Remote Connection Endpoints | introduced 0, fixed 2.28.0 | 2.28.0 | 2026-06-18 |
| [GHSA-vmfm-ch9h-5c7g](https://github.com/advisories/GHSA-vmfm-ch9h-5c7g) (CVE-2026-41893) | HIGH | Signal K Server's WebSocket Login Endpoint Lacks Rate Limiting (Credential Brute-Force) | introduced 0, fixed 2.25.0 | 2.25.0 | 2026-05-04 |
| [GHSA-7gcj-phff-2884](https://github.com/advisories/GHSA-7gcj-phff-2884) (CVE-2026-39320) | HIGH | Signal K Server has an Unauthenticated Regular Expression Denial of Service (ReDoS) via WebSocket Subscription Paths | introduced 0, fixed 2.25.0 | 2.25.0 | 2026-04-21 |
| [GHSA-cxj8-ggf2-p57c](https://github.com/advisories/GHSA-cxj8-ggf2-p57c) (CVE-2026-34083) | MODERATE | Signal K Server: OAuth Authorization Code Theft via Unvalidated Host Header in OIDC Flow | introduced 2.20.0, fixed 2.24.0 | 2.24.0 | 2026-04-03 |
| [GHSA-gfmv-vh34-h2x5](https://github.com/advisories/GHSA-gfmv-vh34-h2x5) (CVE-2026-33951) | MODERATE | Signal K Server: Unauthenticated Source Priorities Manipulation | introduced 0, fixed 2.24.0-beta.1 | 2.24.0-beta.1 | 2026-04-03 |
| [GHSA-x8hc-fqv3-7gwf](https://github.com/advisories/GHSA-x8hc-fqv3-7gwf) (CVE-2026-33950) | CRITICAL | Signal K Server: Privilege Escalation by Admin Role Injection via /enableSecurity | introduced 0, fixed 2.24.0-beta.4 | 2.24.0-beta.4 | 2026-04-03 |
| [GHSA-qh3j-mrg8-f234](https://github.com/advisories/GHSA-qh3j-mrg8-f234) (CVE-2026-35038) | LOW | Signal K Server: Arbitrary Prototype Read via \`from\` Field Bypass | introduced 0, fixed 2.24.0 | 2.24.0 | 2026-04-03 |
| [GHSA-vrhw-v2hw-jffx](https://github.com/advisories/GHSA-vrhw-v2hw-jffx) (CVE-2026-25228) | MODERATE | SignalK Server has Path Traversal leading to information disclosure | introduced 0, fixed 2.20.3 | 2.20.3 | 2026-02-02 |
| [GHSA-fq56-hvg6-wvm5](https://github.com/advisories/GHSA-fq56-hvg6-wvm5) (CVE-2025-68620) | CRITICAL | Signal K Server vulnerable to JWT Token Theft via WebSocket Enumeration and Unauthenticated Polling | introduced 0, fixed 2.19.0 | 2.19.0 | 2026-01-02 |
| [GHSA-vfrf-vcj7-wvr8](https://github.com/advisories/GHSA-vfrf-vcj7-wvr8) (CVE-2025-69203) | MODERATE | Signal K Server Vulnerable to Access Request Spoofing | introduced 0, fixed 2.19.0 | 2.19.0 | 2026-01-02 |
| [GHSA-93jc-vqqc-vvvh](https://github.com/advisories/GHSA-93jc-vqqc-vvvh) (CVE-2025-68619) | HIGH | Signal K Server Vulnerable to Remote Code Execution via Malicious npm Package | introduced 0, fixed 2.9.0 | 2.9.0 | 2026-01-02 |
| [GHSA-fpf5-w967-rr2m](https://github.com/advisories/GHSA-fpf5-w967-rr2m) (CVE-2025-68273) | MODERATE | Signal K Server Vulnerable to Unauthenticated Information Disclosure via Exposed Endpoints | introduced 0, fixed 2.19.0 | 2.19.0 | 2026-01-02 |
| [GHSA-7rqc-ff8m-7j23](https://github.com/advisories/GHSA-7rqc-ff8m-7j23) (CVE-2025-68272) | HIGH | Signal K Server Vulnerable to Denial of Service via Unrestricted Access Request Flooding | introduced 0, fixed 2.19.0 | 2.19.0 | 2026-01-02 |
| [GHSA-w3x5-7c4c-66p9](https://github.com/advisories/GHSA-w3x5-7c4c-66p9) (CVE-2025-66398) | CRITICAL | Signal K Server has Unauthenticated State Pollution leading to Remote Code Execution (RCE) | introduced 0, fixed 2.19.0 | 2.19.0 | 2026-01-02 |
