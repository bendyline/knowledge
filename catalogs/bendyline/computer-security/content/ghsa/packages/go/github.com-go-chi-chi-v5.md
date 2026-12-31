---
id: "ghsa-package-go-github.com-go-chi-chi-v5"
title: "github.com/go-chi/chi/v5"
aliases:
  - "Go/github.com/go-chi/chi/v5"
  - "github.com/go-chi/chi/v5 (Go)"
  - "pkg:golang/github.com/go-chi/chi/v5"
  - "chi"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/go-chi/chi/v5"
  advisories: 7
  moderate: 6
  high: 1
  latest: "2026-10-23"
---

# github.com/go-chi/chi/v5

Security advisories reviewed by GitHub for the Go package github.com/go-chi/chi/v5: 7 advisories (1 high, 6 moderate), most recently published 2026-10-23. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fgo-chi%2Fchi%2Fv5>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-j6qf-3m9c-vwj3](https://github.com/advisories/GHSA-j6qf-3m9c-vwj3) (CVE-2026-114437) | MODERATE | chi: Client IP spoofing in ClientIPFromXFF via X-Forwarded-For | introduced 0, fixed 5.4.0 | 5.4.0 | 2026-10-23 |
| [GHSA-7cgw-qmxx-7fc2](https://github.com/advisories/GHSA-7cgw-qmxx-7fc2) (withdrawn) | MODERATE | Duplicate Advisory: chi: Client IP spoofing in ClientIPFromXFF via X-Forwarded-For | introduced 0, last_affected 5.3.2 |  | 2026-10-21 |
| [GHSA-3fxj-6jh8-hvhx](https://github.com/advisories/GHSA-3fxj-6jh8-hvhx) | MODERATE | chi Has an IP Spoofing Vulnerability in \`middleware.RealIP\` | introduced 5.2.1, fixed 5.3.0 | 5.3.0 | 2026-06-25 |
| [GHSA-rjr7-jggh-pgcp](https://github.com/advisories/GHSA-rjr7-jggh-pgcp) | HIGH | chi's RealIP Middleware allows IP spoofing via unvalidated X-Forwarded-For header | introduced 0, fixed 5.3.0 | 5.3.0 | 2026-06-25 |
| [GHSA-4h76-926q-wxxw](https://github.com/advisories/GHSA-4h76-926q-wxxw) (withdrawn) | MODERATE | Duplicate Advisory: chi has an open redirect vulnerability in the RedirectSlashes middleware | introduced 5.2.2, fixed 5.2.4 | 5.2.4 | 2026-02-19 |
| [GHSA-mqqf-5wvp-8fh8](https://github.com/advisories/GHSA-mqqf-5wvp-8fh8) (CVE-2025-69725) | MODERATE | chi has an open redirect vulnerability in the RedirectSlashes middleware | introduced 5.2.2, fixed 5.2.4 | 5.2.4 | 2026-01-14 |
| [GHSA-vrw8-fxc6-2r93](https://github.com/advisories/GHSA-vrw8-fxc6-2r93) (CVE-2025-71405) | MODERATE | chi Allows Host Header Injection which Leads to Open Redirect in RedirectSlashes | introduced 0, fixed 5.2.2 | 5.2.2 | 2025-06-20 |
