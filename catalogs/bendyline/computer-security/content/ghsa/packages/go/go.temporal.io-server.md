---
id: "ghsa-package-go-go.temporal.io-server"
title: "go.temporal.io/server"
aliases:
  - "Go/go.temporal.io/server"
  - "go.temporal.io/server (Go)"
  - "pkg:golang/go.temporal.io/server"
  - "server"
ghsaPackage:
  ecosystem: "Go"
  name: "go.temporal.io/server"
  advisories: 16
  moderate: 10
  low: 6
  latest: "2026-04-10"
---

# go.temporal.io/server

Security advisories reviewed by GitHub for the Go package go.temporal.io/server: 16 advisories (10 moderate, 6 low), most recently published 2026-04-10. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=go.temporal.io%2Fserver>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-q98v-9f9w-f49q](https://github.com/advisories/GHSA-q98v-9f9w-f49q) (CVE-2026-5724) | MODERATE | Temporal does not enforce authentication and authorization for the streaming AdminService/StreamWorkflowReplicationMessages endpoint | introduced 0, fixed 1.28.4 | 1.28.4 | 2026-04-10 |
| [GHSA-q98v-9f9w-f49q](https://github.com/advisories/GHSA-q98v-9f9w-f49q) (CVE-2026-5724) | MODERATE | Temporal does not enforce authentication and authorization for the streaming AdminService/StreamWorkflowReplicationMessages endpoint | introduced 1.29.0-135.0, fixed 1.29.6 | 1.29.6 | 2026-04-10 |
| [GHSA-q98v-9f9w-f49q](https://github.com/advisories/GHSA-q98v-9f9w-f49q) (CVE-2026-5724) | MODERATE | Temporal does not enforce authentication and authorization for the streaming AdminService/StreamWorkflowReplicationMessages endpoint | introduced 1.30.0-143.0, fixed 1.30.4 | 1.30.4 | 2026-04-10 |
| [GHSA-xpg8-3hhp-p7w8](https://github.com/advisories/GHSA-xpg8-3hhp-p7w8) (CVE-2026-5199) | LOW | Temporal Server: attacker-controlled namespace could signal, delete, and reset workflows or activities in a victim namespace on the same cluster | introduced 1.30.0-143.0, fixed 1.30.3 | 1.30.3 | 2026-04-01 |
| [GHSA-xpg8-3hhp-p7w8](https://github.com/advisories/GHSA-xpg8-3hhp-p7w8) (CVE-2026-5199) | LOW | Temporal Server: attacker-controlled namespace could signal, delete, and reset workflows or activities in a victim namespace on the same cluster | introduced 0, fixed 1.29.5 | 1.29.5 | 2026-04-01 |
| [GHSA-hmhp-gh8m-c8xp](https://github.com/advisories/GHSA-hmhp-gh8m-c8xp) (CVE-2025-14987) | MODERATE | Temporal has an Incorrect Authorization vulnerability | introduced 0, fixed 1.27.4 | 1.27.4 | 2025-12-30 |
| [GHSA-hmhp-gh8m-c8xp](https://github.com/advisories/GHSA-hmhp-gh8m-c8xp) (CVE-2025-14987) | MODERATE | Temporal has an Incorrect Authorization vulnerability | introduced 1.28.0, fixed 1.28.2 | 1.28.2 | 2025-12-30 |
| [GHSA-hmhp-gh8m-c8xp](https://github.com/advisories/GHSA-hmhp-gh8m-c8xp) (CVE-2025-14987) | MODERATE | Temporal has an Incorrect Authorization vulnerability | introduced 1.29.0, fixed 1.29.2 | 1.29.2 | 2025-12-30 |
| [GHSA-hmhp-gh8m-c8xp](https://github.com/advisories/GHSA-hmhp-gh8m-c8xp) (CVE-2025-14987) | MODERATE | Temporal has an Incorrect Authorization vulnerability | introduced 1.29.0-0, fixed 1.29.0-135.0.0.20251218190115-b292a32bacdf | 1.29.0-135.0.0.20251218190115-b292a32bacdf | 2025-12-30 |
| [GHSA-p2gr-hm8g-q772](https://github.com/advisories/GHSA-p2gr-hm8g-q772) (CVE-2025-14986) | LOW | Temporal has a namespace policy bypass allowing requests to be authorized for incorrect contexts | introduced 1.24.0, fixed 1.27.4 | 1.27.4 | 2025-12-30 |
| [GHSA-p2gr-hm8g-q772](https://github.com/advisories/GHSA-p2gr-hm8g-q772) (CVE-2025-14986) | LOW | Temporal has a namespace policy bypass allowing requests to be authorized for incorrect contexts | introduced 1.28.0, fixed 1.28.2 | 1.28.2 | 2025-12-30 |
| [GHSA-p2gr-hm8g-q772](https://github.com/advisories/GHSA-p2gr-hm8g-q772) (CVE-2025-14986) | LOW | Temporal has a namespace policy bypass allowing requests to be authorized for incorrect contexts | introduced 1.29.0, fixed 1.29.2 | 1.29.2 | 2025-12-30 |
| [GHSA-p768-c3pr-6459](https://github.com/advisories/GHSA-p768-c3pr-6459) (CVE-2025-8396) | MODERATE | Temporal OSS Server Vulnerable to Allocation of Resources Without Limits or Throttling | introduced 0, fixed 1.26.3 | 1.26.3 | 2025-09-15 |
| [GHSA-p768-c3pr-6459](https://github.com/advisories/GHSA-p768-c3pr-6459) (CVE-2025-8396) | MODERATE | Temporal OSS Server Vulnerable to Allocation of Resources Without Limits or Throttling | introduced 1.27.0-126.0, fixed 1.27.3 | 1.27.3 | 2025-09-15 |
| [GHSA-p768-c3pr-6459](https://github.com/advisories/GHSA-p768-c3pr-6459) (CVE-2025-8396) | MODERATE | Temporal OSS Server Vulnerable to Allocation of Resources Without Limits or Throttling | introduced 1.28.0-129.0, fixed 1.28.1 | 1.28.1 | 2025-09-15 |
| [GHSA-gm2g-2xr9-pxxj](https://github.com/advisories/GHSA-gm2g-2xr9-pxxj) (CVE-2023-3485) | LOW | Temporal Server vulnerable to Incorrect Authorization and Insecure Default Initialization of Resource | introduced 0, fixed 1.20.0 | 1.20.0 | 2023-06-30 |
