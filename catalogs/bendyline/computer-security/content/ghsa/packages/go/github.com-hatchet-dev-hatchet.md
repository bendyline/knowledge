---
id: "ghsa-package-go-github.com-hatchet-dev-hatchet"
title: "github.com/hatchet-dev/hatchet"
aliases:
  - "Go/github.com/hatchet-dev/hatchet"
  - "github.com/hatchet-dev/hatchet (Go)"
  - "pkg:golang/github.com/hatchet-dev/hatchet"
  - "hatchet"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/hatchet-dev/hatchet"
  advisories: 7
  moderate: 5
  low: 1
  high: 1
  latest: "2026-09-22"
---

# github.com/hatchet-dev/hatchet

Security advisories reviewed by GitHub for the Go package github.com/hatchet-dev/hatchet: 7 advisories (1 high, 5 moderate, 1 low), most recently published 2026-09-22. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fhatchet-dev%2Fhatchet>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-992g-9cr3-vm5x](https://github.com/advisories/GHSA-992g-9cr3-vm5x) (CVE-2026-88978) | MODERATE | Hatchet DurableTask WorkerStatus gRPC resolves caller-supplied durable-task UUIDs via ListSatisfiedEntries with no tenant_id filter | introduced 0, fixed 0.106.1 | 0.106.1 | 2026-09-22 |
| [GHSA-9q4h-f4x5-ffq8](https://github.com/advisories/GHSA-9q4h-f4x5-ffq8) (CVE-2026-84298) | LOW | Hatchet: Cross-tenant durable callback payload disclosure in Hatchet V1 Dispatcher | introduced 0, fixed 0.95.3 | 0.95.3 | 2026-09-22 |
| [GHSA-g26x-m427-f48f](https://github.com/advisories/GHSA-g26x-m427-f48f) (CVE-2026-63342) | MODERATE | Hatchet: Cross-Tenant Durable Task Event Log Disclosure via Missing Authorization Check | introduced 0, fixed 0.91.1 | 0.91.1 | 2026-09-22 |
| [GHSA-fjwv-jf2v-j499](https://github.com/advisories/GHSA-fjwv-jf2v-j499) (CVE-2026-61681) | MODERATE | Hatchet: SSRF via Unsigned UnsubscribeURL in SNS UnsubscribeConfirmation Handler | introduced 0, fixed 0.91.1 | 0.91.1 | 2026-09-22 |
| [GHSA-phg3-3g28-wq9v](https://github.com/advisories/GHSA-phg3-3g28-wq9v) (CVE-2026-61687) | HIGH | Hatchet - Unauthenticated OAuth state CSRF / login-CSRF via empty-state collision in ValidateOAuthState | introduced 0, fixed 0.91.1 | 0.91.1 | 2026-09-21 |
| [GHSA-8x7x-83cf-c3pg](https://github.com/advisories/GHSA-8x7x-83cf-c3pg) (CVE-2026-54746) | MODERATE | Hatchet allows cross-tenant write/DoS to other tenants' workers via Dispatcher gRPC UpsertWorkerLabels and Unsubscribe | introduced 0.40.0, fixed 0.91.2 | 0.91.2 | 2026-08-28 |
| [GHSA-55gc-6fmc-fpx9](https://github.com/advisories/GHSA-55gc-6fmc-fpx9) (CVE-2026-42572) | MODERATE | Hatchet affected by cross-tenant information disclosure in \`listTasksByDAGIds\` | introduced 0, fixed 0.83.39 | 0.83.39 | 2026-05-06 |
