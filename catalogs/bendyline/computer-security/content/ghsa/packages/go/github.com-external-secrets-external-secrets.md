---
id: "ghsa-package-go-github.com-external-secrets-external-secrets"
title: "github.com/external-secrets/external-secrets"
aliases:
  - "Go/github.com/external-secrets/external-secrets"
  - "github.com/external-secrets/external-secrets (Go)"
  - "pkg:golang/github.com/external-secrets/external-secrets"
  - "external-secrets"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/external-secrets/external-secrets"
  advisories: 7
  high: 5
  moderate: 1
  critical: 1
  latest: "2026-10-06"
---

# github.com/external-secrets/external-secrets

Security advisories reviewed by GitHub for the Go package github.com/external-secrets/external-secrets: 7 advisories (1 critical, 5 high, 1 moderate), most recently published 2026-10-06. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fexternal-secrets%2Fexternal-secrets>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q7hv-xx6h-q2x8](../../2026/10/GHSA-q7hv-xx6h-q2x8.md) (CVE-2026-26287) | HIGH | External Secrets Operator: label enforcement bypass in webhook generator enables secret exfiltration | introduced 0.10.0, fixed 1.3.2 | 1.3.2 | 2026-10-06 |
| [GHSA-wv26-88m5-6h59](https://github.com/advisories/GHSA-wv26-88m5-6h59) (CVE-2026-42875) | MODERATE | External Secrets Operator has Namespace Isolation Bypass in CAProvider ConfigMap Resolution for SecretStore | introduced 0, fixed 2.4.0 | 2.4.0 | 2026-05-05 |
| [GHSA-r2pg-r6h7-crf3](https://github.com/advisories/GHSA-r2pg-r6h7-crf3) (CVE-2026-34984) | HIGH | External Secrets Operator has DNS-based secret exfiltration via getHostByName in External Secrets v2 template engine | introduced 0, fixed 1.3.3-0.20260331202714-6800989bdc12 | 1.3.3-0.20260331202714-6800989bdc12 | 2026-04-13 |
| [GHSA-r2pg-r6h7-crf3](https://github.com/advisories/GHSA-r2pg-r6h7-crf3) (CVE-2026-34984) | HIGH | External Secrets Operator has DNS-based secret exfiltration via getHostByName in External Secrets v2 template engine | introduced 2.0.0, last_affected 2.2.0 |  | 2026-04-13 |
| [GHSA-77v3-r3jw-j2v2](https://github.com/advisories/GHSA-77v3-r3jw-j2v2) (CVE-2026-22822) | CRITICAL | External Secrets Operator insecurely retrieves secrets through the getSecretKey templating function | introduced 0.20.2, fixed 1.2.0 | 1.2.0 | 2026-01-20 |
| [GHSA-fcxq-v2r3-cc8h](https://github.com/advisories/GHSA-fcxq-v2r3-cc8h) (CVE-2025-55196) | HIGH | External Secrets Operator's Missing Namespace Restriction Allows Unauthorized Secret Access | introduced 0.15.0, fixed 0.19.2 | 0.19.2 | 2025-08-13 |
| [GHSA-qwgc-rr35-h4x9](https://github.com/advisories/GHSA-qwgc-rr35-h4x9) (CVE-2024-45041) | HIGH | External Secrets Operator vulnerable to privilege escalation | introduced 0, fixed 0.10.2 | 0.10.2 | 2024-09-09 |
