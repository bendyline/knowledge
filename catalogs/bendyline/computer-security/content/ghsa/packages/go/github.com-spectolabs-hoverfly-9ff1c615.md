---
id: "ghsa-package-go-github.com-spectolabs-hoverfly-9ff1c615"
title: "github.com/SpectoLabs/hoverfly"
aliases:
  - "Go/github.com/SpectoLabs/hoverfly"
  - "github.com/SpectoLabs/hoverfly (Go)"
  - "pkg:golang/github.com/SpectoLabs/hoverfly"
  - "hoverfly"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/SpectoLabs/hoverfly"
  advisories: 5
  moderate: 1
  high: 3
  critical: 1
  latest: "2026-07-14"
---

# github.com/SpectoLabs/hoverfly

Security advisories reviewed by GitHub for the Go package github.com/SpectoLabs/hoverfly: 5 advisories (1 critical, 3 high, 1 moderate), most recently published 2026-07-14. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2FSpectoLabs%2Fhoverfly>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-42j2-w334-qxw7](https://github.com/advisories/GHSA-42j2-w334-qxw7) (CVE-2026-50018) | MODERATE | Hoverfly: Denial of Service via Goroutine Leak in Remote Post-Serve Actions | introduced 0, fixed 1.12.8 | 1.12.8 | 2026-07-14 |
| [GHSA-qrh4-p6v4-mrfg](https://github.com/advisories/GHSA-qrh4-p6v4-mrfg) (CVE-2026-50013) | HIGH | Hoverfly: Process Crash via Concurrent Map Write Race Condition in Diff Mode | introduced 0, fixed 1.12.8 | 1.12.8 | 2026-07-14 |
| [GHSA-jxmr-2h4q-rhxp](https://github.com/advisories/GHSA-jxmr-2h4q-rhxp) (CVE-2025-54376) | HIGH | WebSocket endpoint \`/api/v2/ws/logs\` reachable without authentication even when --auth is enabled | introduced 0, fixed 1.12.0 | 1.12.0 | 2025-09-10 |
| [GHSA-r4h8-hfp2-ggmf](https://github.com/advisories/GHSA-r4h8-hfp2-ggmf) (CVE-2025-54123) | CRITICAL | Hoverfly is vulnerable to Remote Code Execution through an insecure middleware implementation | introduced 0, last_affected 1.11.3 |  | 2025-09-10 |
| [GHSA-6xx4-x46f-f897](https://github.com/advisories/GHSA-6xx4-x46f-f897) (CVE-2024-45388) | HIGH | Hoverfly allows an arbitrary file read in the \`/api/v2/simulation\` endpoint (\`GHSL-2023-274\`) | introduced 0, fixed 1.10.3 | 1.10.3 | 2024-09-03 |
