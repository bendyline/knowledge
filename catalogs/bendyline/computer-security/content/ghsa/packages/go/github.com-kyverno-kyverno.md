---
id: "ghsa-package-go-github.com-kyverno-kyverno"
title: "github.com/kyverno/kyverno"
aliases:
  - "Go/github.com/kyverno/kyverno"
  - "github.com/kyverno/kyverno (Go)"
  - "pkg:golang/github.com/kyverno/kyverno"
  - "kyverno"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/kyverno/kyverno"
  advisories: 27
  critical: 4
  high: 18
  moderate: 5
  latest: "2026-08-26"
---

# github.com/kyverno/kyverno

Security advisories reviewed by GitHub for the Go package github.com/kyverno/kyverno: 27 advisories (4 critical, 18 high, 5 moderate), most recently published 2026-08-26. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fkyverno%2Fkyverno>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-79gf-7frw-68m9](https://github.com/advisories/GHSA-79gf-7frw-68m9) (CVE-2026-54523) | CRITICAL | Kyverno's NamespacedGeneratingPolicy generator.apply() namespace argument unvalidated -- background controller creates RoleBindings in any namespace including kube-system | introduced 1.18.0, fixed 1.18.2 | 1.18.2 | 2026-08-26 |
| [GHSA-fpjq-c37h-cqcv](https://github.com/advisories/GHSA-fpjq-c37h-cqcv) (CVE-2026-41485) | HIGH | Kyverno Controller Denial of Service via forEach Mutation Panic | introduced 1.13.0, fixed 1.16.4 | 1.16.4 | 2026-04-24 |
| [GHSA-fpjq-c37h-cqcv](https://github.com/advisories/GHSA-fpjq-c37h-cqcv) (CVE-2026-41485) | HIGH | Kyverno Controller Denial of Service via forEach Mutation Panic | introduced 1.17.0-rc.1, fixed 1.17.2 | 1.17.2 | 2026-04-24 |
| [GHSA-8wfp-579w-6r25](https://github.com/advisories/GHSA-8wfp-579w-6r25) | HIGH | Kyverno apiCall automatically forwards ServiceAccount token to external endpoints (credential leak) | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-04-16 |
| [GHSA-f9g8-6ppc-pqq4](https://github.com/advisories/GHSA-f9g8-6ppc-pqq4) (CVE-2026-41323) | HIGH | Kyverno: ServiceAccount token leaked to external servers via apiCall service URL | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-04-16 |
| [GHSA-cvq5-hhx3-f99p](https://github.com/advisories/GHSA-cvq5-hhx3-f99p) (CVE-2026-41068) | HIGH | Kyverno: Cross-Namespace Read Bypasses RBAC Isolation (CVE-2026-22039 Incomplete Fix) | introduced 0, last_affected 1.17.1 |  | 2026-04-16 |
| [GHSA-rggm-jjmc-3394](https://github.com/advisories/GHSA-rggm-jjmc-3394) (CVE-2026-4789) | HIGH | Kyverno has SSRF via CEL http.Get/http.Post in NamespacedValidatingPolicy allows cross-namespace data access | introduced 1.16.0, fixed 1.17.0 | 1.17.0 | 2026-04-14 |
| [GHSA-q93q-v844-jrqp](https://github.com/advisories/GHSA-q93q-v844-jrqp) (CVE-2026-40868) | HIGH | kyverno apicall servicecall implicit bearer token injection leaks kyverno serviceaccount token | introduced 0, fixed 1.17.0 | 1.17.0 | 2026-04-14 |
| [GHSA-fmqp-4wfc-w3v7](https://github.com/advisories/GHSA-fmqp-4wfc-w3v7) | HIGH | Kyverno APICall SSRF Vulnerability Leading to Multi-Tenant Isolation Breach | introduced 0, fixed 1.16.2 | 1.16.2 | 2026-04-14 |
| [GHSA-qr4g-8hrp-c4rw](https://github.com/advisories/GHSA-qr4g-8hrp-c4rw) | HIGH | Kyverno has unrestricted outbound requests in Kyverno apiCall enabling SSRF | introduced 0, last_affected 1.17.1 |  | 2026-04-14 |
| [GHSA-qqrv-2hch-83q4](https://github.com/advisories/GHSA-qqrv-2hch-83q4) (withdrawn) | MODERATE | Duplicate Advisory: Kyverno is vulnerable to server-side request forgery (SSRF) | introduced 1.16.0, last_affected 1.17.1 |  | 2026-03-30 |
| [GHSA-r2rj-wwm5-x6mq](https://github.com/advisories/GHSA-r2rj-wwm5-x6mq) (CVE-2026-23881) | HIGH | Kyverno Denial of Service via Context Variable Amplification in Policy Engine | introduced 0, fixed 1.15.3 | 1.15.3 | 2026-01-27 |
| [GHSA-r2rj-wwm5-x6mq](https://github.com/advisories/GHSA-r2rj-wwm5-x6mq) (CVE-2026-23881) | HIGH | Kyverno Denial of Service via Context Variable Amplification in Policy Engine | introduced 1.16.0-rc.1, fixed 1.16.3 | 1.16.3 | 2026-01-27 |
| [GHSA-8p9x-46gm-qfx2](https://github.com/advisories/GHSA-8p9x-46gm-qfx2) (CVE-2026-22039) | CRITICAL | Kyverno Cross-Namespace Privilege Escalation via Policy apiCall | introduced 0, fixed 1.15.3 | 1.15.3 | 2026-01-27 |
| [GHSA-8p9x-46gm-qfx2](https://github.com/advisories/GHSA-8p9x-46gm-qfx2) (CVE-2026-22039) | CRITICAL | Kyverno Cross-Namespace Privilege Escalation via Policy apiCall | introduced 1.16.0-rc.1, fixed 1.16.3 | 1.16.3 | 2026-01-27 |
| [GHSA-gg4x-fgg2-h9w9](https://github.com/advisories/GHSA-gg4x-fgg2-h9w9) | CRITICAL | Bypassing Kyverno Policies via Double Policy Exceptions | introduced 1.9.0, fixed 1.13.0 | 1.13.0 | 2026-01-06 |
| [GHSA-r5p3-955p-5ggq](https://github.com/advisories/GHSA-r5p3-955p-5ggq) (CVE-2025-47281) | HIGH | Kyverno's Improper JMESPath Variable Evaluation Lead to Denial of Service | introduced 0, fixed 1.14.2 | 1.14.2 | 2025-07-22 |
| [GHSA-jrr2-x33p-6hvc](https://github.com/advisories/GHSA-jrr2-x33p-6hvc) (CVE-2025-46342) | HIGH | Kyverno vulnerable to bypass of policy rules that use namespace selectors in match statements | introduced 0, fixed 1.13.5 | 1.13.5 | 2025-04-29 |
| [GHSA-jrr2-x33p-6hvc](https://github.com/advisories/GHSA-jrr2-x33p-6hvc) (CVE-2025-46342) | HIGH | Kyverno vulnerable to bypass of policy rules that use namespace selectors in match statements | introduced 1.14.0-alpha.1, fixed 1.14.0 | 1.14.0 | 2025-04-29 |
| [GHSA-459x-q9hg-4gpq](https://github.com/advisories/GHSA-459x-q9hg-4gpq) | HIGH | Kyverno vulnerable to SSRF via Service Calls | introduced 0, last_affected 1.13.4 |  | 2025-04-15 |
| [GHSA-46mp-8w32-6g94](https://github.com/advisories/GHSA-46mp-8w32-6g94) (CVE-2025-29778) | MODERATE | Kyverno ignores subjectRegExp and IssuerRegExp | introduced 1.13.0, fixed 1.14.0-alpha.1 | 1.14.0-alpha.1 | 2025-03-24 |
| [GHSA-qjvc-p88j-j9rm](https://github.com/advisories/GHSA-qjvc-p88j-j9rm) (CVE-2024-48921) | HIGH | Kyverno's PolicyException objects can be created in any namespace by default | introduced 0, fixed 1.13.0 | 1.13.0 | 2024-10-29 |
| [GHSA-3hfq-cx9j-923w](https://github.com/advisories/GHSA-3hfq-cx9j-923w) (CVE-2023-47630) | HIGH | Attacker can cause Kyverno user to unintentionally consume insecure image | introduced 0, fixed 1.10.5 | 1.10.5 | 2023-11-14 |
| [GHSA-hq4m-4948-64cc](https://github.com/advisories/GHSA-hq4m-4948-64cc) (CVE-2023-34091) | MODERATE | Kyverno resource with a deletionTimestamp may allow policy circumvention | introduced 0, fixed 1.10.0 | 1.10.0 | 2023-06-05 |
| [GHSA-hgv6-w7r3-w4qw](https://github.com/advisories/GHSA-hgv6-w7r3-w4qw) | MODERATE | Kyverno vulnerable due to usage of insecure cipher | introduced 0, fixed 1.9.5 | 1.9.5 | 2023-05-30 |
| [GHSA-33hq-f2mf-jm3c](https://github.com/advisories/GHSA-33hq-f2mf-jm3c) (CVE-2023-33191) | MODERATE | kyverno seccomp control can be circumvented | introduced 1.9.2, fixed 1.9.4 | 1.9.4 | 2023-05-25 |
| [GHSA-m3cq-xcx9-3gvm](https://github.com/advisories/GHSA-m3cq-xcx9-3gvm) (CVE-2022-47633) | HIGH | kyverno verifyImages rule bypass possible with malicious proxy/registry | introduced 1.8.3, fixed 1.8.5 | 1.8.5 | 2022-12-21 |
