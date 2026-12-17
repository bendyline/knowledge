---
id: "ghsa-package-go-github.com-imgproxy-imgproxy-v3"
title: "github.com/imgproxy/imgproxy/v3"
aliases:
  - "Go/github.com/imgproxy/imgproxy/v3"
  - "github.com/imgproxy/imgproxy/v3 (Go)"
  - "pkg:golang/github.com/imgproxy/imgproxy/v3"
  - "imgproxy"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/imgproxy/imgproxy/v3"
  advisories: 5
  critical: 1
  high: 2
  moderate: 2
  latest: "2026-10-30"
---

# github.com/imgproxy/imgproxy/v3

Security advisories reviewed by GitHub for the Go package github.com/imgproxy/imgproxy/v3: 5 advisories (1 critical, 2 high, 2 moderate), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fimgproxy%2Fimgproxy%2Fv3>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-hff9-5pqw-6w9f](../../2026/10/GHSA-hff9-5pqw-6w9f.md) | CRITICAL | imgproxy has integer overflow in imgproxy ICO loader that causes denial of service and may permit remote code execution | introduced 4.0.0, fixed 4.0.16 | 4.0.16 | 2026-10-30 |
| [GHSA-494m-4556-wf5p](../../2026/10/GHSA-494m-4556-wf5p.md) | HIGH | imgproxy has out-of-bounds heap read/write in ICO loader BMP header reconstruction that allows unauthenticated remote worker crash | introduced 3.3.0, fixed 4.0.17 | 4.0.17 | 2026-10-30 |
| [GHSA-mmq5-xm89-9pfg](../../2026/10/GHSA-mmq5-xm89-9pfg.md) | HIGH | imgproxy has unbounded memory allocation in ICO loader that allows unauthenticated memory-exhaustion DoS via crafted data_size field | introduced 3.3.0, fixed 4.0.16 | 4.0.16 | 2026-10-30 |
| [GHSA-9x7h-ggc3-xg47](https://github.com/advisories/GHSA-9x7h-ggc3-xg47) (CVE-2023-30019) | MODERATE | imgproxy is vulnerable to Server-Side Request Forgery | introduced 0, fixed 3.15.0 | 3.15.0 | 2023-05-08 |
| [GHSA-ch9g-x9j7-rcgp](https://github.com/advisories/GHSA-ch9g-x9j7-rcgp) (CVE-2023-1496) | MODERATE | imgproxy Cross-site Scripting vulnerability | introduced 0, fixed 3.14.0 | 3.14.0 | 2023-03-19 |
