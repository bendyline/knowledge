---
id: "ghsa-package-go-github.com-projectcapsule-capsule"
title: "github.com/projectcapsule/capsule"
aliases:
  - "Go/github.com/projectcapsule/capsule"
  - "github.com/projectcapsule/capsule (Go)"
  - "pkg:golang/github.com/projectcapsule/capsule"
  - "capsule"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/projectcapsule/capsule"
  advisories: 11
  moderate: 7
  high: 2
  low: 1
  critical: 1
  latest: "2026-09-18"
---

# github.com/projectcapsule/capsule

Security advisories reviewed by GitHub for the Go package github.com/projectcapsule/capsule: 11 advisories (1 critical, 2 high, 7 moderate, 1 low), most recently published 2026-09-18. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fprojectcapsule%2Fcapsule>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f94q-w3w8-cj67](https://github.com/advisories/GHSA-f94q-w3w8-cj67) (CVE-2026-61795) | MODERATE | Capsule: hostnameRegexHandler.OnUpdate validates stale (old) Tenant regex, allowing invalid AllowedHostnames regex to bypass webhook validation | introduced 0.13.0, fixed 0.13.7 | 0.13.7 | 2026-09-18 |
| [GHSA-gjw4-3v3v-rqxg](https://github.com/advisories/GHSA-gjw4-3v3v-rqxg) (CVE-2026-61672) | HIGH | Capsule: Tenant owner bypasses Capsule's forbidden namespace/service/node label and annotation enforcement | introduced 0, fixed 0.13.7 | 0.13.7 | 2026-09-18 |
| [GHSA-gxjc-74v5-3vx3](https://github.com/advisories/GHSA-gxjc-74v5-3vx3) (CVE-2026-61794) | MODERATE | Capsule: Malformed ForbiddenAnnotations.Regex can bypass Tenant validation and trigger namespace admission panic | introduced 0.13.0, fixed 0.13.7 | 0.13.7 | 2026-09-18 |
| [GHSA-jr6p-8pjj-mfx6](https://github.com/advisories/GHSA-jr6p-8pjj-mfx6) (CVE-2026-65835) | MODERATE | Capsule has an incomplete fix of CVE-2026-22872: TenantResource RawItems and Generators still allow cluster-scoped resource creation (cross-tenant privilege escalation) | introduced 0.13.0, fixed 0.13.8 | 0.13.8 | 2026-07-31 |
| [GHSA-68cj-mvg9-rgm2](https://github.com/advisories/GHSA-68cj-mvg9-rgm2) (CVE-2026-65834) | MODERATE | Capsule: CapsuleConfiguration NodeMetadata regex fields lack webhook validation, allowing MustCompile panic on all Node admission requests | introduced 0, fixed 0.13.8 | 0.13.8 | 2026-07-31 |
| [GHSA-gwxr-7h77-7777](https://github.com/advisories/GHSA-gwxr-7h77-7777) (CVE-2026-55636) | MODERATE | Capsule: Incomplete fix of CVE-2026-30963: singular/plural typo leaves namespaces/finalize unprotected | introduced 0.13.0, fixed 0.13.6 | 0.13.6 | 2026-06-17 |
| [GHSA-qjjm-7j9w-pw72](https://github.com/advisories/GHSA-qjjm-7j9w-pw72) (CVE-2026-22872) | MODERATE | Capsule TenantResource RawItems Cluster-Scoped Resource Creation Vulnerability | introduced 0, fixed 0.13.0 | 0.13.0 | 2026-05-28 |
| [GHSA-2ww6-hf35-mfjm](https://github.com/advisories/GHSA-2ww6-hf35-mfjm) (CVE-2026-30963) | LOW | Capsule Namespace Hijacking via subresource | introduced 0, fixed 0.13.0 | 0.13.0 | 2026-05-28 |
| [GHSA-fcpm-6mxq-m5vv](https://github.com/advisories/GHSA-fcpm-6mxq-m5vv) (CVE-2025-55205) | CRITICAL | Capsule tenant owners with "patch namespace" permission can hijack system namespaces label | introduced 0, fixed 0.10.4 | 0.10.4 | 2025-08-18 |
| [GHSA-mq69-4j5w-3qwp](https://github.com/advisories/GHSA-mq69-4j5w-3qwp) (CVE-2024-39690) | HIGH | Capsule tenant owner with "patch namespace" permission can hijack system namespaces | introduced 0, fixed 0.7.1 | 0.7.1 | 2024-08-20 |
| [GHSA-6758-979h-249x](https://github.com/advisories/GHSA-6758-979h-249x) (CVE-2023-46254) | MODERATE | capsule-proxy service discloses Namespaces of colliding tenants to owners of different tenants with the same ServiceAccount name | introduced 0, fixed 0.4.5 | 0.4.5 | 2023-11-07 |
