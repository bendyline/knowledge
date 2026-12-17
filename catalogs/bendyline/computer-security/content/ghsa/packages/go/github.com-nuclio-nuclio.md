---
id: "ghsa-package-go-github.com-nuclio-nuclio"
title: "github.com/nuclio/nuclio"
aliases:
  - "Go/github.com/nuclio/nuclio"
  - "github.com/nuclio/nuclio (Go)"
  - "pkg:golang/github.com/nuclio/nuclio"
  - "nuclio"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/nuclio/nuclio"
  advisories: 5
  moderate: 1
  high: 3
  critical: 1
  latest: "2026-07-16"
---

# github.com/nuclio/nuclio

Security advisories reviewed by GitHub for the Go package github.com/nuclio/nuclio: 5 advisories (1 critical, 3 high, 1 moderate), most recently published 2026-07-16. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fnuclio%2Fnuclio>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wpcj-rmv4-86qg](https://github.com/advisories/GHSA-wpcj-rmv4-86qg) (CVE-2026-52832) | MODERATE | Nuclio: Unauthenticated path traversal in spec.handler allows arbitrary file write in Dashboard container | introduced 0, fixed 1.16.5 | 1.16.5 | 2026-07-16 |
| [GHSA-3v79-m2cg-89ww](https://github.com/advisories/GHSA-3v79-m2cg-89ww) (CVE-2026-52833) | HIGH | Nuclio: Unsanitized runtimeAttributes.repositories injected into Groovy build.gradle leads to build-time RCE | introduced 0, fixed 1.16.5 | 1.16.5 | 2026-07-16 |
| [GHSA-v5px-423j-pf7p](https://github.com/advisories/GHSA-v5px-423j-pf7p) (CVE-2026-52831) | CRITICAL | Nuclio: Unsanitized cron trigger event headers/body injected into CronJob shell command leads to persistent RCE | introduced 0, fixed 0.0.0-20260601075854-3356b86a8bfa | 0.0.0-20260601075854-3356b86a8bfa | 2026-07-08 |
| [GHSA-m8xg-8xg9-mxhm](https://github.com/advisories/GHSA-m8xg-8xg9-mxhm) (CVE-2026-45730) | HIGH | Nuclio: Missing authorization on project write paths allows any authenticated user to modify or delete any project | introduced 0, fixed 0.0.0-20260513101907-1915cd26d514 | 0.0.0-20260513101907-1915cd26d514 | 2026-06-04 |
| [GHSA-95fj-3w7g-4r27](https://github.com/advisories/GHSA-95fj-3w7g-4r27) (CVE-2026-29042) | HIGH | Nuclio Shell Runtime Command Injection Leading to Privilege Escalation | introduced 0, fixed 1.15.20 | 1.15.20 | 2026-03-04 |
