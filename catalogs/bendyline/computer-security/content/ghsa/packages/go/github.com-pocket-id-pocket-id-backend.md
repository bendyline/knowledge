---
id: "ghsa-package-go-github.com-pocket-id-pocket-id-backend"
title: "github.com/pocket-id/pocket-id/backend"
aliases:
  - "Go/github.com/pocket-id/pocket-id/backend"
  - "github.com/pocket-id/pocket-id/backend (Go)"
  - "pkg:golang/github.com/pocket-id/pocket-id/backend"
  - "backend"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/pocket-id/pocket-id/backend"
  advisories: 7
  critical: 1
  high: 4
  moderate: 2
  latest: "2026-11-09"
---

# github.com/pocket-id/pocket-id/backend

Security advisories reviewed by GitHub for the Go package github.com/pocket-id/pocket-id/backend: 7 advisories (1 critical, 4 high, 2 moderate), most recently published 2026-11-09. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpocket-id%2Fpocket-id%2Fbackend>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-rm8c-2cv8-jwf6](../../2026/11/GHSA-rm8c-2cv8-jwf6.md) (CVE-2026-115770) | CRITICAL | Pocket ID: Email verification token remains valid after address change, enabling arbitrary verified-email spoofing | introduced 0, fixed 0.0.0-20260727180059-43aaccd5bfac | 0.0.0-20260727180059-43aaccd5bfac | 2026-11-09 |
| [GHSA-q4xm-p75h-h9p3](../../2026/11/GHSA-q4xm-p75h-h9p3.md) (CVE-2026-62662) | HIGH | Pocket ID: The client credentials grant allows any OIDC client to obtain tokens for arbitrary audiences | introduced 0, fixed 0.0.0-20260622164202-8158452b3730 | 0.0.0-20260622164202-8158452b3730 | 2026-11-09 |
| [GHSA-2wvm-8mvp-22qv](https://github.com/advisories/GHSA-2wvm-8mvp-22qv) (CVE-2026-55834) | MODERATE | Pocket-ID has an Open Redirect on the OIDC /authorize page via unvalidated redirect_uri with prompt=none | introduced 2.6.0, fixed 2.9.0 | 2.9.0 | 2026-08-28 |
| [GHSA-hp74-gm6m-2qm5](https://github.com/advisories/GHSA-hp74-gm6m-2qm5) | MODERATE | Pocket ID has a reauthentication bypass via one-time access token login — passkey step-up requirement defeated by JWT freshness check that accepts any login method | introduced 0, fixed 0.0.0-20260419162744-978ac87deffe | 0.0.0-20260419162744-978ac87deffe | 2026-07-28 |
| [GHSA-w6p7-2fxx-4f44](https://github.com/advisories/GHSA-w6p7-2fxx-4f44) (CVE-2026-43983) | HIGH | Pocket ID: OIDC refresh token flow bypasses authorization revocation, account disabling, and group restrictions | introduced 0, fixed 0.0.0-20260419162744-978ac87deffe | 0.0.0-20260419162744-978ac87deffe | 2026-07-28 |
| [GHSA-qh6q-598w-w6m2](https://github.com/advisories/GHSA-qh6q-598w-w6m2) (CVE-2026-28513) | HIGH | Pocket ID: OIDC authorization code validation uses AND instead of OR, allowing cross-client token exchange | introduced 0, fixed 0.0.0-20260307173642-b59e35cb59ae | 0.0.0-20260307173642-b59e35cb59ae | 2026-03-09 |
| [GHSA-9h33-g3ww-mqff](https://github.com/advisories/GHSA-9h33-g3ww-mqff) (CVE-2026-28512) | HIGH | Pocket ID: OAuth redirect_uri validation bypass via userinfo/host confusion | introduced 0, fixed 0.0.0-20260228130835-3a339e33191c | 0.0.0-20260228130835-3a339e33191c | 2026-03-09 |
