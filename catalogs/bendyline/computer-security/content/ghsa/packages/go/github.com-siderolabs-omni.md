---
id: "ghsa-package-go-github.com-siderolabs-omni"
title: "github.com/siderolabs/omni"
aliases:
  - "Go/github.com/siderolabs/omni"
  - "github.com/siderolabs/omni (Go)"
  - "pkg:golang/github.com/siderolabs/omni"
  - "omni"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/siderolabs/omni"
  advisories: 11
  high: 6
  low: 3
  moderate: 2
  latest: "2026-06-05"
---

# github.com/siderolabs/omni

Security advisories reviewed by GitHub for the Go package github.com/siderolabs/omni: 11 advisories (6 high, 2 moderate, 3 low), most recently published 2026-06-05. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fsiderolabs%2Fomni>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wv8c-6mx2-xf4j](https://github.com/advisories/GHSA-wv8c-6mx2-xf4j) (CVE-2026-45726) | HIGH | Omni: Reader-level users can retrieve imported cluster CA keys via ResourceService | introduced 1.3.0, fixed 1.6.6 | 1.6.6 | 2026-06-05 |
| [GHSA-wv8c-6mx2-xf4j](https://github.com/advisories/GHSA-wv8c-6mx2-xf4j) (CVE-2026-45726) | HIGH | Omni: Reader-level users can retrieve imported cluster CA keys via ResourceService | introduced 1.7.0, fixed 1.7.3 | 1.7.3 | 2026-06-05 |
| [GHSA-c66c-vq6w-fvh5](https://github.com/advisories/GHSA-c66c-vq6w-fvh5) (CVE-2026-45723) | LOW | Omni: Operator can traverse image-factory API paths via unsanitized \`talos_version\` in CreateSchematic | introduced 0, fixed 1.6.6 | 1.6.6 | 2026-06-05 |
| [GHSA-c66c-vq6w-fvh5](https://github.com/advisories/GHSA-c66c-vq6w-fvh5) (CVE-2026-45723) | LOW | Omni: Operator can traverse image-factory API paths via unsanitized \`talos_version\` in CreateSchematic | introduced 1.7.0, fixed 1.7.3 | 1.7.3 | 2026-06-05 |
| [GHSA-5x9f-6vg5-qg4m](https://github.com/advisories/GHSA-5x9f-6vg5-qg4m) (CVE-2026-45720) | HIGH | Omni has a TOCTOU race condition that allows multiple concurrent uses of a single-use SAML session token | introduced 0, fixed 1.6.6 | 1.6.6 | 2026-06-05 |
| [GHSA-5x9f-6vg5-qg4m](https://github.com/advisories/GHSA-5x9f-6vg5-qg4m) (CVE-2026-45720) | HIGH | Omni has a TOCTOU race condition that allows multiple concurrent uses of a single-use SAML session token | introduced 1.7.0, fixed 1.7.3 | 1.7.3 | 2026-06-05 |
| [GHSA-77r9-w39m-9xh5](https://github.com/advisories/GHSA-77r9-w39m-9xh5) (CVE-2025-61688) | HIGH | Omni vulnerable to information leak via API | introduced 1.1.0-beta.0, fixed 1.1.5 | 1.1.5 | 2025-10-13 |
| [GHSA-77r9-w39m-9xh5](https://github.com/advisories/GHSA-77r9-w39m-9xh5) (CVE-2025-61688) | HIGH | Omni vulnerable to information leak via API | introduced 0, fixed 1.0.2 | 1.0.2 | 2025-10-13 |
| [GHSA-4p3p-cr38-v5xp](https://github.com/advisories/GHSA-4p3p-cr38-v5xp) (CVE-2025-59836) | MODERATE | Omni is Vulnerable to DoS via Empty Create/Update Resource Requests | introduced 1.1.0-beta.0, fixed 1.1.5 | 1.1.5 | 2025-10-13 |
| [GHSA-4p3p-cr38-v5xp](https://github.com/advisories/GHSA-4p3p-cr38-v5xp) (CVE-2025-59836) | MODERATE | Omni is Vulnerable to DoS via Empty Create/Update Resource Requests | introduced 0, fixed 1.0.2 | 1.0.2 | 2025-10-13 |
| [GHSA-hqrf-67pm-wgfq](https://github.com/advisories/GHSA-hqrf-67pm-wgfq) (CVE-2025-59824) | LOW | Omni Wireguard SideroLink potential escape | introduced 0, fixed 0.48.0 | 0.48.0 | 2025-09-24 |
