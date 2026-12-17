---
id: "ghsa-package-go-github.com-pomerium-pomerium"
title: "github.com/pomerium/pomerium"
aliases:
  - "Go/github.com/pomerium/pomerium"
  - "github.com/pomerium/pomerium (Go)"
  - "pkg:golang/github.com/pomerium/pomerium"
  - "pomerium"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/pomerium/pomerium"
  advisories: 19
  high: 7
  moderate: 6
  critical: 6
  latest: "2026-07-15"
---

# github.com/pomerium/pomerium

Security advisories reviewed by GitHub for the Go package github.com/pomerium/pomerium: 19 advisories (6 critical, 7 high, 6 moderate), most recently published 2026-07-15. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fpomerium%2Fpomerium>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-ggw3-5987-rx77](https://github.com/advisories/GHSA-ggw3-5987-rx77) (CVE-2026-50285) | HIGH | Pomerium Pre-Auth Memory Exhaustion via Unbounded zstd Decompression in HPKE Callback | introduced 0.32.6, fixed 0.32.8 | 0.32.8 | 2026-07-15 |
| [GHSA-r7rh-jww5-5fjr](https://github.com/advisories/GHSA-r7rh-jww5-5fjr) (CVE-2024-47616) | HIGH | Pomerium service account access token may grant unintended access to databroker API | introduced 0, fixed 0.27.1 | 0.27.1 | 2024-10-02 |
| [GHSA-q98f-2x4p-prjr](https://github.com/advisories/GHSA-q98f-2x4p-prjr) (CVE-2022-24797) | MODERATE | Exposure of debug and metrics endpoints in Pomerium | introduced 0.16.0, fixed 0.17.1 | 0.17.1 | 2024-09-06 |
| [GHSA-rrqr-7w59-637v](https://github.com/advisories/GHSA-rrqr-7w59-637v) (CVE-2024-39315) | MODERATE | Pomerium exposed OAuth2 access and ID tokens in user info endpoint response | introduced 0, fixed 0.26.1 | 0.26.1 | 2024-07-05 |
| [GHSA-pvrc-wvj2-f59p](https://github.com/advisories/GHSA-pvrc-wvj2-f59p) (CVE-2023-33189) | CRITICAL | Pomerium vulnerable to Incorrect Authorization with specially crafted requests | introduced 0.22.0, fixed 0.22.2 | 0.22.2 | 2023-05-26 |
| [GHSA-pvrc-wvj2-f59p](https://github.com/advisories/GHSA-pvrc-wvj2-f59p) (CVE-2023-33189) | CRITICAL | Pomerium vulnerable to Incorrect Authorization with specially crafted requests | introduced 0.21.0, fixed 0.21.4 | 0.21.4 | 2023-05-26 |
| [GHSA-pvrc-wvj2-f59p](https://github.com/advisories/GHSA-pvrc-wvj2-f59p) (CVE-2023-33189) | CRITICAL | Pomerium vulnerable to Incorrect Authorization with specially crafted requests | introduced 0.20.0, fixed 0.20.1 | 0.20.1 | 2023-05-26 |
| [GHSA-pvrc-wvj2-f59p](https://github.com/advisories/GHSA-pvrc-wvj2-f59p) (CVE-2023-33189) | CRITICAL | Pomerium vulnerable to Incorrect Authorization with specially crafted requests | introduced 0.19.0, fixed 0.19.2 | 0.19.2 | 2023-05-26 |
| [GHSA-pvrc-wvj2-f59p](https://github.com/advisories/GHSA-pvrc-wvj2-f59p) (CVE-2023-33189) | CRITICAL | Pomerium vulnerable to Incorrect Authorization with specially crafted requests | introduced 0.18.0, fixed 0.18.1 | 0.18.1 | 2023-05-26 |
| [GHSA-pvrc-wvj2-f59p](https://github.com/advisories/GHSA-pvrc-wvj2-f59p) (CVE-2023-33189) | CRITICAL | Pomerium vulnerable to Incorrect Authorization with specially crafted requests | introduced 0, fixed 0.17.4 | 0.17.4 | 2023-05-26 |
| [GHSA-j34v-3552-5r7j](https://github.com/advisories/GHSA-j34v-3552-5r7j) | MODERATE | Multiple security issues in Pomerium's embedded envoy | introduced 0, fixed 0.16.4 | 0.16.4 | 2022-03-01 |
| [GHSA-j6wp-3859-vxfg](https://github.com/advisories/GHSA-j6wp-3859-vxfg) (CVE-2021-41230) | MODERATE | OIDC claims not updated from Identity Provider in Pomerium | introduced 0.14.0, fixed 0.15.6 | 0.15.6 | 2021-11-10 |
| [GHSA-cfc2-wjcm-c8fm](https://github.com/advisories/GHSA-cfc2-wjcm-c8fm) (CVE-2021-39206) | HIGH | Incorrect Authorization with specially crafted requests | introduced 0.11.0, fixed 0.14.8 | 0.14.8 | 2021-09-10 |
| [GHSA-cfc2-wjcm-c8fm](https://github.com/advisories/GHSA-cfc2-wjcm-c8fm) (CVE-2021-39206) | HIGH | Incorrect Authorization with specially crafted requests | introduced 0.15.0, fixed 0.15.1; versions 0.15.0 | 0.15.1 | 2021-09-10 |
| [GHSA-5wjf-62hw-q78r](https://github.com/advisories/GHSA-5wjf-62hw-q78r) (CVE-2021-39204) | HIGH | Excessive CPU usage | introduced 0, fixed 0.14.8 | 0.14.8 | 2021-09-10 |
| [GHSA-5wjf-62hw-q78r](https://github.com/advisories/GHSA-5wjf-62hw-q78r) (CVE-2021-39204) | HIGH | Excessive CPU usage | introduced 0.15.0, fixed 0.15.1; versions 0.15.0 | 0.15.1 | 2021-09-10 |
| [GHSA-gjcg-vrxg-xmgv](https://github.com/advisories/GHSA-gjcg-vrxg-xmgv) (CVE-2021-39162) | HIGH | Incorrect handling of H2 GOAWAY + SETTINGS frames | introduced 0, fixed 0.15.1 | 0.15.1 | 2021-09-10 |
| [GHSA-35vc-w93w-75c2](https://github.com/advisories/GHSA-35vc-w93w-75c2) (CVE-2021-29651) | MODERATE | JWT leak via Open Redirect in Programmatic access | introduced 0, fixed 0.13.4 | 0.13.4 | 2021-05-21 |
| [GHSA-fv82-r8qv-ch4v](https://github.com/advisories/GHSA-fv82-r8qv-ch4v) (CVE-2021-29652) | MODERATE | pomerium_signature is not verified in middleware in github.com/pomerium/pomerium | introduced 0.10.0, fixed 0.13.4 | 0.13.4 | 2021-05-21 |
