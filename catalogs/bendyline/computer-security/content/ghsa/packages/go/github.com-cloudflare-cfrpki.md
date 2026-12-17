---
id: "ghsa-package-go-github.com-cloudflare-cfrpki"
title: "github.com/cloudflare/cfrpki"
aliases:
  - "Go/github.com/cloudflare/cfrpki"
  - "github.com/cloudflare/cfrpki (Go)"
  - "pkg:golang/github.com/cloudflare/cfrpki"
  - "cfrpki"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/cloudflare/cfrpki"
  advisories: 11
  moderate: 5
  high: 5
  low: 1
  latest: "2022-10-31"
---

# github.com/cloudflare/cfrpki

Security advisories reviewed by GitHub for the Go package github.com/cloudflare/cfrpki: 11 advisories (5 high, 5 moderate, 1 low), most recently published 2022-10-31. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcloudflare%2Fcfrpki>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-pmw9-567p-68pc](https://github.com/advisories/GHSA-pmw9-567p-68pc) (CVE-2022-3616) | MODERATE | OctoRPKI crashes when max iterations is reached | introduced 0, fixed 1.4.4 | 1.4.4 | 2022-10-31 |
| [GHSA-3jhm-87m6-x959](https://github.com/advisories/GHSA-3jhm-87m6-x959) | HIGH | Path traversal mitigation bypass in OctoRPKI | introduced 0, fixed 1.4.3 | 1.4.3 | 2022-06-25 |
| [GHSA-8459-6rc9-8vf8](https://github.com/advisories/GHSA-8459-6rc9-8vf8) | LOW | Path traversal in github.com/cloudflare/cfrpki/cmd/octorpki | introduced 0, fixed 1.4.3 | 1.4.3 | 2022-02-14 |
| [GHSA-3pqh-p72c-fj85](https://github.com/advisories/GHSA-3pqh-p72c-fj85) (CVE-2021-3978) | HIGH | Improper Preservation of Permissions in github.com/cloudflare/cfrpki/cmd/octorpki | introduced 0, fixed 1.4.2 | 1.4.2 | 2021-11-19 |
| [GHSA-g9wh-3vrx-r7hg](https://github.com/advisories/GHSA-g9wh-3vrx-r7hg) (CVE-2021-3912) | MODERATE | OctoRPKI crashes when processing GZIP bomb returned via malicious repository | introduced 0, fixed 1.4.0 | 1.4.0 | 2021-11-10 |
| [GHSA-g5gj-9ggf-9vmq](https://github.com/advisories/GHSA-g5gj-9ggf-9vmq) (CVE-2021-3908) | MODERATE | Infinite certificate chain depth results in OctoRPKI running forever | introduced 0, fixed 1.4.0 | 1.4.0 | 2021-11-10 |
| [GHSA-8cvr-4rrf-f244](https://github.com/advisories/GHSA-8cvr-4rrf-f244) (CVE-2021-3909) | MODERATE | Infinite open connection causes OctoRPKI to hang forever | introduced 0, fixed 1.4.0 | 1.4.0 | 2021-11-10 |
| [GHSA-5mxh-2qfv-4g7j](https://github.com/advisories/GHSA-5mxh-2qfv-4g7j) (CVE-2021-3910) | HIGH | NUL character in ROA causes OctoRPKI to crash | introduced 0, fixed 1.4.0 | 1.4.0 | 2021-11-10 |
| [GHSA-cqh2-vc2f-q4fh](https://github.com/advisories/GHSA-cqh2-vc2f-q4fh) (CVE-2021-3907) | HIGH | Arbitrary filepath traversal via URI injection | introduced 0, fixed 1.4.4 | 1.4.4 | 2021-11-10 |
| [GHSA-w6ww-fmfx-2x22](https://github.com/advisories/GHSA-w6ww-fmfx-2x22) (CVE-2021-3911) | MODERATE | Misconfigured IP address field in ROA leads to OctoRPKI crash | introduced 0, fixed 1.4.0 | 1.4.0 | 2021-11-10 |
| [GHSA-c8xp-8mf3-62h9](https://github.com/advisories/GHSA-c8xp-8mf3-62h9) (CVE-2021-3761) | HIGH | OctoRPKI lacks contextual out-of-bounds check when validating RPKI ROA maxLength values | introduced 0, fixed 1.3.0 | 1.3.0 | 2021-09-07 |
