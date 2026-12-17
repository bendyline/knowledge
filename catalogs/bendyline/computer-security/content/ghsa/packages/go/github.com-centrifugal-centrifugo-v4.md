---
id: "ghsa-package-go-github.com-centrifugal-centrifugo-v4"
title: "github.com/centrifugal/centrifugo/v4"
aliases:
  - "Go/github.com/centrifugal/centrifugo/v4"
  - "github.com/centrifugal/centrifugo/v4 (Go)"
  - "pkg:golang/github.com/centrifugal/centrifugo/v4"
  - "centrifugo"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/centrifugal/centrifugo/v4"
  advisories: 3
  high: 1
  low: 1
  critical: 1
  latest: "2026-07-01"
---

# github.com/centrifugal/centrifugo/v4

Security advisories reviewed by GitHub for the Go package github.com/centrifugal/centrifugo/v4: 3 advisories (1 critical, 1 high, 1 low), most recently published 2026-07-01. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcentrifugal%2Fcentrifugo%2Fv4>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-g6vg-wj8f-48cj](https://github.com/advisories/GHSA-g6vg-wj8f-48cj) (CVE-2026-49998) | HIGH | Centrifugo's dynamic JWKS key cache keyed only by \`kid\` allows cross-issuer JWT authentication bypass | introduced 0, last_affected 4.1.5 |  | 2026-07-01 |
| [GHSA-q926-c743-49qj](https://github.com/advisories/GHSA-q926-c743-49qj) | LOW | Centrifugo's InsecureSkipTokenSignatureVerify flag silently disables JWT verification with no warning | introduced 0, last_affected 4.1.5 |  | 2026-03-13 |
| [GHSA-j77h-rr39-c552](https://github.com/advisories/GHSA-j77h-rr39-c552) (CVE-2026-32301) | CRITICAL | Centrifugo: SSRF via unverified JWT claims interpolated into dynamic JWKS endpoint URL | introduced 0, last_affected 4.1.5 |  | 2026-03-13 |
