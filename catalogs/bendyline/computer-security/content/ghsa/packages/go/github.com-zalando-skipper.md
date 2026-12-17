---
id: "ghsa-package-go-github.com-zalando-skipper"
title: "github.com/zalando/skipper"
aliases:
  - "Go/github.com/zalando/skipper"
  - "github.com/zalando/skipper (Go)"
  - "pkg:golang/github.com/zalando/skipper"
  - "skipper"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/zalando/skipper"
  advisories: 9
  high: 6
  moderate: 2
  critical: 1
  latest: "2026-09-17"
---

# github.com/zalando/skipper

Security advisories reviewed by GitHub for the Go package github.com/zalando/skipper: 9 advisories (1 critical, 6 high, 2 moderate), most recently published 2026-09-17. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fzalando%2Fskipper>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-5gpm-rgj3-9q76](https://github.com/advisories/GHSA-5gpm-rgj3-9q76) (CVE-2026-86043) | HIGH | Skipper has OPA body-authz bypass: truncated_body mitigation fails open on chunked/HTTP-2 (incomplete fix GHSA-8qqm-fp2q-v734) | introduced 0, fixed 0.27.37 | 0.27.37 | 2026-09-17 |
| [GHSA-8qqm-fp2q-v734](https://github.com/advisories/GHSA-8qqm-fp2q-v734) (CVE-2026-65838) | HIGH | Skipper: Incomplete fix for CVE-2026-50197: an oversized body can bypass OPA deny-on-presence Rego policies | introduced 0, fixed 0.27.35 | 0.27.35 | 2026-07-17 |
| [GHSA-5587-2x54-jj6h](https://github.com/advisories/GHSA-5587-2x54-jj6h) (CVE-2026-54246) | MODERATE | Skipper's routesrv-no-auth component: All routesrv API Endpoints Lack Authentication | introduced 0, fixed 0.27.13 | 0.27.13 | 2026-07-17 |
| [GHSA-cwxq-rc9x-2jvv](https://github.com/advisories/GHSA-cwxq-rc9x-2jvv) (CVE-2026-54247) | MODERATE | Skipper: Unbounded Request Body Read in Admission Webhook Causes Memory Exhaustion DoS | introduced 0, fixed 0.26.22 | 0.26.22 | 2026-07-17 |
| [GHSA-659f-rgp5-w4wf](https://github.com/advisories/GHSA-659f-rgp5-w4wf) (CVE-2026-50197) | HIGH | Skipper: opaAuthorizeRequestWithBody filter bypasses OPA policy on Transfer-Encoding — chunked / HTTP/2 requests | introduced 0, fixed 0.26.10 | 0.26.10 | 2026-07-08 |
| [GHSA-mxxc-p822-2hx9](https://github.com/advisories/GHSA-mxxc-p822-2hx9) (CVE-2026-24470) | HIGH | Skipper Ingress Controller Allows Unauthorized Access to Internal Services via ExternalName | introduced 0, fixed 0.24.0 | 0.24.0 | 2026-01-26 |
| [GHSA-cc8m-98fm-rc9g](https://github.com/advisories/GHSA-cc8m-98fm-rc9g) (CVE-2026-23742) | HIGH | Skipper is vulnerable to arbitrary code execution through lua filters | introduced 0, fixed 0.23.0 | 0.23.0 | 2026-01-16 |
| [GHSA-f2rj-m42r-6jm2](https://github.com/advisories/GHSA-f2rj-m42r-6jm2) (CVE-2022-38580) | CRITICAL | Skipper vulnerable to SSRF via X-Skipper-Proxy | introduced 0, fixed 0.13.237 | 0.13.237 | 2022-10-25 |
| [GHSA-qx2j-85q5-ffp8](https://github.com/advisories/GHSA-qx2j-85q5-ffp8) (CVE-2022-34296) | HIGH | Query predicate bypass in Zalando Skipper | introduced 0, fixed 0.13.218 | 0.13.218 | 2022-06-24 |
