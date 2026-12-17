---
id: "ghsa-package-go-github.com-charmbracelet-soft-serve"
title: "github.com/charmbracelet/soft-serve"
aliases:
  - "Go/github.com/charmbracelet/soft-serve"
  - "github.com/charmbracelet/soft-serve (Go)"
  - "pkg:golang/github.com/charmbracelet/soft-serve"
  - "soft-serve"
ghsaPackage:
  ecosystem: "Go"
  name: "github.com/charmbracelet/soft-serve"
  advisories: 12
  moderate: 5
  high: 5
  critical: 2
  latest: "2026-10-30"
---

# github.com/charmbracelet/soft-serve

Security advisories reviewed by GitHub for the Go package github.com/charmbracelet/soft-serve: 12 advisories (2 critical, 5 high, 5 moderate), most recently published 2026-10-30. Withdrawn advisories are marked and should not be treated as current. To check an exact version, query OSV: <https://osv.dev/list?ecosystem=Go&q=github.com%2Fcharmbracelet%2Fsoft-serve>.

| Advisory | Severity | Summary | Affected versions | Fixed in | Published |
| --- | --- | --- | --- | --- | --- |
| [GHSA-f3fj-9625-rv3m](https://github.com/advisories/GHSA-f3fj-9625-rv3m) | MODERATE | charmbracelet/soft-serve: Race in \`SetPrivate\` leaves a private repository readable by unauthenticated users | introduced 0.6.0, fixed 0.12.3 | 0.12.3 | 2026-10-30 |
| [GHSA-fgxm-5hvv-x4vh](https://github.com/advisories/GHSA-fgxm-5hvv-x4vh) | MODERATE | charmbracelet/soft-serve HTTP responses disclose the existence and names of private repositories | introduced 0.5.0, fixed 0.12.3 | 0.12.3 | 2026-10-30 |
| [GHSA-xgxp-f695-6vrp](https://github.com/advisories/GHSA-xgxp-f695-6vrp) (CVE-2026-33353) | HIGH | In Soft Serve, an authenticated repo import can clone server-local private repositories | introduced 0.6.0, fixed 0.11.6 | 0.11.6 | 2026-03-19 |
| [GHSA-3fvx-xrxq-8jvv](https://github.com/advisories/GHSA-3fvx-xrxq-8jvv) (CVE-2026-30832) | CRITICAL | soft-serve vulnerable to SSRF via unvalidated LFS endpoint in repo import | introduced 0.6.0, fixed 0.11.4 | 0.11.4 | 2026-03-06 |
| [GHSA-pchf-49fh-w34r](https://github.com/advisories/GHSA-pchf-49fh-w34r) (CVE-2026-24058) | HIGH | Soft Serve Affected by an Authentication Bypass | introduced 0, fixed 0.11.3 | 0.11.3 | 2026-01-21 |
| [GHSA-6jm8-x3g6-r33j](https://github.com/advisories/GHSA-6jm8-x3g6-r33j) (CVE-2026-22253) | MODERATE | Soft Serve is missing an authorization check in LFS lock deletion | introduced 0, fixed 0.11.2 | 0.11.2 | 2026-01-08 |
| [GHSA-vwq2-jx9q-9h9f](https://github.com/advisories/GHSA-vwq2-jx9q-9h9f) (CVE-2025-64522) | CRITICAL | Soft Serve is vulnerable to SSRF through its Webhooks | introduced 0, fixed 0.11.1 | 0.11.1 | 2025-11-10 |
| [GHSA-fv2r-r8mp-pg48](https://github.com/advisories/GHSA-fv2r-r8mp-pg48) (CVE-2025-64494) | MODERATE | Soft Serve does not sanitize ANSI escape sequences in user input | introduced 0, fixed 0.11.0 | 0.11.0 | 2025-11-06 |
| [GHSA-33pr-m977-5w97](https://github.com/advisories/GHSA-33pr-m977-5w97) (CVE-2025-58355) | HIGH | Soft Serve vulnerable to arbitrary file writing through SSH API | introduced 0, fixed 0.10.0 | 0.10.0 | 2025-09-02 |
| [GHSA-j4jw-m6xr-fv6c](https://github.com/advisories/GHSA-j4jw-m6xr-fv6c) (CVE-2025-22130) | MODERATE | Soft Serve vulnerable to path traversal attacks | introduced 0, fixed 0.8.2 | 0.8.2 | 2025-01-08 |
| [GHSA-m445-w3xr-vp2f](https://github.com/advisories/GHSA-m445-w3xr-vp2f) (CVE-2024-41956) | HIGH | soft-serve vulnerable to arbitrary code execution by crafting git-lfs requests | introduced 0, fixed 0.7.5 | 0.7.5 | 2024-08-02 |
| [GHSA-mc97-99j4-vm2v](https://github.com/advisories/GHSA-mc97-99j4-vm2v) (CVE-2023-43809) | HIGH | Soft Serve Public Key Authentication Bypass Vulnerability when Keyboard-Interactive SSH Authentication is Enabled | introduced 0, fixed 0.6.2 | 0.6.2 | 2023-10-02 |
