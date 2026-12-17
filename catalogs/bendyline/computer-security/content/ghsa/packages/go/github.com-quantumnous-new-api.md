---
id: "ghsa-package-go-github.com-quantumnous-new-api"
title: "github.com/QuantumNous/new-api"
aliases:
  - "Go/github.com/QuantumNous/new-api"
  - "github.com/QuantumNous/new-api (Go)"
  - "pkg:golang/github.com/QuantumNous/new-api"
  - "new-api"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/QuantumNous/new-api"
  advisories: 14
  moderate: 5
  critical: 2
  high: 7
  latest: "2026-08-17"
---

# github.com/QuantumNous/new-api

Security advisories reviewed by GitHub for the Go package github.com/QuantumNous/new-api: 14 advisories (2 critical, 7 high, 5 moderate), most recently published 2026-08-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2FQuantumNous%2Fnew-api>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j6gc-4893-qwmp](https://github.com/advisories/GHSA-j6gc-4893-qwmp) (CVE-2026-64865) | MODERATE | New API: Redis user quota cache overwrite via PUT /api/user/self allows quota bypass | introduced 0, fixed 1.0.0-rc.16 | 1.0.0-rc.16 | 2026-08-17 |
| [GHSA-8r8v-xf7q-rcpr](https://github.com/advisories/GHSA-8r8v-xf7q-rcpr) (CVE-2026-71479) | CRITICAL | New API: Integer overflow in quota billing yields negative charges (self-crediting) | introduced 0, fixed 1.0.0-rc.18 | 1.0.0-rc.18 | 2026-08-17 |
| [GHSA-p845-629j-rcj6](https://github.com/advisories/GHSA-p845-629j-rcj6) (CVE-2026-64866) | MODERATE | New API: Admin can reset passkeys for same-level or higher-privileged users | introduced 0.9.1.3, fixed 1.0.0-rc.7 | 1.0.0-rc.7 | 2026-08-17 |
| [GHSA-v828-m3pf-vq9q](https://github.com/advisories/GHSA-v828-m3pf-vq9q) (CVE-2026-64868) | HIGH | New API: Unauthenticated payment webhooks allow memory and disk DoS via unbounded body reads and full-body logging | introduced 0, fixed 1.0.0-rc.11 | 1.0.0-rc.11 | 2026-08-17 |
| [GHSA-6x2c-phff-wx57](https://github.com/advisories/GHSA-6x2c-phff-wx57) (CVE-2026-64859) | CRITICAL | New API: User List API Leaks Root User Access Token Leading to Privilege Escalation | introduced 0, fixed 1.0.0-rc.7 | 1.0.0-rc.7 | 2026-08-17 |
| [GHSA-26v7-h57m-gh9m](https://github.com/advisories/GHSA-26v7-h57m-gh9m) (CVE-2026-44342) | MODERATE | New API is vulnerable to CSRF through user email binding | introduced 0, fixed 0.12.0-alpha.1 | 0.12.0-alpha.1 | 2026-07-07 |
| [GHSA-6qcr-qxgr-m7fv](https://github.com/advisories/GHSA-6qcr-qxgr-m7fv) (CVE-2026-33655) | HIGH | New API: SSRF Protection Bypass via Unresolved Hostname in Notification URLs | introduced 0, fixed 0.12.0-alpha.1 | 0.12.0-alpha.1 | 2026-07-07 |
| [GHSA-v5c3-6wvc-pc2q](https://github.com/advisories/GHSA-v5c3-6wvc-pc2q) (CVE-2026-42339) | HIGH | QuantumNous/new-api has an SSRF Filter Bypass via 0.0.0.0 | introduced 0, last_affected 0.11.9-alpha.1 |  | 2026-05-06 |
| [GHSA-xff3-5c9p-2mr4](https://github.com/advisories/GHSA-xff3-5c9p-2mr4) (CVE-2026-41432) | HIGH | New API: Stripe Webhook Signature Bypass via Empty Secret Enables Unlimited Quota Fraud | introduced 0, fixed 0.12.10 | 0.12.10 | 2026-04-24 |
| [GHSA-f35r-v9x5-r8mc](https://github.com/advisories/GHSA-f35r-v9x5-r8mc) (CVE-2026-30886) | MODERATE | New API: IDOR in VideoProxy allows cross-user video content access via missing ownership check | introduced 0, fixed 0.11.4-alpha.2 | 0.11.4-alpha.2 | 2026-03-23 |
| [GHSA-5353-f8fq-65vc](https://github.com/advisories/GHSA-5353-f8fq-65vc) (CVE-2026-32879) | MODERATE | New API has passkey-based secure step-up verification bypass for root-only channel secret disclosure | introduced 0.10.0, last_affected 0.11.9-alpha.1 |  | 2026-03-23 |
| [GHSA-299v-8pq9-5gjq](https://github.com/advisories/GHSA-299v-8pq9-5gjq) (CVE-2026-25802) | HIGH | New API has Potential XSS in its MarkdownRenderer component | introduced 0, fixed 0.10.8-alpha.9 | 0.10.8-alpha.9 | 2026-02-23 |
| [GHSA-w6x6-9fp7-fqm4](https://github.com/advisories/GHSA-w6x6-9fp7-fqm4) (CVE-2026-25591) | HIGH | New API has an SQL LIKE Wildcard Injection DoS via Token Search | introduced 0, fixed 0.10.8-alpha.10 | 0.10.8-alpha.10 | 2026-02-23 |
| [GHSA-9f46-w24h-69w4](https://github.com/advisories/GHSA-9f46-w24h-69w4) (CVE-2025-62155) | HIGH | new-api is vulnerable to SSRF Bypass | introduced 0, fixed 0.9.6 | 0.9.6 | 2025-11-24 |
