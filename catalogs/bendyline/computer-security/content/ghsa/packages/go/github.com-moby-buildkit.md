---
id: "ghsa-package-go-github.com-moby-buildkit"
title: "github.com/moby/buildkit"
aliases:
  - "Go/github.com/moby/buildkit"
  - "github.com/moby/buildkit (Go)"
  - "pkg:golang/github.com/moby/buildkit"
  - "buildkit"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/moby/buildkit"
  advisories: 9
  low: 1
  moderate: 3
  high: 3
  critical: 2
  latest: "2026-08-19"
---

# github.com/moby/buildkit

Security advisories reviewed by GitHub for the Go package github.com/moby/buildkit: 9 advisories (2 critical, 3 high, 3 moderate, 1 low), most recently published 2026-08-19. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fmoby%2Fbuildkit>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-72x6-4j93-7w86](https://github.com/advisories/GHSA-72x6-4j93-7w86) (CVE-2026-61712) | LOW | BuildKit has a possible runtime DoS via unbounded group parsing | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-08-19 |
| [GHSA-7236-3392-c5c6](https://github.com/advisories/GHSA-7236-3392-c5c6) (CVE-2026-61711) | MODERATE | BuildKit: Custom frontend could bypass Seccomp/AppArmor | introduced 0, fixed 0.31.1 | 0.31.1 | 2026-08-19 |
| [GHSA-4vrq-3vrq-g6gg](https://github.com/advisories/GHSA-4vrq-3vrq-g6gg) (CVE-2026-33748) | HIGH | BuildKit Git URL subdir component can cause access to restricted files | introduced 0, fixed 0.28.1 | 0.28.1 | 2026-03-26 |
| [GHSA-4c29-8rgm-jvjj](https://github.com/advisories/GHSA-4c29-8rgm-jvjj) (CVE-2026-33747) | HIGH | BuildKit's Malicious frontend can cause file escape outside of storage root | introduced 0, fixed 0.28.1 | 0.28.1 | 2026-03-26 |
| [GHSA-9p26-698r-w4hx](https://github.com/advisories/GHSA-9p26-698r-w4hx) (CVE-2024-23650) | MODERATE | BuildKit vulnerable to possible panic when incorrect parameters sent from frontend | introduced 0, fixed 0.12.5 | 0.12.5 | 2024-01-31 |
| [GHSA-m3r6-h7wv-7xxv](https://github.com/advisories/GHSA-m3r6-h7wv-7xxv) (CVE-2024-23651) | HIGH | BuildKit vulnerable to possible race condition with accessing subpaths from cache mounts | introduced 0, fixed 0.12.5 | 0.12.5 | 2024-01-31 |
| [GHSA-4v98-7qmw-rqr8](https://github.com/advisories/GHSA-4v98-7qmw-rqr8) (CVE-2024-23652) | CRITICAL | BuildKit vulnerable to possible host system access from mount stub cleaner | introduced 0, fixed 0.12.5 | 0.12.5 | 2024-01-31 |
| [GHSA-wr6v-9f75-vh2g](https://github.com/advisories/GHSA-wr6v-9f75-vh2g) (CVE-2024-23653) | CRITICAL | Buildkit's interactive containers API does not validate entitlements check | introduced 0, fixed 0.12.5 | 0.12.5 | 2024-01-31 |
| [GHSA-gc89-7gcr-jxqc](https://github.com/advisories/GHSA-gc89-7gcr-jxqc) (CVE-2023-26054) | MODERATE | Buildkit credentials inlined to Git URLs could end up in provenance attestation | introduced 0.10.0, fixed 0.11.4 | 0.11.4 | 2023-03-07 |
